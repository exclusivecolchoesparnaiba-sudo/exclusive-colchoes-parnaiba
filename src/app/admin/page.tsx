'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { supabase } from '@/lib/supabaseBrowser';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Já logado como admin? Vai direto para o site com o painel aberto.
    supabase()
      .auth.getSession()
      .then(async ({ data }) => {
        if (!data.session) return;
        const { data: ok } = await supabase().rpc('is_admin');
        if (ok === true) {
          sessionStorage.setItem('abrir-painel', '1');
          router.replace('/');
        }
      });
  }, [router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await supabase().auth.signInWithPassword({ email: email.trim(), password });
    if (err) {
      setLoading(false);
      setError('E-mail ou senha incorretos.');
      return;
    }
    const { data: ok } = await supabase().rpc('is_admin');
    if (ok !== true) {
      await supabase().auth.signOut();
      setLoading(false);
      setError('Esta conta não tem acesso de administrador.');
      return;
    }
    sessionStorage.setItem('abrir-painel', '1');
    router.replace('/');
  };

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-sand-100 px-5 py-12">
      <div className="w-full max-w-sm">
        <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-ink-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </a>
        <form onSubmit={submit} className="rounded-3xl bg-white p-8 shadow-lift">
          <Logo className="h-12 w-auto text-brand" />
          <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute">
            <Lock className="h-3.5 w-3.5" /> Acesso administrativo
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Entrar no painel</h1>

          <label className="mt-7 block">
            <span className="text-sm font-medium">E-mail</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-ink/12 bg-sand-50 px-4 outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-medium">Senha</span>
            <div className="relative mt-2">
              <input
                type={show ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 w-full rounded-xl border border-ink/12 bg-sand-50 px-4 pr-12 outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-ink-mute hover:text-ink"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={loading} className="btn-dark mt-6 w-full disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}
