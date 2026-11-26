'use client';

type LeadEvent = 'whatsapp_click' | 'quiz_complete' | 'quote_request';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

function utm() {
  try {
    const p = new URLSearchParams(window.location.search);
    const out: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'].forEach((k) => {
      const v = p.get(k);
      if (v) out[k] = v.slice(0, 120);
    });
    return Object.keys(out).length ? out : null;
  } catch {
    return null;
  }
}

/**
 * Registra um evento de lead no Supabase. Nunca bloqueia a navegação:
 * usa keepalive para concluir mesmo quando o WhatsApp abre em seguida.
 */
export function track(
  event: LeadEvent,
  data: { source?: string; product?: string; name?: string; details?: Record<string, unknown> } = {},
) {
  if (!SUPABASE_URL || !SUPABASE_KEY || typeof window === 'undefined') return;
  try {
    const body = {
      event,
      source: data.source?.slice(0, 60) ?? null,
      product: data.product?.slice(0, 80) ?? null,
      name: data.name?.slice(0, 120) ?? null,
      details: data.details ?? null,
      page_path: (window.location.pathname + window.location.hash).slice(0, 200),
      referrer: document.referrer ? document.referrer.slice(0, 300) : null,
      utm: utm(),
      device: window.matchMedia('(max-width: 768px)').matches ? 'mobile' : 'desktop',
    };
    fetch(`${SUPABASE_URL}/rest/v1/lead_events`, {
      method: 'POST',
      keepalive: true,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(body),
    }).catch(() => {});
  } catch {
    /* silencioso */
  }
}
