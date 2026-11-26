'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  ImageIcon,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Power,
  Settings2,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import type { Campaign } from '@/lib/campaign';
import { refreshSite, supabase } from '@/lib/supabaseBrowser';
import { CampaignBanner } from '../CampaignBanner';

type Row = Campaign & { ativo: boolean; inicio: string | null; prioridade: number; created_at: string };

type Draft = {
  id?: number;
  campanha: string;
  modo: 'texto' | 'imagem';
  selo: string;
  titulo: string;
  destaque: string;
  subtitulo: string;
  botao_texto: string;
  mensagem_whatsapp: string;
  tema: 'escuro' | 'azul' | 'claro';
  imagem_desktop_url: string;
  imagem_mobile_url: string;
  texto_alternativo: string;
  fim: string; // datetime-local
  mostrar_contagem: boolean;
  ativo: boolean;
  desativarOutros: boolean;
};

const emptyDraft = (desativarOutros = false): Draft => ({
  campanha: '',
  modo: 'texto',
  selo: '',
  titulo: '',
  destaque: '',
  subtitulo: '',
  botao_texto: 'Quero aproveitar',
  mensagem_whatsapp: '',
  tema: 'escuro',
  imagem_desktop_url: '',
  imagem_mobile_url: '',
  texto_alternativo: '',
  fim: '',
  mostrar_contagem: false,
  ativo: true,
  desativarOutros,
});

const toLocal = (iso: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

const fromRow = (r: Row): Draft => ({
  id: r.id,
  campanha: r.campanha,
  modo: r.modo,
  selo: r.selo ?? '',
  titulo: r.titulo ?? '',
  destaque: r.destaque ?? '',
  subtitulo: r.subtitulo ?? '',
  botao_texto: r.botao_texto ?? '',
  mensagem_whatsapp: r.mensagem_whatsapp ?? '',
  tema: r.tema,
  imagem_desktop_url: r.imagem_desktop_url ?? '',
  imagem_mobile_url: r.imagem_mobile_url ?? '',
  texto_alternativo: r.texto_alternativo ?? '',
  fim: toLocal(r.fim),
  mostrar_contagem: r.mostrar_contagem,
  ativo: r.ativo,
  desativarOutros: false,
});

const toCampaign = (d: Draft): Campaign => ({
  id: d.id ?? 0,
  campanha: d.campanha || 'Prévia',
  modo: d.modo,
  fim: d.fim ? new Date(d.fim).toISOString() : null,
  imagem_desktop_url: d.imagem_desktop_url || null,
  imagem_mobile_url: d.imagem_mobile_url || null,
  texto_alternativo: d.texto_alternativo || null,
  selo: d.selo || null,
  titulo: d.titulo || null,
  destaque: d.destaque || null,
  subtitulo: d.subtitulo || null,
  botao_texto: d.botao_texto || null,
  mensagem_whatsapp: d.mensagem_whatsapp || null,
  tema: d.tema,
  mostrar_contagem: d.mostrar_contagem,
});

function status(r: Row) {
  const now = Date.now();
  if (!r.ativo) return { label: 'Desativado', cls: 'bg-ink/[0.06] text-ink-mute' };
  if (r.fim && new Date(r.fim).getTime() <= now) return { label: 'Encerrado', cls: 'bg-amber-50 text-amber-700' };
  if (r.inicio && new Date(r.inicio).getTime() > now) return { label: 'Agendado', cls: 'bg-blue-50 text-blue-700' };
  return { label: 'No ar', cls: 'bg-emerald-50 text-emerald-700' };
}

/* ------------------------------------------------------------------ */

export function AdminPanel() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [pwOpen, setPwOpen] = useState(false);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 3500);
  };

  const load = useCallback(async () => {
    const { data, error } = await supabase()
      .from('campaign_banners')
      .select('*')
      .order('prioridade', { ascending: false })
      .order('created_at', { ascending: false });
    if (!error && data) setRows(data as Row[]);
  }, []);

  useEffect(() => {
    (async () => {
      const { data } = await supabase().auth.getSession();
      if (!data.session) return;
      const { data: ok } = await supabase().rpc('is_admin');
      if (ok !== true) return;
      setEmail(data.session.user.email ?? null);
      setIsAdmin(true);
      await load();
      if (sessionStorage.getItem('abrir-painel')) {
        sessionStorage.removeItem('abrir-painel');
        setOpen(true);
      }
    })();
  }, [load]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const publish = async (msg: string) => {
    await load();
    const ok = await refreshSite();
    router.refresh();
    flash(ok ? msg : `${msg} (o site atualiza em até 5 min)`);
  };

  const toggle = async (r: Row) => {
    setBusy(true);
    const { error } = await supabase().from('campaign_banners').update({ ativo: !r.ativo }).eq('id', r.id);
    setBusy(false);
    if (error) return flash('Não foi possível salvar. Tente novamente.');
    await publish(r.ativo ? 'Banner desativado.' : 'Banner ativado.');
  };

  const remove = async (r: Row) => {
    if (!confirm(`Excluir o banner "${r.campanha}"? Esta ação não pode ser desfeita.`)) return;
    setBusy(true);
    const { error } = await supabase().from('campaign_banners').delete().eq('id', r.id);
    setBusy(false);
    if (error) return flash('Não foi possível excluir.');
    await publish('Banner excluído.');
  };

  /** Move um banner na ordem do carrossel (troca de posição com o vizinho). */
  const move = async (idx: number, dir: -1 | 1) => {
    const j = idx + dir;
    if (j < 0 || j >= rows.length) return;
    const order = [...rows];
    [order[idx], order[j]] = [order[j], order[idx]];
    setBusy(true);
    const n = order.length;
    const changes = order
      .map((r, k) => ({ id: r.id, prioridade: (n - k) * 10, old: r.prioridade }))
      .filter((x) => x.prioridade !== x.old);
    for (const ch of changes) {
      await supabase().from('campaign_banners').update({ prioridade: ch.prioridade }).eq('id', ch.id);
    }
    setBusy(false);
    await publish('Ordem atualizada.');
  };

  const save = async (d: Draft) => {
    if (!d.campanha.trim()) return flash('Dê um nome para a campanha.');
    if (d.modo === 'texto' && !d.titulo.trim() && !d.destaque.trim()) return flash('Preencha o título ou o destaque.');
    if (d.modo === 'imagem' && !d.imagem_desktop_url && !d.imagem_mobile_url) return flash('Envie ao menos uma arte.');
    setBusy(true);
    const db = supabase();
    const payload = {
      campanha: d.campanha.trim(),
      modo: d.modo,
      selo: d.selo.trim() || null,
      titulo: d.titulo.trim() || null,
      destaque: d.destaque.trim() || null,
      subtitulo: d.subtitulo.trim() || null,
      botao_texto: d.botao_texto.trim() || null,
      mensagem_whatsapp: d.mensagem_whatsapp.trim() || null,
      tema: d.tema,
      imagem_desktop_url: d.imagem_desktop_url || null,
      imagem_mobile_url: d.imagem_mobile_url || null,
      texto_alternativo: d.texto_alternativo.trim() || null,
      fim: d.fim ? new Date(d.fim).toISOString() : null,
      mostrar_contagem: !!d.fim && d.mostrar_contagem,
      ativo: d.ativo,
      ...(d.id ? {} : { prioridade: Math.max(0, ...rows.map((r) => r.prioridade)) + 1 }),
    };
    let id = d.id;
    if (d.id) {
      const { error } = await db.from('campaign_banners').update(payload).eq('id', d.id);
      if (error) {
        setBusy(false);
        return flash('Não foi possível salvar.');
      }
    } else {
      const { data, error } = await db.from('campaign_banners').insert(payload).select('id').single();
      if (error || !data) {
        setBusy(false);
        return flash('Não foi possível salvar.');
      }
      id = data.id;
    }
    if (d.ativo && d.desativarOutros) {
      await db.from('campaign_banners').update({ ativo: false }).neq('id', id!).eq('ativo', true);
    }
    setBusy(false);
    setDraft(null);
    await publish(d.ativo ? 'Banner publicado no site!' : 'Banner salvo (desativado).');
  };

  const logout = async () => {
    await supabase().auth.signOut();
    setIsAdmin(false);
    setOpen(false);
  };

  if (!isAdmin) return null;
  const liveList = rows.filter((r) => status(r).label === 'No ar');
  const live = liveList[0];

  return (
    <>
      {/* Botão flutuante */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-28 left-4 z-[45] flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-brand md:bottom-6 md:left-6"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <Settings2 className="h-4 w-4" />
        Painel do banner
      </button>

      {toast && (
        <div className="fixed left-1/2 top-24 z-[80] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-lift">
          {toast}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => !busy && setOpen(false)} />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Painel do banner"
            className="relative flex h-full w-full flex-col bg-sand-50 shadow-lift md:max-w-[560px]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-ink/[0.07] bg-white px-5 py-4">
              <div className="flex min-w-0 items-center gap-2">
                {draft && (
                  <button
                    onClick={() => setDraft(null)}
                    className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink/[0.05]"
                    aria-label="Voltar"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}
                <div className="min-w-0">
                  <p className="font-semibold">{draft ? (draft.id ? 'Editar banner' : 'Novo banner') : 'Painel do banner'}</p>
                  <p className="truncate text-xs text-ink-mute">{email}</p>
                </div>
              </div>
              <button
                onClick={() => !busy && setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink/[0.05]"
                aria-label="Fechar painel"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto">
              {draft ? (
                <Editor draft={draft} setDraft={setDraft} onSave={save} busy={busy} flash={flash} />
              ) : (
                <div className="p-5">
                  <div className="rounded-2xl border border-ink/[0.07] bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">
                      No ar agora {liveList.length > 0 && `(${liveList.length})`}
                    </p>
                    {liveList.length ? (
                      <ol className="mt-2 space-y-1">
                        {liveList.map((r, k) => (
                          <li key={r.id} className="flex items-center gap-2 text-[0.95rem] font-semibold">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-[0.65rem] text-emerald-700">
                              {k + 1}
                            </span>
                            {r.campanha}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-1 text-lg font-semibold">Nenhum banner ativo</p>
                    )}
                    <p className="mt-2 text-sm text-ink-soft">
                      {liveList.length > 1
                        ? 'Os banners alternam sozinhos a cada 6 segundos, nesta ordem.'
                        : live
                          ? 'Este é o banner que os visitantes veem abaixo do menu.'
                          : 'Sem banner ativo, a área do banner fica oculta no site.'}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => setDraft(emptyDraft(false))} className="btn-dark !min-h-[44px] !px-5 !text-sm">
                        <Plus className="h-4 w-4" />
                        {live ? 'Adicionar banner' : 'Criar banner'}
                      </button>
                      {live && (
                        <button onClick={() => setDraft(emptyDraft(true))} className="btn-ghost !min-h-[44px] !px-5 !text-sm">
                          <Pencil className="h-4 w-4" /> Substituir {liveList.length > 1 ? 'todos' : 'banner'}
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">
                    Todos os banners ({rows.length})
                  </h3>
                  {rows.length > 1 && (
                    <p className="-mt-1 mb-3 text-xs text-ink-mute">Use as setas para definir a ordem de exibição no carrossel.</p>
                  )}
                  <ul className="space-y-3">
                    {rows.map((r, idx) => {
                      const st = status(r);
                      return (
                        <li key={r.id} className="rounded-2xl border border-ink/[0.07] bg-white p-4">
                          <div className="flex items-start gap-3">
                            <Thumb r={r} />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="truncate font-semibold">{r.campanha}</p>
                                <span className={`rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${st.cls}`}>{st.label}</span>
                              </div>
                              <p className="mt-0.5 text-xs text-ink-mute">
                                {r.modo === 'imagem' ? 'Arte pronta' : 'Banner de texto'}
                                {r.fim && ` · termina ${new Date(r.fim).toLocaleDateString('pt-BR')}`}
                              </p>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              onClick={() => toggle(r)}
                              disabled={busy}
                              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition ${
                                r.ativo ? 'bg-ink/[0.06] text-ink hover:bg-ink/[0.1]' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                              }`}
                            >
                              <Power className="h-3.5 w-3.5" /> {r.ativo ? 'Desativar' : 'Ativar'}
                            </button>
                            <button
                              onClick={() => setDraft(fromRow(r))}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink/[0.06] px-3.5 text-xs font-semibold hover:bg-ink/[0.1]"
                            >
                              <Pencil className="h-3.5 w-3.5" /> Editar
                            </button>
                            <button
                              onClick={() => remove(r)}
                              disabled={busy}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Excluir
                            </button>
                            {rows.length > 1 && (
                              <span className="ml-auto flex gap-1">
                                <button
                                  onClick={() => move(idx, -1)}
                                  disabled={busy || idx === 0}
                                  aria-label={`Subir ${r.campanha}`}
                                  className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/[0.06] hover:bg-ink/[0.1] disabled:opacity-30"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => move(idx, 1)}
                                  disabled={busy || idx === rows.length - 1}
                                  aria-label={`Descer ${r.campanha}`}
                                  className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/[0.06] hover:bg-ink/[0.1] disabled:opacity-30"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" />
                                </button>
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-2 border-t border-ink/[0.07] pt-5">
                    <button onClick={() => setPwOpen((v) => !v)} className="btn-ghost !min-h-[40px] !px-4 !text-xs">
                      <KeyRound className="h-3.5 w-3.5" /> Trocar senha
                    </button>
                    <button onClick={logout} className="btn-ghost !min-h-[40px] !px-4 !text-xs">
                      <LogOut className="h-3.5 w-3.5" /> Sair
                    </button>
                  </div>
                  {pwOpen && <ChangePassword flash={flash} onDone={() => setPwOpen(false)} />}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

function Thumb({ r }: { r: Row }) {
  const src = r.imagem_mobile_url || r.imagem_desktop_url;
  if (r.modo === 'imagem' && src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />;
  }
  const bg = r.tema === 'azul' ? 'bg-brand text-white' : r.tema === 'claro' ? 'bg-sand-100 text-brand' : 'bg-ink text-gold-light';
  return (
    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl px-1 text-center text-[0.6rem] font-bold leading-tight ${bg}`}>
      {(r.destaque || r.titulo || '').slice(0, 18)}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {hint && <span className="ml-1 text-xs text-ink-mute">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls =
  'h-11 w-full rounded-xl border border-ink/12 bg-white px-3.5 text-[0.95rem] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';

function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { v: T; label: string; icon?: React.ReactNode }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex rounded-xl bg-ink/[0.05] p-1">
      {options.map((o) => (
        <button
          type="button"
          key={o.v}
          onClick={() => onChange(o.v)}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition ${
            value === o.v ? 'bg-white text-ink shadow-soft' : 'text-ink-mute hover:text-ink'
          }`}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Editor({
  draft,
  setDraft,
  onSave,
  busy,
  flash,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
  onSave: (d: Draft) => void;
  busy: boolean;
  flash: (m: string) => void;
}) {
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft({ ...draft, [k]: v });

  return (
    <div className="p-5">
      <Preview campaign={toCampaign(draft)} />

      <div className="mt-6 space-y-5">
        <Field label="Nome da campanha" hint="(uso interno)">
          <input className={inputCls} value={draft.campanha} onChange={(e) => set('campanha', e.target.value)} placeholder="Ex.: Natal 2026" />
        </Field>

        <Field label="Tipo de banner">
          <Segmented
            value={draft.modo}
            onChange={(v) => set('modo', v)}
            options={[
              { v: 'texto', label: 'Texto', icon: <Type className="h-4 w-4" /> },
              { v: 'imagem', label: 'Arte pronta', icon: <ImageIcon className="h-4 w-4" /> },
            ]}
          />
        </Field>

        {draft.modo === 'texto' ? (
          <>
            <Field label="Selo" hint="(texto pequeno no topo)">
              <input className={inputCls} value={draft.selo} onChange={(e) => set('selo', e.target.value)} placeholder="Ex.: Natal Ortobom" />
            </Field>
            <Field label="Título">
              <input className={inputCls} value={draft.titulo} onChange={(e) => set('titulo', e.target.value)} placeholder="Ex.: Presenteie com qualidade de sono" />
            </Field>
            <Field label="Destaque" hint="(texto grande)">
              <input className={inputCls} value={draft.destaque} onChange={(e) => set('destaque', e.target.value)} placeholder="Ex.: até 40% OFF" />
            </Field>
            <Field label="Subtítulo">
              <textarea
                className={`${inputCls} h-auto min-h-[76px] py-2.5`}
                value={draft.subtitulo}
                onChange={(e) => set('subtitulo', e.target.value)}
                placeholder="Ex.: Em produtos selecionados · Até 10x sem juros"
              />
            </Field>
            <Field label="Cor do banner">
              <Segmented
                value={draft.tema}
                onChange={(v) => set('tema', v)}
                options={[
                  { v: 'escuro', label: 'Escuro' },
                  { v: 'azul', label: 'Azul' },
                  { v: 'claro', label: 'Claro' },
                ]}
              />
            </Field>
            <Field label="Texto do botão">
              <input className={inputCls} value={draft.botao_texto} onChange={(e) => set('botao_texto', e.target.value)} />
            </Field>
          </>
        ) : (
          <>
            <Uploader
              label="Arte para computador"
              hint="2400 × 750 px"
              ratio={2400 / 750}
              value={draft.imagem_desktop_url}
              onChange={(v) => set('imagem_desktop_url', v)}
              flash={flash}
            />
            <Uploader
              label="Arte para celular"
              hint="1080 × 1080 px"
              ratio={1}
              value={draft.imagem_mobile_url}
              onChange={(v) => set('imagem_mobile_url', v)}
              flash={flash}
            />
            <Field label="Descrição da arte" hint="(acessibilidade)">
              <input
                className={inputCls}
                value={draft.texto_alternativo}
                onChange={(e) => set('texto_alternativo', e.target.value)}
                placeholder="Ex.: Natal Ortobom com até 40% de desconto"
              />
            </Field>
          </>
        )}

        <Field label="Mensagem do WhatsApp" hint="(já vem escrita para o cliente)">
          <textarea
            className={`${inputCls} h-auto min-h-[76px] py-2.5`}
            value={draft.mensagem_whatsapp}
            onChange={(e) => set('mensagem_whatsapp', e.target.value)}
            placeholder="Ex.: Olá! Vi a promoção de Natal no site e quero saber mais."
          />
        </Field>

        <Field label="Termina em" hint="(opcional — o banner sai do ar sozinho)">
          <input type="datetime-local" className={inputCls} value={draft.fim} onChange={(e) => set('fim', e.target.value)} />
        </Field>
        {draft.fim && draft.modo === 'texto' && (
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-brand" checked={draft.mostrar_contagem} onChange={(e) => set('mostrar_contagem', e.target.checked)} />
            Mostrar contagem regressiva
          </label>
        )}

        <div className="space-y-3 rounded-2xl border border-ink/[0.07] bg-white p-4">
          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" className="h-4 w-4 accent-brand" checked={draft.ativo} onChange={(e) => set('ativo', e.target.checked)} />
            Publicar no site ao salvar
          </label>
          {draft.ativo && (
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-brand"
                checked={draft.desativarOutros}
                onChange={(e) => set('desativarOutros', e.target.checked)}
              />
              Desativar os outros banners (substituir)
            </label>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 -mx-5 mt-6 border-t border-ink/[0.07] bg-sand-50/95 px-5 py-4 backdrop-blur">
        <button onClick={() => onSave(draft)} disabled={busy} className="btn-dark w-full disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          {draft.ativo ? 'Salvar e publicar' : 'Salvar'}
        </button>
      </div>
    </div>
  );
}

/** Prévia em escala real do banner, reduzida para caber no painel. */
function Preview({ campaign }: { campaign: Campaign }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState<number | undefined>();
  const [desktop, setDesktop] = useState(true);
  const BASE = 1280;

  useLayoutEffect(() => {
    const calc = () => {
      const isDesk = window.innerWidth >= 768;
      setDesktop(isDesk);
      const w = wrap.current?.clientWidth ?? BASE;
      const s = isDesk ? w / BASE : 1;
      setScale(s);
      setH(inner.current ? inner.current.scrollHeight * s : undefined);
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (inner.current) ro.observe(inner.current);
    window.addEventListener('resize', calc);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', calc);
    };
  }, [campaign]);

  const empty =
    (campaign.modo === 'texto' && !campaign.titulo && !campaign.destaque) ||
    (campaign.modo === 'imagem' && !campaign.imagem_desktop_url && !campaign.imagem_mobile_url);

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">
        Prévia {desktop ? '(computador)' : '(celular)'}
      </p>
      <div ref={wrap} className="pointer-events-none overflow-hidden rounded-2xl border border-dashed border-ink/15 bg-sand-50" style={{ height: empty ? 120 : h }}>
        {empty ? (
          <div className="flex h-full items-center justify-center text-sm text-ink-mute">Preencha os campos para ver a prévia</div>
        ) : (
          <div ref={inner} style={desktop ? { width: BASE, transform: `scale(${scale})`, transformOrigin: 'top left' } : undefined} className="pb-4">
            <CampaignBanner campaign={campaign} />
          </div>
        )}
      </div>
    </div>
  );
}

function Uploader({
  label,
  hint,
  ratio,
  value,
  onChange,
  flash,
}: {
  label: string;
  hint: string;
  ratio: number;
  value: string;
  onChange: (v: string) => void;
  flash: (m: string) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [warn, setWarn] = useState('');

  const pick = async (file?: File | null) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return flash('Use uma imagem JPG, PNG ou WEBP.');
    if (file.size > 5 * 1024 * 1024) return flash('A imagem deve ter no máximo 5 MB.');
    setLoading(true);
    // confere proporção
    try {
      const bmp = await createImageBitmap(file);
      const r = bmp.width / bmp.height;
      setWarn(Math.abs(r - ratio) / ratio > 0.08 ? `A imagem tem ${bmp.width}×${bmp.height}px; o ideal é ${hint}. Ela será recortada.` : '');
    } catch {
      setWarn('');
    }
    const ext = file.type.split('/')[1].replace('jpeg', 'jpg');
    const path = `banners/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await supabase().storage.from('site').upload(path, file, { cacheControl: '31536000', contentType: file.type });
    setLoading(false);
    if (error) return flash('Falha ao enviar a imagem.');
    onChange(supabase().storage.from('site').getPublicUrl(path).data.publicUrl);
  };

  return (
    <div>
      <p className="text-sm font-medium">
        {label} <span className="text-xs font-normal text-ink-mute">({hint})</span>
      </p>
      <label
        className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink/20 bg-white p-3 transition hover:border-brand"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick(e.dataTransfer.files?.[0]);
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-14 w-20 rounded-lg object-cover" />
        ) : (
          <span className="flex h-14 w-20 items-center justify-center rounded-lg bg-sand-100 text-ink-mute">
            <ImageIcon className="h-5 w-5" />
          </span>
        )}
        <span className="flex-1 text-sm text-ink-soft">
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Enviando…
            </span>
          ) : value ? (
            'Trocar imagem'
          ) : (
            'Escolher imagem ou arrastar aqui'
          )}
        </span>
        <Upload className="h-4 w-4 text-ink-mute" />
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
      </label>
      {warn && <p className="mt-1.5 text-xs text-amber-700">{warn}</p>}
      {value && (
        <button type="button" onClick={() => onChange('')} className="mt-1.5 text-xs text-ink-mute underline hover:text-ink">
          Remover
        </button>
      )}
    </div>
  );
}

function ChangePassword({ flash, onDone }: { flash: (m: string) => void; onDone: () => void }) {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.length < 8) return flash('A senha deve ter pelo menos 8 caracteres.');
    if (pw !== pw2) return flash('As senhas não conferem.');
    setBusy(true);
    const { error } = await supabase().auth.updateUser({ password: pw });
    setBusy(false);
    if (error) return flash('Não foi possível trocar a senha.');
    flash('Senha alterada com sucesso.');
    onDone();
  };
  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-2xl border border-ink/[0.07] bg-white p-4">
      <input type="password" autoComplete="new-password" placeholder="Nova senha (mín. 8 caracteres)" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} />
      <input type="password" autoComplete="new-password" placeholder="Repita a nova senha" className={inputCls} value={pw2} onChange={(e) => setPw2(e.target.value)} />
      <button type="submit" disabled={busy} className="btn-dark !min-h-[44px] w-full !text-sm">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Salvar nova senha
      </button>
    </form>
  );
}
