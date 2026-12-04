import type { AnalyticsResponse } from '../types/analytics';
import type { HttpRequestFn } from './httpClient';

export function createAnalyticsApi(request: HttpRequestFn) {
  return {
    get: () => request<AnalyticsResponse>('/api/analytics')
  };
}
