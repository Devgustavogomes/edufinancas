import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { hashPassword, verifyPassword } from '../auth/jwt.ts';
import type { CreateTransactionInput, FinanceSummary, Transaction, User } from '../types/transaction.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, '../../data/edufinancas.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    kind TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

const userCount = db.prepare('SELECT COUNT(*) AS total FROM users').get() as { total: number };
if (userCount.total === 0) {
  const demoId = 'u100demo';
  db.prepare(`
    INSERT INTO users (id, name, email, password_hash, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(demoId, 'Usuario Demo', 'demo@edufinancas.com', hashPassword('123456'), '2026-12-01T09:00:00.000Z');

  const seed = db.prepare(`
    INSERT INTO transactions (id, user_id, description, amount, kind, category, date, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  seed.run('e101a201', demoId, 'Mesada / Bolsa estagio', 1200, 'income', 'Renda', '2026-12-01', '2026-12-01T10:00:00.000Z');
  seed.run('e102b202', demoId, 'Lanche no iFood', 42.5, 'expense', 'Alimentacao', '2026-12-02', '2026-12-02T20:15:00.000Z');
  seed.run('e103c203', demoId, 'Uber para faculdade', 26.9, 'expense', 'Transporte', '2026-12-03', '2026-12-03T07:45:00.000Z');
  seed.run('e104d204', demoId, 'Streaming mensal', 39.9, 'expense', 'Lazer', '2026-12-03', '2026-12-03T12:00:00.000Z');
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

interface TransactionRow {
  id: string;
  user_id: string;
  description: string;
  amount: number;
  kind: 'expense' | 'income';
  category: string;
  date: string;
  created_at: string;
}

function mapTransaction(row: TransactionRow): Transaction {
  return {
    id: row.id,
    userId: row.user_id,
    description: row.description,
    amount: row.amount,
    kind: row.kind,
    category: row.category,
    date: row.date,
    createdAt: row.created_at
  };
}

export function registerUser(name: string, email: string, password: string): User {
  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!cleanName || cleanName.length < 2) {
    throw new Error('Informe um nome valido.');
  }
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Informe um e-mail valido.');
  }
  if (!password || password.length < 6) {
    throw new Error('A senha deve ter pelo menos 6 caracteres.');
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
  if (existing) {
    throw new Error('Este e-mail ja esta cadastrado.');
  }

  const user: User = {
    id: crypto.randomUUID().slice(0, 8),
    name: cleanName,
    email: cleanEmail,
    createdAt: new Date().toISOString()
  };

  db.prepare(`
    INSERT INTO users (id, name, email, password_hash, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(user.id, user.name, user.email, hashPassword(password), user.createdAt);

  return user;
}

export function authenticateUser(email: string, password: string): User {
  const cleanEmail = (email || '').trim().toLowerCase();
  const row = db
    .prepare('SELECT * FROM users WHERE email = ?')
    .get(cleanEmail) as unknown as UserRow | undefined;

  if (!row || !verifyPassword(password || '', row.password_hash)) {
    throw new Error('E-mail ou senha invalidos.');
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at
  };
}

export function listTransactions(userId: string, category?: string): Transaction[] {
  const rows = category
    ? (db
        .prepare(
          'SELECT * FROM transactions WHERE user_id = ? AND LOWER(category) = LOWER(?) ORDER BY date DESC, created_at DESC'
        )
        .all(userId, category) as unknown as TransactionRow[])
    : (db
        .prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, created_at DESC')
        .all(userId) as unknown as TransactionRow[]);

  return rows.map(mapTransaction);
}

export function addTransaction(userId: string, input: CreateTransactionInput): Transaction {
  const description = (input.description || '').trim();
  const category = (input.category || 'Outros').trim();
  const amount = Number(input.amount);

  if (!description) {
    throw new Error('Informe uma descricao para o lancamento.');
  }
  if (Number.isNaN(amount) || amount <= 0) {
    throw new Error('O valor deve ser maior que zero.');
  }
  if (input.kind !== 'expense' && input.kind !== 'income') {
    throw new Error('Tipo de lancamento invalido.');
  }

  const created: Transaction = {
    id: crypto.randomUUID().slice(0, 8),
    userId,
    description,
    amount: Number(amount.toFixed(2)),
    kind: input.kind,
    category,
    date: input.date || new Date().toISOString().slice(0, 10),
    createdAt: new Date().toISOString()
  };

  db.prepare(`
    INSERT INTO transactions (id, user_id, description, amount, kind, category, date, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    created.id,
    created.userId,
    created.description,
    created.amount,
    created.kind,
    created.category,
    created.date,
    created.createdAt
  );

  return created;
}

export function removeTransaction(userId: string, id: string): boolean {
  const result = db.prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?').run(id, userId);
  return Number(result.changes) > 0;
}

export function getSummary(userId: string): FinanceSummary {
  const rows = db
    .prepare('SELECT kind, category, amount FROM transactions WHERE user_id = ?')
    .all(userId) as Array<{ kind: 'expense' | 'income'; category: string; amount: number }>;

  let totalIncome = 0;
  let totalExpense = 0;
  const byCategory: Record<string, number> = {};

  for (const row of rows) {
    if (row.kind === 'income') {
      totalIncome += row.amount;
    } else {
      totalExpense += row.amount;
      byCategory[row.category] = Number(((byCategory[row.category] ?? 0) + row.amount).toFixed(2));
    }
  }

  return {
    totalIncome: Number(totalIncome.toFixed(2)),
    totalExpense: Number(totalExpense.toFixed(2)),
    balance: Number((totalIncome - totalExpense).toFixed(2)),
    byCategory
  };
}
