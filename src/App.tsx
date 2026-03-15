
import { ApiKeySetup } from './components/ApiKeySetup';
import { StockForm } from './components/StockForm';
import { PortfolioTable } from './components/PortfolioTable';
import { AIChat } from './components/AIChat';
import { usePortfolio } from './hooks/usePortfolio';
import { LineChart } from 'lucide-react';

function App() {
  const { transactions, portfolio, addTransaction, deleteTransaction } = usePortfolio();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-indigo-200">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <LineChart className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
              Stock Ledger & AI AI Consultant
            </h1>
          </div>
          <ApiKeySetup />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section>
          <StockForm onAddTransaction={addTransaction} />
        </section>

        <section>
          <PortfolioTable 
            portfolio={portfolio} 
            transactions={transactions} 
            onDeleteTransaction={deleteTransaction} 
          />
        </section>
      </main>

      <AIChat portfolio={portfolio} />
    </div>
  );
}

export default App;
