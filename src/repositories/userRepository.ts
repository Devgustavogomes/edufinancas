import { db } from '../shared/database/sqlite.ts';
import type { User } from '../shared/types/user.ts';

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export class UserRepository {
  public findByEmail(email: string): UserRow | undefined {
    return db
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(email) as unknown as UserRow | undefined;
  }

  public create(user: User, passwordHash: string): User {
    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(user.id, user.name, user.email, passwordHash, user.createdAt);

    return user;
  }
}
