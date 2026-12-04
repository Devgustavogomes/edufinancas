export type TransactionKind = 'expense' | 'income';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthPayload {
  id: string;
  name: string;
  email: string;
  exp: number;
}

export interface Transaction {
  id: string;
  userId: string;
  description: string;
  amount: number;
  kind: TransactionKind;
  category: string;
  date: string;
  createdAt: string;
}

export interface CreateTransactionInput {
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
