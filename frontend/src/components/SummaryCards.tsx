import type { FinanceSummary } from '../types/finance';
import { formatCurrency } from '../utils/format';

interface SummaryCardsProps {
  summary: FinanceSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <section className="resumo">
      <div className="card">
        <span className="rotulo">Entradas</span>
        <strong className="valor positivo">{formatCurrency(summary.totalIncome)}</strong>
      </div>
      <div className="card">
        <span className="rotulo">Gastos</span>
        <strong className="valor negativo">{formatCurrency(summary.totalExpense)}</strong>
      </div>
      <div className="card">
        <span className="rotulo">Saldo</span>
        <strong className="valor">{formatCurrency(summary.balance)}</strong>
      </div>
    </section>
  );
}
