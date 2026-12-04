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
    <main className="max-w-md mx-auto my-8 sm:my-12 px-4">
      <div className="bg-white border border-gray-200 rounded-lg p-5 sm:p-6 shadow-xs">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {authMode === 'login' ? 'Entrar na conta' : 'Criar conta'}
        </h2>

        {alert && (
          <div
            className={`px-4 py-3 rounded text-sm mb-3 ${
              alert.type === 'sucesso'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {alert.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {authMode === 'register' && (
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
              Nome *
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </label>
          )}

          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            E-mail *
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Senha *
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full mt-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded transition cursor-pointer"
          >
            {authMode === 'login' ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600">
          {authMode === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'}{' '}
          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="text-blue-600 hover:underline font-semibold cursor-pointer"
          >
            {authMode === 'login' ? 'Criar conta' : 'Fazer login'}
          </button>
        </p>

        <p className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 text-center">
          Conta de teste: <strong>demo@edufinancas.com</strong> / senha: <strong>123456</strong>
        </p>
      </div>
    </main>
  );
}
