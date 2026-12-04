import { db } from '../shared/database/sqlite.ts';
import type { Transaction, TransactionKind } from '../shared/types/transaction.ts';

interface TransactionRow {
  id: string;
  user_id: string;
  description: string;
  amount: number;
  kind: TransactionKind;
  category: string;
  date: string;
  created_at: string;
}

function mapRow(row: TransactionRow): Transaction {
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

export class TransactionRepository {
  public findAllByUser(userId: string, category?: string): Transaction[] {
    const rows = category
      ? (db
          .prepare(
            'SELECT * FROM transactions WHERE user_id = ? AND LOWER(category) = LOWER(?) ORDER BY date DESC, created_at DESC'
          )
          .all(userId, category) as unknown as TransactionRow[])
      : (db
          .prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, created_at DESC')
          .all(userId) as unknown as TransactionRow[]);

    return rows.map(mapRow);
  }

  public create(transaction: Transaction): Transaction {
    db.prepare(`
      INSERT INTO transactions (id, user_id, description, amount, kind, category, date, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      transaction.id,
      transaction.userId,
      transaction.description,
      transaction.amount,
      transaction.kind,
      transaction.category,
      transaction.date,
      transaction.createdAt
    );

    return transaction;
  }

  public findByIdAndUser(id: string, userId: string): Transaction | null {
    const row = db
      .prepare('SELECT * FROM transactions WHERE id = ? AND user_id = ?')
      .get(id, userId) as unknown as TransactionRow | undefined;

    return row ? mapRow(row) : null;
  }

  public updateByIdAndUser(transaction: Transaction): Transaction | null {
    const result = db
      .prepare(
        `UPDATE transactions
         SET description = ?, amount = ?, kind = ?, category = ?, date = ?
         WHERE id = ? AND user_id = ?`
      )
      .run(
        transaction.description,
        transaction.amount,
        transaction.kind,
        transaction.category,
        transaction.date,
        transaction.id,
        transaction.userId
      );

    return Number(result.changes) > 0 ? transaction : null;
  }

  public deleteByIdAndUser(id: string, userId: string): boolean {
    const result = db
      .prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?')
      .run(id, userId);

    return Number(result.changes) > 0;
  }

  public findAmountsByUser(
    userId: string
  ): Array<{ kind: TransactionKind; category: string; amount: number }> {
    return db
      .prepare('SELECT kind, category, amount FROM transactions WHERE user_id = ?')
      .all(userId) as Array<{ kind: TransactionKind; category: string; amount: number }>;
  }
}
