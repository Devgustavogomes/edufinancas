import crypto from 'node:crypto';
import { hashPassword, signToken, verifyPassword } from '../auth/jwt.ts';
import { UserRepository } from '../repositories/userRepository.ts';
import type { User } from '../types/transaction.ts';

export class AuthService {
  private readonly userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  public register(name: string, email: string, password: string): { token: string; user: User } {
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

    if (this.userRepository.findByEmail(cleanEmail)) {
      throw new Error('Este e-mail ja esta cadastrado.');
    }

    const user: User = {
      id: crypto.randomUUID().slice(0, 8),
      name: cleanName,
      email: cleanEmail,
      createdAt: new Date().toISOString()
    };

    this.userRepository.create(user, hashPassword(password));
    return { token: signToken(user), user };
  }

  public login(email: string, password: string): { token: string; user: User } {
    const cleanEmail = (email || '').trim().toLowerCase();
    const row = this.userRepository.findByEmail(cleanEmail);

    if (!row || !verifyPassword(password || '', row.password_hash)) {
      throw new Error('E-mail ou senha invalidos.');
    }

    const user: User = {
      id: row.id,
      name: row.name,
      email: row.email,
      createdAt: row.created_at
    };

    return { token: signToken(user), user };
  }
}
