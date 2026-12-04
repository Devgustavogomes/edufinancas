import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthForm } from './components/AuthForm';
import { CategorySummary } from './components/CategorySummary';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { createApiClient } from './services/api';
import type {
  ActiveTab,
  CreateTransactionPayload,
  DailyPoint,
  FinanceSummary,
  Transaction,
  User
} from './types/finance';

interface AnalyticsResponse {
  daily: DailyPoint[];
  byCategory: Record<string, number>;
  totalCount: number;
}

export default function App() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('edufinancas_token') || '');
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('transactions');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsResponse>({
    daily: [],
    byCategory: {},
    totalCount: 0
  });
  const [summary, setSummary] = useState<FinanceSummary>({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    byCategory: {}
  });
  const [filterCategory, setFilterCategory] = useState('');
  const [alert, setAlert] = useState<{ text: string; type: 'sucesso' | 'erro' } | null>(null);

  const notify = useCallback((text: string, type: 'sucesso' | 'erro' = 'sucesso') => {
    setAlert({ text, type });
    setTimeout(() => setAlert(null), 3500);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('edufinancas_token');
    setToken('');
    setUser(null);
    setTransactions([]);
    setAnalytics({ daily: [], byCategory: {}, totalCount: 0 });
  }, []);

  const apiFetch = useMemo(() => createApiClient(token, logout), [token, logout]);

  const loadDashboard = useCallback(
    async (selectedCategory = filterCategory) => {
      const query = selectedCategory ? `?category=${encodeURIComponent(selectedCategory)}` : '';
      const [meRes, txRes, sumRes, analyticsRes] = await Promise.all([
        apiFetch<{ user: User }>('/api/auth/me'),
        apiFetch<Transaction[]>(`/api/transactions${query}`),
        apiFetch<FinanceSummary>('/api/summary'),
        apiFetch<AnalyticsResponse>('/api/analytics')
      ]);
      setUser(meRes.user);
      setTransactions(txRes);
      setSummary(sumRes);
      setAnalytics(analyticsRes);
    },
    [apiFetch, filterCategory]
  );

  useEffect(() => {
    if (token) {
      loadDashboard().catch(() => {});
    }
  }, [token, activeTab, loadDashboard]);

  async function handleAuth(
    mode: 'login' | 'register',
    payload: { name?: string; email: string; password: string }
  ) {
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const data = await apiFetch<{ token: string; user: User }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      localStorage.setItem('edufinancas_token', data.token);
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Erro ao autenticar.', 'erro');
    }
  }

  async function handleCreateTransaction(payload: CreateTransactionPayload) {
    try {
      await apiFetch('/api/transactions', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      notify('Lançamento registrado.');
      await loadDashboard();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Erro ao registrar.', 'erro');
    }
  }

  async function handleRemoveTransaction(id: string) {
    try {
      await apiFetch(`/api/transactions/${id}`, { method: 'DELETE' });
      notify('Lançamento removido.');
      await loadDashboard();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Erro ao remover.', 'erro');
    }
  }

  if (!token) {
    return (
      <>
        <Header />
        <AuthForm alert={alert} onSubmit={handleAuth} />
      </>
    );
  }

  return (
    <>
      <Header
        user={user}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onLogout={logout}
      />

      <main className="container">
        <SummaryCards summary={summary} />

        {alert && <div className={`alerta ${alert.type}`}>{alert.text}</div>}

        {activeTab === 'transactions' ? (
          <>
            <TransactionForm onCreate={handleCreateTransaction} />
            <section className="grade-dupla">
              <TransactionList
                transactions={transactions}
                filterCategory={filterCategory}
                onFilterChange={setFilterCategory}
                onRemove={handleRemoveTransaction}
              />
              <CategorySummary byCategory={summary.byCategory} />
            </section>
          </>
        ) : (
          <AnalyticsView
            dailyPoints={analytics.daily}
            byCategory={analytics.byCategory}
            totalCount={analytics.totalCount}
          />
        )}
      </main>
    </>
  );
}
