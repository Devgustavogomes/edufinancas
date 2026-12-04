export type TransactionKind = 'expense' | 'income';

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

export type UpdateTransactionInput = Partial<CreateTransactionInput>;
