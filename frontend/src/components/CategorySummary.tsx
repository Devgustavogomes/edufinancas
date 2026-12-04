import { formatCurrency, getCategoryLabel } from '../utils/format';

interface CategorySummaryProps {
  byCategory: Record<string, number>;
}

export function CategorySummary({ byCategory }: CategorySummaryProps) {
  const entries = Object.entries(byCategory || {});

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-3.5">Gastos por categoria</h2>
      <ul className="flex flex-col gap-2.5">
        {entries.length === 0 ? (
          <li className="text-center text-gray-500 py-4 text-sm">Sem gastos registrados.</li>
        ) : (
          entries.map(([cat, total]) => (
            <li
              key={cat}
              className="flex justify-between items-center pb-2 border-b border-gray-100 text-sm"
            >
              <span className="text-gray-700">{getCategoryLabel(cat)}</span>
              <strong className="text-gray-900">{formatCurrency(total)}</strong>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
