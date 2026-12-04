import type { TransactionRepository } from '../repositories/transactionRepository.ts';
import type { FinanceSummary } from '../shared/types/summary.ts';

export class SummaryService {
  private readonly repository: TransactionRepository;

  constructor(repository: TransactionRepository) {
    this.repository = repository;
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
