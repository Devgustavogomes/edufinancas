import type { User } from '../types/user';
import type { HttpRequestFn } from './httpClient';

export function createAuthApi(request: HttpRequestFn) {
  return {
    login: (email: string, password: string) =>
      request<{ token: string; user: User }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      }),

    register: (name: string, email: string, password: string) =>
      request<{ token: string; user: User }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      }),

    getMe: () => request<{ user: User }>('/api/auth/me')
  };
}
