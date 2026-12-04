import type { ActiveTab } from '../types/analytics';
import type { User } from '../types/user';

interface HeaderProps {
  user?: User | null;
  activeTab?: ActiveTab;
  onChangeTab?: (tab: ActiveTab) => void;
  onLogout?: () => void;
}

export function Header({ user, activeTab, onChangeTab, onLogout }: HeaderProps) {
  const authenticated = Boolean(onLogout);

  return (
    <header className="bg-[#1e3a5f] text-white px-4 py-4 sm:px-6">
      <div
        className={`max-w-5xl mx-auto ${
          authenticated ? 'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between' : ''
        }`}
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">EduFinanças</h1>
          <p className="text-xs sm:text-sm text-blue-100">
            Controle simples de entradas e gastos para quem está começando
          </p>
        </div>

        {authenticated && (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            {onChangeTab && activeTab && (
              <nav className="grid grid-cols-2 gap-1.5 sm:flex sm:gap-2">
                <button
                  type="button"
                  onClick={() => onChangeTab('transactions')}
                  className={`px-3 py-2 sm:py-1.5 rounded text-sm font-medium border transition cursor-pointer ${
                    activeTab === 'transactions'
                      ? 'bg-white text-[#1e3a5f] border-white font-semibold'
                      : 'bg-transparent text-blue-100 border-white/25 hover:bg-white/10'
                  }`}
                >
                  Lançamentos
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTab('analytics')}
                  className={`px-3 py-2 sm:py-1.5 rounded text-sm font-medium border transition cursor-pointer ${
                    activeTab === 'analytics'
                      ? 'bg-white text-[#1e3a5f] border-white font-semibold'
                      : 'bg-transparent text-blue-100 border-white/25 hover:bg-white/10'
                  }`}
                >
                  Analytics
                </button>
              </nav>
            )}

            <div className="flex items-center justify-between sm:justify-end gap-3 text-sm">
              <span className="text-blue-100 truncate">Olá, {user?.name || 'Usuário'}</span>
              <button
                type="button"
                onClick={onLogout}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/30 rounded px-3 py-1.5 text-sm cursor-pointer"
              >
                Sair
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
