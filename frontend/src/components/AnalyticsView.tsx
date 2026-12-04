import type { DailyPoint } from '../types/analytics';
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
    <section className="flex flex-col gap-4 sm:gap-5">
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <h2 className="text-base font-semibold text-gray-900">
            Entradas e Gastos ao Longo do Tempo
          </h2>
          <span className="text-xs sm:text-sm text-gray-500">
            {totalCount} lançamento(s) analisado(s)
          </span>
        </div>
        <TimeChart points={dailyPoints} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 lg:col-span-2">
          <h2 className="text-base font-semibold text-gray-900 mb-3.5">
            Evolução Diária do Saldo
          </h2>
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-700 border-b border-gray-200">
                  <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Data</th>
                  <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Entradas</th>
                  <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Gastos</th>
                  <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">
                    Saldo Acumulado
                  </th>
                </tr>
              </thead>
              <tbody>
                {dailyPoints.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center text-gray-500 py-5">
                      Sem movimentações registradas.
                    </td>
                  </tr>
                ) : (
                  dailyPoints.map((point) => (
                    <tr key={point.date} className="border-b border-gray-100">
                      <td className="py-2.5 px-2.5 whitespace-nowrap text-gray-600">
                        {formatDate(point.date)}
                      </td>
                      <td className="py-2.5 px-2.5 whitespace-nowrap text-emerald-600 font-medium">
                        {formatCurrency(point.income)}
                      </td>
                      <td className="py-2.5 px-2.5 whitespace-nowrap text-red-600 font-medium">
                        {formatCurrency(point.expense)}
                      </td>
                      <td className="py-2.5 px-2.5 whitespace-nowrap text-gray-900">
                        <strong>{formatCurrency(point.balance)}</strong>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-3.5">Peso por Categoria</h2>
          <div className="flex flex-col gap-3">
            {categoryEntries.length === 0 ? (
              <p className="text-center text-gray-500 py-4 text-sm">Sem gastos registrados.</p>
            ) : (
              categoryEntries.map(([cat, total]) => {
                const widthPct = Math.round((total / maxCategoryExpense) * 100);
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{getCategoryLabel(cat)}</span>
                      <strong className="text-gray-900">{formatCurrency(total)}</strong>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded"
                        style={{ width: `${widthPct}%` }}
                      />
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
