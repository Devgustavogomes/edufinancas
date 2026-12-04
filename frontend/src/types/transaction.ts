export type TransactionKind = 'expense' | 'income';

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

export type UpdateTransactionPayload = Partial<CreateTransactionPayload>;
