import type { DailyPoint } from '../types/analytics';
import { CATEGORIES } from '../types/category';
import type { Transaction } from '../types/transaction';

export function formatCurrency(value: number): string {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export function formatDate(value: string): string {
  if (!value) return '-';
  const parts = value.split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function formatShortDate(value: string): string {
  if (!value) return '-';
  const parts = value.split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}`;
}

export function getCategoryLabel(category: string): string {
  return CATEGORIES.find((c) => c.value === category)?.label || category;
}

export function buildDailySeries(transactions: Transaction[]): DailyPoint[] {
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

  return sortedDates.map((d) => {
    const entry = byDate.get(d)!;
    runningBalance += entry.income - entry.expense;
    return {
      date: d,
      label: formatShortDate(d),
      income: Number(entry.income.toFixed(2)),
      expense: Number(entry.expense.toFixed(2)),
      balance: Number(runningBalance.toFixed(2))
    };
  });
}
