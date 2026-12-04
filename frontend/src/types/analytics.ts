export type ActiveTab = 'transactions' | 'analytics';

export interface FinanceSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  byCategory: Record<string, number>;
}

export interface DailyPoint {
  date: string;
  label: string;
  income: number;
  expense: number;
  balance: number;
}

export interface AnalyticsResponse {
  daily: DailyPoint[];
  byCategory: Record<string, number>;
  totalCount: number;
}
