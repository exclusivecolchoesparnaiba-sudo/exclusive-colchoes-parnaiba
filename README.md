# Exclusive Colchões Ortobom · Parnaíba

Site institucional (landing page) focado em vendas pelo WhatsApp.

- **Stack:** Next.js 15 (App Router) · Tailwind CSS · Framer Motion · Vercel
- **Supabase:** tabela `lead_events` (cliques no WhatsApp, quiz e pedidos de orçamento) e bucket público `site` com as imagens.

## Onde editar
- `src/lib/site.ts` — WhatsApp, telefone, endereço, horário, Instagram.
- `src/lib/products.ts` — colchões exibidos (textos, firmeza, fotos).

## Variáveis de ambiente
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

## Ver os leads (Supabase → SQL Editor)
```sql
select * from lead_resumo_diario;               -- resumo por dia/evento/produto
select * from lead_events order by created_at desc limit 100;
```

## Banner de campanha (trocar a cada campanha)

O banner logo abaixo do menu vem da tabela **`campaign_banners`** no Supabase
(Supabase → Table Editor → `campaign_banners`). O site mostra **todas** as campanhas com
`ativo = true` dentro do período `inicio`/`fim` (até 8). Com mais de uma, vira um carrossel
que troca a cada 6 s, na ordem de `prioridade` (maior primeiro).
A troca aparece no site em até **5 minutos**, sem precisar publicar de novo.

**Nova campanha:** duplique a linha atual (ou insira uma nova), preencha os campos
e marque `ativo`. Desmarque `ativo` da campanha antiga (ou deixe a nova com
`prioridade` maior). Sem nenhuma campanha ativa, o banner simplesmente some.

| Campo | Para que serve |
|---|---|
| `campanha` | Nome interno (aparece nas estatísticas de clique) |
| `ativo` | Liga/desliga o banner |
| `inicio` / `fim` | Opcional: agenda início e fim automáticos |
| `prioridade` | Se houver mais de uma ativa, vence a maior |
| `modo` | `texto` (o site monta o banner) ou `imagem` (arte pronta) |
| `selo`, `titulo`, `destaque`, `subtitulo` | Textos do modo `texto` |
| `tema` | `escuro`, `azul` ou `claro` (modo `texto`) |
| `botao_texto` | Texto do botão |
| `mensagem_whatsapp` | Mensagem que já vem escrita no WhatsApp |
| `mostrar_contagem` | Contagem regressiva até `fim` |
| `imagem_desktop_url` | Arte para computador — **2400 × 750 px** |
| `imagem_mobile_url` | Arte para celular — **1080 × 1080 px** |
| `texto_alternativo` | Descrição da arte (acessibilidade e Google) |

Para usar arte pronta: envie as imagens em Supabase → Storage → bucket `site`
(pasta `banners/`), copie a URL pública e cole nos campos de imagem.

## Painel de administrador

- Acesse **/admin** e entre com o e-mail e a senha de administrador.
- Logado, o site mostra o botão **"Painel do banner"** (canto inferior esquerdo), com:
  ativar/desativar, editar, **substituir** (cria um novo e desativa os outros),
  excluir, enviar artes e prévia ao vivo. As mudanças aparecem no site na hora.
- **Trocar senha** e **Sair** ficam no rodapé do painel.
- Novos administradores: crie o usuário em Supabase → Authentication → Users e
  adicione o `id` dele na tabela `admins`.
