import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Bot, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { PortfolioItem } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AIChatProps {
  portfolio: PortfolioItem[];
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export function AIChat({ portfolio }: AIChatProps) {
  const [apiKey] = useLocalStorage<string>('gemini_api_key', '');
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !apiKey) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });

      const portfolioContext = portfolio.length > 0 
        ? `Here is the user's current stock portfolio:\n${portfolio.map(p => `- ${p.symbol} (${p.sector}): ${p.totalQuantity} shares, Avg Price $${p.averagePrice.toFixed(2)}, Total $${p.totalInvestment.toFixed(2)}`).join('\n')}`
        : "The user has no active investments yet.";

      const systemPrompt = `You are a professional stock portfolio consultant. Based on objective financial knowledge, advise the user. If they ask about their portfolio, use this context:\n${portfolioContext}\n\nPlease be helpful, objective, and analytical. Do not give direct investment guarantees.`;

      const chat = model.startChat({
        history: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }],
        })),
        systemInstruction: {
            role: "system",
            parts: [{ text: systemPrompt }]
        }
      });

      const result = await chat.sendMessage(userMessage);
      const response = await result.response;
      const text = response.text();

      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'model', text }]);
    } catch (error) {
      console.error('Gemini API Error:', error);
      let errorMsg = "Sorry, an error occurred while communicating with the AI. Please check your API key.";
      if (error instanceof Error && error.message.includes("does not support system instructions")) {
        try {
            // Fallback for models without system instructions
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
            const result = await model.generateContent(`System: You are a professional stock portfolio consultant. Provide objective, analytical advice without giving guarantees.\nContext: User portfolio: ${JSON.stringify(portfolio)}\n\nUser: ${userMessage}`);
            const text = result.response.text();
            setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'model', text }]);
            setIsLoading(false);
            return;
        } catch(fallbackError) {
             console.error('Fallback Error:', fallbackError);
        }
      }
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'model', text: errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-indigo-600 text-white rounded-full shadow-2xl hover:bg-indigo-700 transition-transform transform hover:scale-105 focus:outline-none"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 z-40">
      {/* Header */}
      <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5" />
          <h3 className="font-semibold">AI Portfolio Consultant</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-4 text-sm">
            <Bot className="w-12 h-12 mx-auto mb-2 text-indigo-200" />
            <p>Hello! I'm your AI consultant.</p>
            <p>Ask me about your portfolio or general market advice.</p>
            {!apiKey && (
              <p className="text-red-500 mt-2 text-xs">⚠️ Please set your Gemini API Key first.</p>
            )}
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200 shadow-sm'}`}>
              <div dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, '<br/>') }} />
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-sm border border-gray-200 shadow-sm p-3">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={apiKey ? "Ask a question..." : "API key required..."}
          disabled={!apiKey || isLoading}
          className="flex-1 p-2 bg-gray-100 border-transparent rounded-lg focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm disabled:opacity-50 border outline-none transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || !apiKey || isLoading}
          className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
