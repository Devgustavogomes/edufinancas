import { formatCurrency, getCategoryLabel } from '../utils/format';

interface CategoryBreakdownProps {
  byCategory: Record<string, number>;
}

export function CategoryBreakdown({ byCategory }: CategoryBreakdownProps) {
  const entries = Object.entries(byCategory || {});
  const maxExpense = Math.max(1, ...entries.map(([, total]) => total));

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-3.5">Peso por Categoria</h2>
      <div className="flex flex-col gap-3">
        {entries.length === 0 ? (
          <p className="text-center text-gray-500 py-4 text-sm">Sem gastos registrados.</p>
        ) : (
          entries.map(([cat, total]) => {
            const widthPct = Math.round((total / maxExpense) * 100);
            return (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{getCategoryLabel(cat)}</span>
                  <strong className="text-gray-900">{formatCurrency(total)}</strong>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
                  <div className="h-full bg-blue-600 rounded" style={{ width: `${widthPct}%` }} />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
