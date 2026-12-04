import type { TransactionRepository } from '../repositories/transactionRepository.ts';
import type { AnalyticsResponse } from '../shared/types/summary.ts';
import type { SummaryService } from './summaryService.ts';

export class AnalyticsService {
  private readonly repository: TransactionRepository;
  private readonly summaryService: SummaryService;

  constructor(repository: TransactionRepository, summaryService: SummaryService) {
    this.repository = repository;
    this.summaryService = summaryService;
  }

  public getAnalytics(userId: string): AnalyticsResponse {
    const transactions = this.repository.findAllByUser(userId);
    const byDate = new Map<string, { income: number; expense: number }>();

    for (const tx of transactions) {
      const current = byDate.get(tx.date) || { income: 0, expense: 0 };
      if (tx.kind === 'income') {
        current.income += tx.amount;
      } else {
        current.expense += tx.amount;
      }
      byDate.set(tx.date, current);
    }

    const sortedDates = Array.from(byDate.keys()).sort((a, b) => a.localeCompare(b));
    let runningBalance = 0;

    const daily = sortedDates.map((date) => {
      const entry = byDate.get(date)!;
      runningBalance += entry.income - entry.expense;
      const parts = date.split('-');
      const label = parts.length === 3 ? `${parts[2]}/${parts[1]}` : date;
      return {
        date,
        label,
        income: Number(entry.income.toFixed(2)),
        expense: Number(entry.expense.toFixed(2)),
        balance: Number(runningBalance.toFixed(2))
      };
    });

    const summary = this.summaryService.getSummary(userId);
    return {
      daily,
      byCategory: summary.byCategory,
      totalCount: transactions.length
    };
  }
}
