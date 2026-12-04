import { useState } from 'react';
import { AlertBanner } from './components/AlertBanner';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthForm } from './components/AuthForm';
import { CategorySummary } from './components/CategorySummary';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { useAlert } from './hooks/useAlert';
import { useAuth } from './hooks/useAuth';
import { useFinanceData } from './hooks/useFinanceData';
import type { ActiveTab } from './types/analytics';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('transactions');
  const { alert, notify } = useAlert();
  const { token, user, setUser, saveSession, logout } = useAuth();

  const {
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
  } = useFinanceData({
    token,
    activeTab,
    onUserLoaded: setUser,
    onSessionSaved: saveSession,
    onLogout: logout,
    onNotify: notify
  });

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-100 text-gray-900">
        <Header />
        <AuthForm alert={alert} onSubmit={authenticate} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 pb-10">
      <Header
        user={user}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onLogout={logout}
      />

      <main className="max-w-5xl mx-auto px-3 sm:px-6 mt-4 sm:mt-6 flex flex-col gap-4 sm:gap-5">
        <SummaryCards summary={summary} />
        <AlertBanner alert={alert} />

        {activeTab === 'transactions' ? (
          <>
            <TransactionForm
              editingTransaction={editingTransaction}
              onCreate={createTransaction}
              onUpdate={updateTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
              <div className="lg:col-span-2">
                <TransactionList
                  transactions={transactions}
                  filterCategory={filterCategory}
                  onFilterChange={setFilterCategory}
                  onEdit={setEditingTransaction}
                  onRemove={removeTransaction}
                />
              </div>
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
    </div>
  );
}
