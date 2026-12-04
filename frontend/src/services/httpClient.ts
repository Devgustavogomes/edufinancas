export type HttpRequestFn = <T>(url: string, options?: RequestInit) => Promise<T>;

export function createHttpClient(token: string, onUnauthorized: () => void): HttpRequestFn {
  return async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(url, {
      cache: 'no-store',
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });

    const data = await response.json();
    if (response.status === 401 && token) {
      onUnauthorized();
    }
    if (!response.ok) {
      throw new Error(data.error || 'Erro na requisicao.');
    }
    return data as T;
  };
}
