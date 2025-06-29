export interface Expense {
  id: string;
  amount: number;
  description: string;
  date: string;
  categoryId: string;
  paymentMethod: 'cash' | 'card' | 'bank_transfer' | 'digital_wallet';
  receiptUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  amount: number;
  period: 'monthly' | 'yearly';
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface ExpenseFilters {
  category?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  minAmount?: number;
  maxAmount?: number;
  paymentMethod?: string;
}

export interface SpendingAnalytics {
  totalSpent: number;
  categoryBreakdown: Record<string, number>;
  monthlyTrend: Array<{
    month: string;
    amount: number;
  }>;
  averageDaily: number;
  topCategories: Array<{
    categoryId: string;
    amount: number;
    percentage: number;
  }>;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface ExchangeRates {
  [key: string]: number;
}

export interface CurrencySettings {
  baseCurrency: string;
  displayCurrency: string;
  exchangeRates: ExchangeRates;
  lastUpdated: string;
}