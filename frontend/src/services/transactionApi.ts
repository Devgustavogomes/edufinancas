import type {
  CreateTransactionPayload,
  Transaction,
  UpdateTransactionPayload
} from '../types/transaction';
import type { HttpRequestFn } from './httpClient';

export function createTransactionApi(request: HttpRequestFn) {
  return {
    list: (category?: string) => {
      const query = category ? `?category=${encodeURIComponent(category)}` : '';
      return request<Transaction[]>(`/api/transactions${query}`);
    },

    create: (payload: CreateTransactionPayload) =>
      request<Transaction>('/api/transactions', {
        method: 'POST',
        body: JSON.stringify(payload)
      }),

    update: (id: string, payload: UpdateTransactionPayload) =>
      request<Transaction>(`/api/transactions/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      }),

    remove: (id: string) =>
      request<{ message: string }>(`/api/transactions/${id}`, {
        method: 'DELETE'
      })
  };
}
