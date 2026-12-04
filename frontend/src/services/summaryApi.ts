import type { FinanceSummary } from '../types/analytics';
import type { HttpRequestFn } from './httpClient';

export function createSummaryApi(request: HttpRequestFn) {
  return {
    get: () => request<FinanceSummary>('/api/summary')
  };
}
