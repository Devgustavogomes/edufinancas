import { useEffect, useState, type FormEvent } from 'react';

type TransactionKind = 'expense' | 'income';
type ActiveTab = 'transactions' | 'analytics';

interface User {
  id: string;
  name: string;
  email: string;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  kind: TransactionKind;
  category: string;
  date: string;
}

interface FinanceSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  byCategory: Record<string, number>;
}

interface DailyPoint {
  date: string;
  label: string;
  income: number;
  expense: number;
  balance: number;
}

const CATEGORIES = [
  { value: 'Alimentacao', label: 'Alimentação' },
  { value: 'Transporte', label: 'Transporte' },
  { value: 'Lazer', label: 'Lazer' },
  { value: 'Educacao', label: 'Educação' },
  { value: 'Renda', label: 'Renda' },
  { value: 'Outros', label: 'Outros' }
];

function formatCurrency(value: number): string {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function formatDate(value: string): string {
  if (!value) return '-';
  const parts = value.split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatShortDate(value: string): string {
  if (!value) return '-';
  const parts = value.split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}`;
}

function buildDailySeries(transactions: Transaction[]): DailyPoint[] {
  const byDate = new Map<string, { income: number; expense: number }>();

  for (const tx of transactions) {
    const current = byDate.get(tx.date) || { income: 0, expense: 0 };
    if (tx.kind === 'income') {
      current.income += tx.amount;
    } else {
      current.expense += tx.amount;
    }
    byDate.set(tx.date, current);
  }

  const sortedDates = Array.from(byDate.keys()).sort((a, b) => a.localeCompare(b));
  let runningBalance = 0;

  return sortedDates.map((d) => {
    const entry = byDate.get(d)!;
    runningBalance += entry.income - entry.expense;
    return {
      date: d,
      label: formatShortDate(d),
      income: Number(entry.income.toFixed(2)),
      expense: Number(entry.expense.toFixed(2)),
      balance: Number(runningBalance.toFixed(2))
    };
  });
}

function TimeChart({ points }: { points: DailyPoint[] }) {
  if (points.length === 0) {
    return <p className="vazio">Sem dados suficientes para exibir o gráfico.</p>;
  }

  const width = 760;
  const height = 270;
  const padLeft = 58;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 42;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const maxValue = Math.max(
    10,
    ...points.map((p) => Math.max(p.income, p.expense))
  );

  const step = chartW / points.length;
  const barWidth = Math.min(26, Math.max(10, step * 0.28));

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="Gráfico de entradas e gastos por data">
        {ticks.map((ratio) => {
          const y = padTop + chartH * (1 - ratio);
          const val = Math.round(maxValue * ratio);
          return (
            <g key={ratio}>
              <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#e5e7eb" strokeWidth="1" />
              <text x={padLeft - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#6b7280">
                R$ {val}
              </text>
            </g>
          );
        })}

        {points.map((point, index) => {
          const centerX = padLeft + step * index + step / 2;
          const incomeH = (point.income / maxValue) * chartH;
          const expenseH = (point.expense / maxValue) * chartH;

          return (
            <g key={point.date}>
              <rect
                x={centerX - barWidth - 2}
                y={padTop + chartH - incomeH}
                width={barWidth}
                height={Math.max(0, incomeH)}
                rx="3"
                fill="#059669"
              >
                <title>{`${formatDate(point.date)} - Entradas: ${formatCurrency(point.income)}`}</title>
              </rect>
              <rect
                x={centerX + 2}
                y={padTop + chartH - expenseH}
                width={barWidth}
                height={Math.max(0, expenseH)}
                rx="3"
                fill="#dc2626"
              >
                <title>{`${formatDate(point.date)} - Gastos: ${formatCurrency(point.expense)}`}</title>
              </rect>
              <text x={centerX} y={height - 16} textAnchor="middle" fontSize="11" fill="#4b5563">
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="chart-legenda">
        <span><i className="dot dot-income" /> Entradas</span>
        <span><i className="dot dot-expense" /> Gastos</span>
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('edufinancas_token') || '');
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('transactions');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<FinanceSummary>({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    byCategory: {}
  });
  const [filterCategory, setFilterCategory] = useState('');

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState<TransactionKind>('expense');
  const [category, setCategory] = useState('Alimentacao');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [alert, setAlert] = useState<{ text: string; type: 'sucesso' | 'erro' } | null>(null);

  function notify(text: string, type: 'sucesso' | 'erro' = 'sucesso') {
    setAlert({ text, type });
    setTimeout(() => setAlert(null), 3500);
  }

  function logout() {
    localStorage.removeItem('edufinancas_token');
    setToken('');
    setUser(null);
    setTransactions([]);
    setAllTransactions([]);
  }

  async function apiFetch(url: string, options: RequestInit = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
    const data = await response.json();
    if (response.status === 401 && token) {
      logout();
    }
    if (!response.ok) {
      throw new Error(data.error || 'Erro na requisicao.');
    }
    return data;
  }

  async function loadDashboard(selectedCategory = filterCategory) {
    const query = selectedCategory ? `?category=${encodeURIComponent(selectedCategory)}` : '';
    const [meRes, txRes, allTxRes, sumRes] = await Promise.all([
      apiFetch('/api/auth/me'),
      apiFetch(`/api/transactions${query}`),
      apiFetch('/api/transactions'),
      apiFetch('/api/summary')
    ]);
    setUser(meRes.user);
    setTransactions(txRes);
    setAllTransactions(allTxRes);
    setSummary(sumRes);
  }

  useEffect(() => {
    if (token) {
      loadDashboard().catch(() => {});
    }
  }, [token, filterCategory]);

  async function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body = authMode === 'login' ? { email, password } : { name, email, password };
      const data = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(body)
      });
      localStorage.setItem('edufinancas_token', data.token);
      setToken(data.token);
      setUser(data.user);
      setPassword('');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Erro ao autenticar.', 'erro');
    }
  }

  async function handleAddTransaction(e: FormEvent) {
    e.preventDefault();
    try {
      await apiFetch('/api/transactions', {
        method: 'POST',
        body: JSON.stringify({
          description,
          amount: Number(amount),
          kind,
          category,
          date
        })
      });
      setDescription('');
      setAmount('');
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
        <header className="topo">
          <div className="topo-conteudo">
            <div>
              <h1>EduFinanças</h1>
              <p>Controle simples de entradas e gastos para quem está começando</p>
            </div>
          </div>
        </header>

        <main className="auth-container">
          <div className="bloco auth-card">
            <h2>{authMode === 'login' ? 'Entrar na conta' : 'Criar conta'}</h2>

            {alert && <div className={`alerta ${alert.type}`}>{alert.text}</div>}

            <form onSubmit={handleAuthSubmit} className="auth-form">
              {authMode === 'register' && (
                <label>
                  Nome *
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    required
                  />
                </label>
              )}

              <label>
                E-mail *
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                />
              </label>

              <label>
                Senha *
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  required
                />
              </label>

              <button type="submit" className="btn">
                {authMode === 'login' ? 'Entrar' : 'Cadastrar'}
              </button>
            </form>

            <p className="auth-troca">
              {authMode === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'}{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              >
                {authMode === 'login' ? 'Criar conta' : 'Fazer login'}
              </button>
            </p>

            <p className="auth-demo">
              Conta de teste: <strong>demo@edufinancas.com</strong> / senha: <strong>123456</strong>
            </p>
          </div>
        </main>
      </>
    );
  }

  const categoryEntries = Object.entries(summary.byCategory || {});
  const dailyPoints = buildDailySeries(allTransactions);
  const maxCategoryExpense = Math.max(1, ...categoryEntries.map(([, total]) => total));

  return (
    <>
      <header className="topo">
        <div className="topo-conteudo topo-flex">
          <div>
            <h1>EduFinanças</h1>
            <p>Controle simples de entradas e gastos para quem está começando</p>
          </div>
          <div className="usuario-barra">
            <nav className="nav-abas">
              <button
                type="button"
                className={`aba-btn ${activeTab === 'transactions' ? 'ativa' : ''}`}
                onClick={() => setActiveTab('transactions')}
              >
                Lançamentos
              </button>
              <button
                type="button"
                className={`aba-btn ${activeTab === 'analytics' ? 'ativa' : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                Analytics
              </button>
            </nav>
            <span>Olá, {user?.name || 'Usuário'}</span>
            <button type="button" className="btn-sair" onClick={logout}>
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="resumo">
          <div className="card">
            <span className="rotulo">Entradas</span>
            <strong className="valor positivo">{formatCurrency(summary.totalIncome)}</strong>
          </div>
          <div className="card">
            <span className="rotulo">Gastos</span>
            <strong className="valor negativo">{formatCurrency(summary.totalExpense)}</strong>
          </div>
          <div className="card">
            <span className="rotulo">Saldo</span>
            <strong className="valor">{formatCurrency(summary.balance)}</strong>
          </div>
        </section>

        {alert && <div className={`alerta ${alert.type}`}>{alert.text}</div>}

        {activeTab === 'transactions' ? (
          <>
            <section className="bloco">
              <h2>Novo lançamento</h2>
              <form onSubmit={handleAddTransaction} className="grade-form">
                <label>
                  O que foi? *
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex: Almoço, Uber, Estágio..."
                    required
                  />
                </label>
                <label>
                  Valor (R$) *
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0,00"
                    required
                  />
                </label>
                <label>
                  Tipo
                  <select value={kind} onChange={(e) => setKind(e.target.value as TransactionKind)}>
                    <option value="expense">Gasto</option>
                    <option value="income">Entrada</option>
                  </select>
                </label>
                <label>
                  Categoria
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Data
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </label>
                <div>
                  <button type="submit" className="btn">
                    Registrar
                  </button>
                </div>
              </form>
            </section>

            <section className="grade-dupla">
              <div className="bloco">
                <div className="cabecalho-lista">
                  <h2>Seus lançamentos</h2>
                  <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                    <option value="">Todas as categorias</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Descrição</th>
                      <th>Categoria</th>
                      <th>Valor</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="vazio">
                          Nenhum lançamento encontrado.
                        </td>
                      </tr>
                    ) : (
                      transactions.map((item) => {
                        const isIncome = item.kind === 'income';
                        const label =
                          CATEGORIES.find((c) => c.value === item.category)?.label || item.category;
                        return (
                          <tr key={item.id}>
                            <td>{formatDate(item.date)}</td>
                            <td>{item.description}</td>
                            <td>{label}</td>
                            <td className={isIncome ? 'positivo' : 'negativo'}>
                              {isIncome ? '+' : '-'} {formatCurrency(item.amount)}
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn-remover"
                                onClick={() => handleRemoveTransaction(item.id)}
                              >
                                Remover
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              <div className="bloco">
                <h2>Gastos por categoria</h2>
                <ul className="lista-categorias">
                  {categoryEntries.length === 0 ? (
                    <li className="vazio">Sem gastos registrados.</li>
                  ) : (
                    categoryEntries.map(([cat, total]) => {
                      const label = CATEGORIES.find((c) => c.value === cat)?.label || cat;
                      return (
                        <li key={cat}>
                          <span>{label}</span>
                          <strong>{formatCurrency(total)}</strong>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            </section>
          </>
        ) : (
          <section className="analytics-grid">
            <div className="bloco">
              <h2>Entradas e Gastos ao Longo do Tempo</h2>
              <TimeChart points={dailyPoints} />
            </div>

            <div className="grade-dupla">
              <div className="bloco">
                <h2>Evolução Diária do Saldo</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Entradas</th>
                      <th>Gastos</th>
                      <th>Saldo Acumulado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dailyPoints.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="vazio">
                          Sem movimentações registradas.
                        </td>
                      </tr>
                    ) : (
                      dailyPoints.map((point) => (
                        <tr key={point.date}>
                          <td>{formatDate(point.date)}</td>
                          <td className="positivo">{formatCurrency(point.income)}</td>
                          <td className="negativo">{formatCurrency(point.expense)}</td>
                          <td>
                            <strong>{formatCurrency(point.balance)}</strong>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="bloco">
                <h2>Peso por Categoria</h2>
                <div className="barras-categoria">
                  {categoryEntries.length === 0 ? (
                    <p className="vazio">Sem gastos registrados.</p>
                  ) : (
                    categoryEntries.map(([cat, total]) => {
                      const label = CATEGORIES.find((c) => c.value === cat)?.label || cat;
                      const widthPct = Math.round((total / maxCategoryExpense) * 100);
                      return (
                        <div key={cat} className="barra-item">
                          <div className="barra-topo">
                            <span>{label}</span>
                            <strong>{formatCurrency(total)}</strong>
                          </div>
                          <div className="barra-trilho">
                            <div className="barra-preenchimento" style={{ width: `${widthPct}%` }} />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
