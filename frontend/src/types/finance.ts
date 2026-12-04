export type TransactionKind = 'expense' | 'income';
export type ActiveTab = 'transactions' | 'analytics';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  kind: TransactionKind;
  category: string;
  date: string;
}

export interface CreateTransactionPayload {
  description: string;
  amount: number;
  kind: TransactionKind;
  category: string;
  date: string;
}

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

export const CATEGORIES = [
  { value: 'Alimentacao', label: 'Alimentação' },
  { value: 'Transporte', label: 'Transporte' },
  { value: 'Lazer', label: 'Lazer' },
  { value: 'Educacao', label: 'Educação' },
  { value: 'Renda', label: 'Renda' },
  { value: 'Outros', label: 'Outros' }
];
