import { CATEGORIES, type Transaction } from '../types/finance';
import { formatCurrency, formatDate, getCategoryLabel } from '../utils/format';

interface TransactionListProps {
  transactions: Transaction[];
  filterCategory: string;
  onFilterChange: (category: string) => void;
  onRemove: (id: string) => Promise<void>;
}

export function TransactionList({
  transactions,
  filterCategory,
  onFilterChange,
  onRemove
}: TransactionListProps) {
  return (
    <div className="bloco">
      <div className="cabecalho-lista">
        <h2>Seus lançamentos</h2>
        <select value={filterCategory} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="">Todas as categorias</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>
      <div className="tabela-wrap">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Valor</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="vazio">
                  Nenhum lançamento encontrado.
                </td>
              </tr>
            ) : (
              transactions.map((item) => {
                const isIncome = item.kind === 'income';
                return (
                  <tr key={item.id}>
                    <td>{formatDate(item.date)}</td>
                    <td>{item.description}</td>
                    <td>{getCategoryLabel(item.category)}</td>
                    <td className={isIncome ? 'positivo' : 'negativo'}>
                      {isIncome ? '+' : '-'} {formatCurrency(item.amount)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-remover"
                        onClick={() => onRemove(item.id)}
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
