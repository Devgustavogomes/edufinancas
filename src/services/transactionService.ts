import crypto from 'node:crypto';
import { TransactionRepository } from '../repositories/transactionRepository.ts';
import type { CreateTransactionInput, FinanceSummary, Transaction } from '../types/transaction.ts';

export class TransactionService {
  private readonly repository: TransactionRepository;

  constructor() {
    this.repository = new TransactionRepository();
  }

  public list(userId: string, category?: string): Transaction[] {
    return this.repository.findAllByUser(userId, category);
  }

  public create(userId: string, input: CreateTransactionInput): Transaction {
    const description = (input.description || '').trim();
    const category = (input.category || 'Outros').trim();
    const amount = Number(input.amount);

    if (!description) {
      throw new Error('Informe uma descricao para o lancamento.');
    }
    if (Number.isNaN(amount) || amount <= 0) {
      throw new Error('O valor deve ser maior que zero.');
    }
    if (input.kind !== 'expense' && input.kind !== 'income') {
      throw new Error('Tipo de lancamento invalido.');
    }

    const transaction: Transaction = {
      id: crypto.randomUUID().slice(0, 8),
      userId,
      description,
      amount: Number(amount.toFixed(2)),
      kind: input.kind,
      category,
      date: input.date || new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString()
    };

    return this.repository.create(transaction);
  }

  public remove(userId: string, id: string): boolean {
    return this.repository.deleteByIdAndUser(id, userId);
  }

  public getSummary(userId: string): FinanceSummary {
    const rows = this.repository.findAmountsByUser(userId);
    let totalIncome = 0;
    let totalExpense = 0;
    const byCategory: Record<string, number> = {};

    for (const row of rows) {
      if (row.kind === 'income') {
        totalIncome += row.amount;
      } else {
        totalExpense += row.amount;
        byCategory[row.category] = Number(((byCategory[row.category] ?? 0) + row.amount).toFixed(2));
      }
    }

    return {
      totalIncome: Number(totalIncome.toFixed(2)),
      totalExpense: Number(totalExpense.toFixed(2)),
      balance: Number((totalIncome - totalExpense).toFixed(2)),
      byCategory
    };
  }
}
