import { useState, type FormEvent } from 'react';

interface AuthFormProps {
  alert: { text: string; type: 'sucesso' | 'erro' } | null;
  onSubmit: (
    mode: 'login' | 'register',
    payload: { name?: string; email: string; password: string }
  ) => Promise<void>;
}

export function AuthForm({ alert, onSubmit }: AuthFormProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onSubmit(authMode, { name, email, password });
    setPassword('');
  }

  return (
    <main className="auth-container">
      <div className="bloco auth-card">
        <h2>{authMode === 'login' ? 'Entrar na conta' : 'Criar conta'}</h2>

        {alert && <div className={`alerta ${alert.type}`}>{alert.text}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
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
  );
}
