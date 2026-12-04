import { useCallback, useEffect, useMemo, useState } from 'react';
import { createAnalyticsApi } from '../services/analyticsApi';
import { createAuthApi } from '../services/authApi';
import { createHttpClient } from '../services/httpClient';
import { createSummaryApi } from '../services/summaryApi';
import { createTransactionApi } from '../services/transactionApi';
import type { AlertType } from '../types/alert';
import type { ActiveTab, AnalyticsResponse, FinanceSummary } from '../types/analytics';
import type {
  CreateTransactionPayload,
  Transaction,
  UpdateTransactionPayload
} from '../types/transaction';
import type { User } from '../types/user';

interface UseFinanceDataParams {
  token: string;
  activeTab: ActiveTab;
  onUserLoaded: (user: User) => void;
  onSessionSaved: (token: string, user: User) => void;
  onLogout: () => void;
  onNotify: (text: string, type?: AlertType) => void;
}

const EMPTY_SUMMARY: FinanceSummary = {
  totalIncome: 0,
  totalExpense: 0,
  balance: 0,
  byCategory: {}
};

const EMPTY_ANALYTICS: AnalyticsResponse = {
  daily: [],
  byCategory: {},
  totalCount: 0
};

export function useFinanceData({
  token,
  activeTab,
  onUserLoaded,
  onSessionSaved,
  onLogout,
  onNotify
}: UseFinanceDataParams) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<FinanceSummary>(EMPTY_SUMMARY);
  const [analytics, setAnalytics] = useState<AnalyticsResponse>(EMPTY_ANALYTICS);
  const [filterCategory, setFilterCategory] = useState('');
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const apis = useMemo(() => {
    const request = createHttpClient(token, onLogout);
    return {
      auth: createAuthApi(request),
      transactions: createTransactionApi(request),
      summary: createSummaryApi(request),
      analytics: createAnalyticsApi(request)
    };
  }, [token, onLogout]);

  const refresh = useCallback(async () => {
    const [meRes, txRes, sumRes, analyticsRes] = await Promise.all([
      apis.auth.getMe(),
      apis.transactions.list(filterCategory || undefined),
      apis.summary.get(),
      apis.analytics.get()
    ]);

    onUserLoaded(meRes.user);
    setTransactions(txRes);
    setSummary(sumRes);
    setAnalytics(analyticsRes);
  }, [apis, filterCategory, onUserLoaded]);

  useEffect(() => {
    if (!token) {
      setTransactions([]);
      setSummary(EMPTY_SUMMARY);
      setAnalytics(EMPTY_ANALYTICS);
      return;
    }

    refresh().catch(() => {});
  }, [token, activeTab, refresh]);

  const authenticate = useCallback(
    async (
      mode: 'login' | 'register',
      payload: { name?: string; email: string; password: string }
    ) => {
      try {
        const result =
          mode === 'login'
            ? await apis.auth.login(payload.email, payload.password)
            : await apis.auth.register(payload.name || '', payload.email, payload.password);

        onSessionSaved(result.token, result.user);
      } catch (err) {
        onNotify(err instanceof Error ? err.message : 'Erro ao autenticar.', 'erro');
      }
    },
    [apis, onNotify, onSessionSaved]
  );

  const createTransaction = useCallback(
    async (payload: CreateTransactionPayload) => {
      try {
        await apis.transactions.create(payload);
        onNotify('Lançamento registrado.');
        await refresh();
      } catch (err) {
        onNotify(err instanceof Error ? err.message : 'Erro ao registrar.', 'erro');
      }
    },
    [apis, onNotify, refresh]
  );

  const updateTransaction = useCallback(
    async (id: string, payload: UpdateTransactionPayload) => {
      try {
        await apis.transactions.update(id, payload);
        setEditingTransaction(null);
        onNotify('Lançamento atualizado.');
        await refresh();
      } catch (err) {
        onNotify(err instanceof Error ? err.message : 'Erro ao atualizar.', 'erro');
      }
    },
    [apis, onNotify, refresh]
  );

  const removeTransaction = useCallback(
    async (id: string) => {
      try {
        await apis.transactions.remove(id);
        if (editingTransaction?.id === id) {
          setEditingTransaction(null);
        }
        onNotify('Lançamento removido.');
        await refresh();
      } catch (err) {
        onNotify(err instanceof Error ? err.message : 'Erro ao remover.', 'erro');
      }
    },
    [apis, editingTransaction, onNotify, refresh]
  );

  return {
    transactions,
    summary,
    analytics,
    filterCategory,
    setFilterCategory,
    editingTransaction,
    setEditingTransaction,
    authenticate,
    createTransaction,
    updateTransaction,
    removeTransaction
  };
}
