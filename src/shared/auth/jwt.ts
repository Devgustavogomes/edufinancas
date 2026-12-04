import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import type { AuthPayload } from '../types/user.ts';

const SECRET = process.env.JWT_SECRET || 'edufinancas-local-secret';

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, originalHash] = stored.split(':');
  if (!salt || !originalHash) return false;
  const hash = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHash, 'hex');
  if (hash.length !== original.length) return false;
  return crypto.timingSafeEqual(hash, original);
}

export function signToken(user: { id: string; name: string; email: string }): string {
  return jwt.sign({ id: user.id, name: user.name, email: user.email }, SECRET, {
    expiresIn: '7d'
  });
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    return jwt.verify(token, SECRET) as AuthPayload;
  } catch {
    return null;
  }
}
