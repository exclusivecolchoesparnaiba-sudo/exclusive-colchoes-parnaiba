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
