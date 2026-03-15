import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import type { Transaction } from '../types';

interface StockFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const SECTORS = [
  'Technology', 'Financials', 'Healthcare', 'Consumer Discretionary',
  'Industrials', 'Energy', 'Consumer Staples', 'Utilities', 'Real Estate', 'Materials', 'Communication Services'
];

export function StockForm({ onAddTransaction }: StockFormProps) {
  const [symbol, setSymbol] = useState('');
  const [sector, setSector] = useState(SECTORS[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol || !price || !quantity) return;

    onAddTransaction({
      symbol: symbol.toUpperCase(),
      sector,
      date,
      price: parseFloat(price),
      quantity: parseFloat(quantity),
    });

    setSymbol('');
    setPrice('');
    setQuantity('');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <PlusCircle className="w-5 h-5 text-indigo-600" />
        Record New Transaction
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700">Symbol</label>
          <input
            type="text"
            required
            placeholder="AAPL"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border uppercase"
          />
        </div>
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700">Sector</label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border bg-white"
          >
            {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          />
        </div>
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700">Price ($)</label>
          <input
            type="number"
            required
            min="0"
            step="0.01"
            placeholder="150.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          />
        </div>
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700">Quantity</label>
          <input
            type="number"
            required
            min="0"
            step="any"
            placeholder="10"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          />
        </div>
        <div className="lg:col-span-1 flex items-end">
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 p-2"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
