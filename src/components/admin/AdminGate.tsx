'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const AdminPanel = dynamic(() => import('./AdminPanel').then((m) => m.AdminPanel), { ssr: false });

/**
 * Só carrega o painel (e o cliente do Supabase) se houver uma sessão salva no navegador.
 * Para visitantes comuns, este componente não faz nada e não pesa no site.
 */
export function AdminGate() {
  const [hasSession, setHasSession] = useState(false);
  useEffect(() => {
    try {
      const has = Object.keys(localStorage).some((k) => k.startsWith('sb-') && k.endsWith('-auth-token'));
      setHasSession(has);
    } catch {
      /* navegação privada etc. */
    }
  }, []);
  return hasSession ? <AdminPanel /> : null;
}
