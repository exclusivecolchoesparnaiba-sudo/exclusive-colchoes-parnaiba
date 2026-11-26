import { revalidatePath, revalidateTag } from 'next/cache';

export const dynamic = 'force-dynamic';

/** Atualiza a página na hora após uma alteração feita no painel de admin. */
export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return Response.json({ ok: false }, { status: 401 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return Response.json({ ok: false }, { status: 500 });

  // Confirma no Supabase que o token pertence a um administrador.
  const check = await fetch(`${url}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: '{}',
    cache: 'no-store',
  });
  if (!check.ok) return Response.json({ ok: false }, { status: 401 });
  if ((await check.json()) !== true) return Response.json({ ok: false }, { status: 403 });

  revalidateTag('campanha');
  revalidatePath('/');
  return Response.json({ ok: true });
}
