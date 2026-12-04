import { CATEGORIES } from '../types/category';
import type { Transaction } from '../types/transaction';
import { formatCurrency, formatDate, getCategoryLabel } from '../utils/format';

interface TransactionListProps {
  transactions: Transaction[];
  filterCategory: string;
  onFilterChange: (category: string) => void;
  onEdit: (transaction: Transaction) => void;
  onRemove: (id: string) => Promise<void>;
}

export function TransactionList({
  transactions,
  filterCategory,
  onFilterChange,
  onEdit,
  onRemove
}: TransactionListProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3">
        <h2 className="text-base font-semibold text-gray-900">Seus lançamentos</h2>
        <select
          value={filterCategory}
          onChange={(e) => onFilterChange(e.target.value)}
          className="w-full sm:w-auto px-3 py-2 sm:py-1.5 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todas as categorias</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Data</th>
              <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Descrição</th>
              <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Categoria</th>
              <th className="text-left py-2.5 px-2.5 font-semibold whitespace-nowrap">Valor</th>
              <th className="py-2.5 px-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-5">
                  Nenhum lançamento encontrado.
                </td>
              </tr>
            ) : (
              transactions.map((item) => {
                const isIncome = item.kind === 'income';
                return (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50/70">
                    <td className="py-2.5 px-2.5 whitespace-nowrap text-gray-600">
                      {formatDate(item.date)}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap text-gray-900">
                      {item.description}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap text-gray-600">
                      {getCategoryLabel(item.category)}
                    </td>
                    <td
                      className={`py-2.5 px-2.5 whitespace-nowrap font-medium ${
                        isIncome ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {isIncome ? '+' : '-'} {formatCurrency(item.amount)}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-800 rounded px-2.5 py-1 text-xs font-medium cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="bg-red-100 hover:bg-red-200 text-red-800 rounded px-2.5 py-1 text-xs font-medium cursor-pointer"
                        >
                          Remover
                        </button>
                      </div>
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
