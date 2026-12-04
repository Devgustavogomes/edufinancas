import type { FinanceSummary } from '../types/analytics';
import { formatCurrency } from '../utils/format';

interface SummaryCardsProps {
  summary: FinanceSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <span className="block text-xs sm:text-sm text-gray-500">Entradas</span>
        <strong className="text-xl sm:text-2xl font-bold text-emerald-600">
          {formatCurrency(summary.totalIncome)}
        </strong>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <span className="block text-xs sm:text-sm text-gray-500">Gastos</span>
        <strong className="text-xl sm:text-2xl font-bold text-red-600">
          {formatCurrency(summary.totalExpense)}
        </strong>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <span className="block text-xs sm:text-sm text-gray-500">Saldo</span>
        <strong className="text-xl sm:text-2xl font-bold text-gray-900">
          {formatCurrency(summary.balance)}
        </strong>
      </div>
    </section>
  );
}
