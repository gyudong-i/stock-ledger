export interface Transaction {
  id: string;
  symbol: string;
  sector: string;
  date: string; // ISO format date string
  price: number;
  quantity: number;
}

export interface PortfolioItem {
  symbol: string;
  sector: string;
  totalQuantity: number;
  averagePrice: number;
  totalInvestment: number;
}
