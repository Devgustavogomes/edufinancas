import { useState, type FormEvent } from 'react';
import { CATEGORIES } from '../types/category';
import type { CreateTransactionPayload, TransactionKind } from '../types/transaction';
import { getTodayIsoDate } from '../utils/format';

interface TransactionFormProps {
  onCreate: (payload: CreateTransactionPayload) => Promise<void>;
}

export function TransactionForm({ onCreate }: TransactionFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState<TransactionKind>('expense');
  const [category, setCategory] = useState('Alimentacao');
  const [date, setDate] = useState(getTodayIsoDate);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onCreate({
      description,
      amount: Number(amount),
      kind,
      category,
      date
    });
    setDescription('');
    setAmount('');
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-3.5">Novo lançamento</h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
      >
        <label className="flex flex-col gap-1 text-xs sm:text-sm font-medium text-gray-700 lg:col-span-2">
          O que foi? *
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Almoço, Uber, Estágio..."
            className="w-full px-3 py-2.5 sm:py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </label>

        <label className="flex flex-col gap-1 text-xs sm:text-sm font-medium text-gray-700">
          Valor (R$) *
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0,00"
            className="w-full px-3 py-2.5 sm:py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </label>

        <label className="flex flex-col gap-1 text-xs sm:text-sm font-medium text-gray-700">
          Tipo
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as TransactionKind)}
            className="w-full px-3 py-2.5 sm:py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="expense">Gasto</option>
            <option value="income">Entrada</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs sm:text-sm font-medium text-gray-700">
          Categoria
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 sm:py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs sm:text-sm font-medium text-gray-700">
          Data
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2.5 sm:py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <div className="sm:col-span-2 lg:col-span-6 lg:flex lg:justify-end">
          <button
            type="submit"
            className="w-full lg:w-auto px-5 py-2.5 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded transition cursor-pointer"
          >
            Registrar
          </button>
        </div>
      </form>
    </section>
  );
}
