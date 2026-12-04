import type { ActiveTab, User } from '../types/finance';

interface HeaderProps {
  user?: User | null;
  activeTab?: ActiveTab;
  onChangeTab?: (tab: ActiveTab) => void;
  onLogout?: () => void;
}

export function Header({ user, activeTab, onChangeTab, onLogout }: HeaderProps) {
  const authenticated = Boolean(onLogout);

  return (
    <header className="topo">
      <div className={`topo-conteudo ${authenticated ? 'topo-flex' : ''}`}>
        <div>
          <h1>EduFinanças</h1>
          <p>Controle simples de entradas e gastos para quem está começando</p>
        </div>

        {authenticated && (
          <div className="usuario-barra">
            {onChangeTab && activeTab && (
              <nav className="nav-abas">
                <button
                  type="button"
                  className={`aba-btn ${activeTab === 'transactions' ? 'ativa' : ''}`}
                  onClick={() => onChangeTab('transactions')}
                >
                  Lançamentos
                </button>
                <button
                  type="button"
                  className={`aba-btn ${activeTab === 'analytics' ? 'ativa' : ''}`}
                  onClick={() => onChangeTab('analytics')}
                >
                  Analytics
                </button>
              </nav>
            )}
            <span>Olá, {user?.name || 'Usuário'}</span>
            <button type="button" className="btn-sair" onClick={onLogout}>
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
