import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { hashPassword } from '../auth/jwt.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, '../../../data/edufinancas.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new DatabaseSync(DB_PATH);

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
