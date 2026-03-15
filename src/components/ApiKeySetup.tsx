import { useState } from 'react';
import { KeyRound, Check, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ApiKeySetup() {
  const [apiKey, setApiKey] = useLocalStorage<string>('gemini_api_key', '');
  const [inputKey, setInputKey] = useState(apiKey);
  const [isOpen, setIsOpen] = useState(!apiKey);

  const handleSave = () => {
    setApiKey(inputKey);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        <KeyRound className="w-4 h-4" />
        {apiKey ? 'Update API Key' : 'Set API Key'}
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <KeyRound className="w-6 h-6 text-indigo-600" />
            Gemini API Key Setup
          </h2>
          {apiKey && (
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="mb-4 text-sm text-gray-600">
          To use the AI consultation feature, please enter your Gemini API key. 
          This key is stored securely in your browser's local storage and is never sent to our servers.
        </p>
        <div className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700">
              API Key
            </label>
            <input
              type="password"
              id="apiKey"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="AIza..."
              className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
            />
          </div>
          <div className="flex justify-end gap-3">
            {apiKey && (
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex-1"
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={!inputKey.trim()}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 flex-1"
            >
              <Check className="w-4 h-4" />
              Save Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
