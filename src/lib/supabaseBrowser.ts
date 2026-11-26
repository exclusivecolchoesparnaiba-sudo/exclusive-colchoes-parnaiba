'use client';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

/** Chave onde o Supabase guarda a sessão no navegador (sb-<ref>-auth-token). */
export const AUTH_STORAGE_KEY = `sb-${new globalThis.URL(URL).hostname.split('.')[0]}-auth-token`;

let client: SupabaseClient | null = null;

export function supabase() {
  if (!client) {
    client = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  }
  return client;
}

/** Pede ao site para atualizar o banner imediatamente (sem esperar os 5 minutos). */
export async function refreshSite() {
  const { data } = await supabase().auth.getSession();
  const token = data.session?.access_token;
  if (!token) return false;
  const res = await fetch('/api/revalidate', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
  return res.ok;
}
