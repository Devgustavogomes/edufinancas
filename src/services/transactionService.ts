import crypto from 'node:crypto';
import type { TransactionRepository } from '../repositories/transactionRepository.ts';
import type {
  CreateTransactionInput,
  Transaction,
  UpdateTransactionInput
} from '../shared/types/transaction.ts';

export class TransactionService {
  private readonly repository: TransactionRepository;

  constructor(repository: TransactionRepository) {
    this.repository = repository;
  }

  public list(userId: string, category?: string): Transaction[] {
    return this.repository.findAllByUser(userId, category);
  }

  public create(userId: string, input: CreateTransactionInput): Transaction {
    const transaction: Transaction = {
      id: crypto.randomUUID().slice(0, 8),
      userId,
      description: input.description,
      amount: Number(input.amount.toFixed(2)),
      kind: input.kind,
      category: input.category,
      date: input.date || new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString()
    };

    return this.repository.create(transaction);
  }

  public update(userId: string, id: string, input: UpdateTransactionInput): Transaction | null {
    const existing = this.repository.findByIdAndUser(id, userId);
    if (!existing) {
      return null;
    }

    const updated: Transaction = {
      ...existing,
      description: input.description ?? existing.description,
      amount: input.amount !== undefined ? Number(input.amount.toFixed(2)) : existing.amount,
      kind: input.kind ?? existing.kind,
      category: input.category ?? existing.category,
      date: input.date || existing.date
    };

    return this.repository.updateByIdAndUser(updated);
  }

  public remove(userId: string, id: string): boolean {
    return this.repository.deleteByIdAndUser(id, userId);
  }
}
