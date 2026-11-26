/**
 * Banner de campanha, gerenciado pela tabela `campaign_banners` no Supabase.
 * O site mostra a campanha ativa (ativo = true e dentro de inicio/fim) de maior prioridade.
 * A página é revalidada a cada 5 minutos, então a troca aparece sozinha.
 */
export type Campaign = {
  id: number;
  campanha: string;
  modo: 'texto' | 'imagem';
  fim: string | null;
  imagem_desktop_url: string | null;
  imagem_mobile_url: string | null;
  texto_alternativo: string | null;
  selo: string | null;
  titulo: string | null;
  destaque: string | null;
  subtitulo: string | null;
  botao_texto: string | null;
  mensagem_whatsapp: string | null;
  tema: 'escuro' | 'azul' | 'claro';
  mostrar_contagem: boolean;
};

export const CAMPAIGN_REVALIDATE_SECONDS = 300;

export async function getActiveCampaign(): Promise<Campaign | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(
      `${url}/rest/v1/campaign_banners?select=id,campanha,modo,fim,imagem_desktop_url,imagem_mobile_url,texto_alternativo,selo,titulo,destaque,subtitulo,botao_texto,mensagem_whatsapp,tema,mostrar_contagem&order=prioridade.desc,created_at.desc&limit=1`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: CAMPAIGN_REVALIDATE_SECONDS, tags: ['campanha'] },
      },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Campaign[];
    const c = rows[0];
    if (!c) return null;
    if (c.modo === 'imagem' && !c.imagem_desktop_url && !c.imagem_mobile_url) return null;
    if (c.modo === 'texto' && !c.titulo && !c.destaque) return null;
    return c;
  } catch {
    return null;
  }
}
