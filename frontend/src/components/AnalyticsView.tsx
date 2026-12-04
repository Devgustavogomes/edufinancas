import type { DailyPoint } from '../types/finance';
import { formatCurrency, formatDate, getCategoryLabel } from '../utils/format';
import { TimeChart } from './TimeChart';

interface AnalyticsViewProps {
  dailyPoints: DailyPoint[];
  byCategory: Record<string, number>;
  totalCount: number;
}

export function AnalyticsView({ dailyPoints, byCategory, totalCount }: AnalyticsViewProps) {
  const categoryEntries = Object.entries(byCategory || {});
  const maxCategoryExpense = Math.max(1, ...categoryEntries.map(([, total]) => total));

  return (
    <section className="analytics-grid">
      <div className="bloco">
        <div className="cabecalho-lista">
          <h2>Entradas e Gastos ao Longo do Tempo</h2>
          <span className="rotulo">{totalCount} lançamento(s) analisado(s)</span>
        </div>
        <TimeChart points={dailyPoints} />
      </div>

      <div className="grade-dupla">
        <div className="bloco">
          <h2>Evolução Diária do Saldo</h2>
          <div className="tabela-wrap">
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Entradas</th>
                  <th>Gastos</th>
                  <th>Saldo Acumulado</th>
                </tr>
              </thead>
              <tbody>
                {dailyPoints.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="vazio">
                      Sem movimentações registradas.
                    </td>
                  </tr>
                ) : (
                  dailyPoints.map((point) => (
                    <tr key={point.date}>
                      <td>{formatDate(point.date)}</td>
                      <td className="positivo">{formatCurrency(point.income)}</td>
                      <td className="negativo">{formatCurrency(point.expense)}</td>
                      <td>
                        <strong>{formatCurrency(point.balance)}</strong>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bloco">
          <h2>Peso por Categoria</h2>
          <div className="barras-categoria">
            {categoryEntries.length === 0 ? (
              <p className="vazio">Sem gastos registrados.</p>
            ) : (
              categoryEntries.map(([cat, total]) => {
                const widthPct = Math.round((total / maxCategoryExpense) * 100);
                return (
                  <div key={cat} className="barra-item">
                    <div className="barra-topo">
                      <span>{getCategoryLabel(cat)}</span>
                      <strong>{formatCurrency(total)}</strong>
                    </div>
                    <div className="barra-trilho">
                      <div className="barra-preenchimento" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
