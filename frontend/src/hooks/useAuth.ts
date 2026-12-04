import { useCallback, useState } from 'react';
import type { User } from '../types/user';

const TOKEN_STORAGE_KEY = 'edufinancas_token';

export function useAuth() {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [user, setUser] = useState<User | null>(null);

  const saveSession = useCallback((nextToken: string, nextUser: User) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setUser(null);
  }, []);

  return { token, user, setUser, saveSession, logout };
}
