import type { DailyPoint } from '../types/analytics';
import { CATEGORIES } from '../types/category';

const CATEGORY_LABEL_MAP = new Map(CATEGORIES.map((c) => [c.value, c.label]));

export function formatCurrency(value: number): string {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export function formatDate(value: string): string {
  if (!value) return '-';
  const parts = value.split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABEL_MAP.get(category) ?? category;
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export type { DailyPoint };
