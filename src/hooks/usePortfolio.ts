import { useMemo } from 'react';
import type { Transaction, PortfolioItem } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function usePortfolio() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('stock_ledger_transactions', []);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: crypto.randomUUID(),
    };
    setTransactions((prev) => [...prev, newTransaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const portfolio = useMemo(() => {
    const map = new Map<string, PortfolioItem>();

    transactions.forEach((t) => {
      const existing = map.get(t.symbol);
      const investment = t.price * t.quantity;

      if (existing) {
        existing.totalQuantity += t.quantity;
        existing.totalInvestment += investment;
        existing.averagePrice = existing.totalInvestment / existing.totalQuantity;
      } else {
        map.set(t.symbol, {
          symbol: t.symbol,
          sector: t.sector,
          totalQuantity: t.quantity,
          totalInvestment: investment,
          averagePrice: investment / t.quantity,
        });
      }
    });

    return Array.from(map.values());
  }, [transactions]);

  return { transactions, portfolio, addTransaction, deleteTransaction };
}
