/**
 * Banner de campanha, gerenciado pela tabela `campaign_banners` no Supabase.
 * O site mostra todas as campanhas ativas (ativo = true e dentro de inicio/fim), em carrossel,
 * ordenadas pela prioridade.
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

const VALID = (c: Campaign) =>
  c.modo === 'imagem' ? !!(c.imagem_desktop_url || c.imagem_mobile_url) : !!(c.titulo || c.destaque);

/** Todas as campanhas vigentes, da maior para a menor prioridade (máx. 8). */
export async function getActiveCampaigns(): Promise<Campaign[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/campaign_banners?select=id,campanha,modo,fim,imagem_desktop_url,imagem_mobile_url,texto_alternativo,selo,titulo,destaque,subtitulo,botao_texto,mensagem_whatsapp,tema,mostrar_contagem&order=prioridade.desc,created_at.desc&limit=8`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: CAMPAIGN_REVALIDATE_SECONDS, tags: ['campanha'] },
      },
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as Campaign[];
    return rows.filter(VALID);
  } catch {
    return [];
  }
}
