import { useState, type FormEvent } from 'react';
import { CATEGORIES, type CreateTransactionPayload, type TransactionKind } from '../types/finance';

interface TransactionFormProps {
  onCreate: (payload: CreateTransactionPayload) => Promise<void>;
}

export function TransactionForm({ onCreate }: TransactionFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState<TransactionKind>('expense');
  const [category, setCategory] = useState('Alimentacao');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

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
    <section className="bloco">
      <h2>Novo lançamento</h2>
      <form onSubmit={handleSubmit} className="grade-form">
        <label>
          O que foi? *
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Almoço, Uber, Estágio..."
            required
          />
        </label>
        <label>
          Valor (R$) *
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0,00"
            required
          />
        </label>
        <label>
          Tipo
          <select value={kind} onChange={(e) => setKind(e.target.value as TransactionKind)}>
            <option value="expense">Gasto</option>
            <option value="income">Entrada</option>
          </select>
        </label>
        <label>
          Categoria
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Data
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <div>
          <button type="submit" className="btn">
            Registrar
          </button>
        </div>
      </form>
    </section>
  );
}
