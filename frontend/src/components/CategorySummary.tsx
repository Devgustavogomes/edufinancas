import { formatCurrency, getCategoryLabel } from '../utils/format';

interface CategorySummaryProps {
  byCategory: Record<string, number>;
}

export function CategorySummary({ byCategory }: CategorySummaryProps) {
  const entries = Object.entries(byCategory || {});

  return (
    <div className="bloco">
      <h2>Gastos por categoria</h2>
      <ul className="lista-categorias">
        {entries.length === 0 ? (
          <li className="vazio">Sem gastos registrados.</li>
        ) : (
          entries.map(([cat, total]) => (
            <li key={cat}>
              <span>{getCategoryLabel(cat)}</span>
              <strong>{formatCurrency(total)}</strong>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
