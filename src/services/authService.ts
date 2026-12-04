import crypto from 'node:crypto';
import { hashPassword, signToken, verifyPassword } from '../shared/auth/jwt.ts';
import type { UserRepository } from '../repositories/userRepository.ts';
import type { User } from '../shared/types/user.ts';

export class AuthService {
  private readonly userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  public register(name: string, email: string, password: string): { token: string; user: User } {
    if (this.userRepository.findByEmail(email)) {
      throw new Error('Este e-mail ja esta cadastrado.');
    }

    const user: User = {
      id: crypto.randomUUID().slice(0, 8),
      name,
      email,
      createdAt: new Date().toISOString()
    };

    this.userRepository.create(user, hashPassword(password));
    return { token: signToken(user), user };
  }

  public login(email: string, password: string): { token: string; user: User } {
    const row = this.userRepository.findByEmail(email);

    if (!row || !verifyPassword(password, row.password_hash)) {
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
