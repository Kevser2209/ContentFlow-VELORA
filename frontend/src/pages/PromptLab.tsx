import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { allPrompts, composePrompt, promptCategories, promptsData, rawPromptText } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { STORAGE_KEYS, useStoredState } from '../lib/storage';
import { EMPTY_PROMPTLAB, PROMPTLAB_LIMITS, validatePromptLab } from '../lib/promptStorage';
import type { PromptLabState, UserVersion } from '../lib/promptStorage';
import { diffLines, formatDate, uid } from '../lib/utils';
import { CopyButton, DashList, KeyValueList, Notice, PageHero, Section, SectionHeading, StatusBadge } from '../components/ui';
import type { PromptItem } from '../types';

const BASE = 'base';

export default function PromptLab() {
  useDocumentTitle('Prompt Laboratuvarı');
  const { hash } = useLocation();
  const [lab, setLab] = useStoredState<PromptLabState>(STORAGE_KEYS.promptlab, EMPTY_PROMPTLAB, validatePromptLab);

  const [category, setCategory] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(() => {
    const id = decodeURIComponent(hash.replace('#', ''));
    return allPrompts.some((p) => p.id === id) ? id : allPrompts[0].id;
  });
  const [expanded, setExpanded] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [draftLabel, setDraftLabel] = useState('');
  const [draftText, setDraftText] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [formError, setFormError] = useState('');
  const [aId, setAId] = useState(BASE);
  const [bId, setBId] = useState('');
  const detailRef = useRef<HTMLDivElement>(null);

  // Derin bağlantı (#P-007 gibi) değiştiğinde seçimi güncelle
  useEffect(() => {
    const id = decodeURIComponent(hash.replace('#', ''));
    if (id && allPrompts.some((p) => p.id === id)) {
      setSelectedId(id);
      setCategory('Tümü');
      setQuery('');
    }
  }, [hash]);

  const selected: PromptItem = allPrompts.find((p) => p.id === selectedId) ?? allPrompts[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return allPrompts.filter((p) => {
      if (category !== 'Tümü' && p.category !== category) return false;
      if (!q) return true;
      return `${p.id} ${p.title} ${p.purpose}`.toLocaleLowerCase('tr').includes(q);
    });
  }, [category, query]);

  const versions = useMemo(() => lab.versions.filter((v) => v.promptId === selected.id), [lab.versions, selected.id]);

  const baseText = rawPromptText(selected);

  const textOf = (id: string): string => (id === BASE ? baseText : versions.find((v) => v.id === id)?.text ?? '');
  const labelOf = (id: string): string => (id === BASE ? 'Orijinal (belge)' : versions.find((v) => v.id === id)?.label ?? '—');

  const effectiveA = aId === BASE || versions.some((v) => v.id === aId) ? aId : BASE;
  const effectiveB = bId && (bId === BASE || versions.some((v) => v.id === bId)) ? bId : versions[versions.length - 1]?.id ?? '';

  const diff = useMemo(() => {
    if (!effectiveB) return null;
    return diffLines(textOf(effectiveA), textOf(effectiveB));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveA, effectiveB, versions, baseText]);

  const added = diff?.filter((d) => d.type === 'add').length ?? 0;
  const removed = diff?.filter((d) => d.type === 'del').length ?? 0;

  const choose = (id: string) => {
    setSelectedId(id);
    setFormOpen(false);
    setAId(BASE);
    setBId('');
    if (window.innerWidth < 1024) detailRef.current?.scrollIntoView({ block: 'start' });
  };

  const openForm = () => {
    setDraftLabel(`Sürüm ${versions.length + 1}`);
    setDraftText(baseText);
    setDraftNote('');
    setFormError('');
    setFormOpen(true);
  };

  const saveVersion = (ev: FormEvent) => {
    ev.preventDefault();
    const text = draftText.trim();
    const label = draftLabel.trim() || `Sürüm ${versions.length + 1}`;
    if (!text) {
      setFormError('Prompt metni boş olamaz.');
      return;
    }
    if (text.length > PROMPTLAB_LIMITS.MAX_TEXT) {
      setFormError(`Metin en fazla ${PROMPTLAB_LIMITS.MAX_TEXT} karakter olabilir.`);
      return;
    }
    if (lab.versions.length >= PROMPTLAB_LIMITS.MAX_VERSIONS) {
      setFormError('Kayıtlı sürüm sınırına ulaşıldı. Bazı sürümleri silin.');
      return;
    }
    const v: UserVersion = {
      id: uid('v'),
      promptId: selected.id,
      label: label.slice(0, PROMPTLAB_LIMITS.MAX_LABEL),
      text,
      note: draftNote.trim().slice(0, PROMPTLAB_LIMITS.MAX_NOTE),
      createdAt: new Date().toISOString(),
    };
    setLab((prev) => ({ versions: [...prev.versions, v] }));
    setFormOpen(false);
    setBId(v.id);
    setAId(BASE);
  };

  const removeVersion = (id: string) => {
    if (!window.confirm('Bu sürüm silinsin mi?')) return;
    setLab((prev) => ({ versions: prev.versions.filter((v) => v.id !== id) }));
  };

  const composed = composePrompt(selected);
  const differs = composed !== rawPromptText(selected);

  return (
    <>
      <PageHero
        number="07"
        eyebrow="Prompt Laboratuvarı"
        title="İngilizce promptlar, kendi sürümlerinizle"
        intro="Projede yazılmış promptları inceleyin, kopyalayın ve kendi sürümlerinizi yazıp karşılaştırın."
      >
        <Notice title="Önemli">
          {promptsData.notice} Karşılaştırma sürümleri yalnızca sizin yazdığınız metinlerdir; bir çalıştırma sonucu veya performans kaydı değildir. Laboratuvar boş başlar.
        </Notice>
      </PageHero>

      <Section className="!pt-0" label="Prompt kütüphanesi">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12">
          {/* Liste */}
          <div className="col-span-12 lg:col-span-4">
            <div>
              <label htmlFor="ara" className="field-label">
                Ara
              </label>
              <input
                id="ara"
                type="search"
                className="field"
                placeholder="Kimlik, başlık veya amaç"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div role="group" aria-label="Kategori filtresi" className="mt-5 flex flex-wrap gap-2">
              {['Tümü', ...promptCategories].map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-5 text-[0.88rem] text-muted" role="status" aria-live="polite">
              {filtered.length} / {allPrompts.length} prompt
            </p>
            {filtered.length === 0 ? (
              <p className="mt-4 border border-charcoal/35 p-5">Eşleşen prompt yok.</p>
            ) : (
              <ul className="mt-3 max-h-[70vh] divide-y divide-charcoal/20 overflow-y-auto border-y border-charcoal/25">
                {filtered.map((p) => {
                  const active = p.id === selected.id;
                  const count = lab.versions.filter((v) => v.promptId === p.id).length;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => choose(p.id)}
                        aria-current={active ? 'true' : undefined}
                        className={`w-full px-3 py-3 text-left transition-colors ${active ? 'bg-olive text-ivory' : 'hover:bg-sand/60'}`}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-mono text-[0.82rem]">{p.id}</span>
                          {count > 0 ? <span className="text-[0.78rem]">{count} sürüm</span> : null}
                        </span>
                        <span className="mt-0.5 block font-display text-[1.1rem] leading-snug">{p.title}</span>
                        <span className="mt-1 block text-[0.78rem]">
                          {p.category} · {p.status}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Ayrıntı */}
          <div className="col-span-12 lg:col-span-8" ref={detailRef}>
            <article id={selected.id} className="scroll-mt-28" aria-label={`${selected.id} ayrıntısı`}>
              <p className="eyebrow">{selected.category}</p>
              <h2 className="display-md mt-2">
                <span className="mr-3 font-mono text-[1rem] text-muted">{selected.id}</span>
                {selected.title}
              </h2>
              <p className="mt-4 max-w-prose">{selected.purpose}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="tag tag-sand">{selected.status}</span>
                <span className="tag">{selected.framework}</span>
                {selected.aspect ? <span className="tag">Oran {selected.aspect}</span> : null}
              </div>

              <div className="mt-8">
                <KeyValueList
                  items={[
                    { label: 'Çalıştırma biçimi', value: selected.executionMode },
                    { label: 'Kaynak belge', value: selected.sourceFile },
                    { label: 'Dil', value: 'İngilizce (müşteriye dönük çıktı Türkçedir)' },
                  ]}
                />
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
                <h3 className="display-sm">Prompt metni</h3>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={() => composePrompt(selected)} label="Tam prompt’u kopyala" ariaLabel={`${selected.id} tam promptunu kopyala`} />
                  {differs ? (
                    <button type="button" className="btn btn-quiet" aria-pressed={expanded} onClick={() => setExpanded((x) => !x)}>
                      {expanded ? 'Blokları gizle' : 'Blokları aç'}
                    </button>
                  ) : null}
                </div>
              </div>
              {differs ? (
                <p className="mt-2 text-[0.88rem]">
                  Bu promptta [STYLE BLOCK] / [NEGATIVE BLOCK] yer tutucuları vardır. Kopyalanan metinde ortak bloklar belgedeki içerikleriyle açılır.
                </p>
              ) : null}
              <pre className="codeblock mt-4" tabIndex={0} aria-label={`${selected.id} prompt metni`}>
                {expanded ? composed : rawPromptText(selected)}
              </pre>

              {selected.notes && selected.notes.length > 0 ? (
                <div className="mt-6">
                  <h4 className="eyebrow !text-charcoal">Notlar</h4>
                  <DashList className="mt-3 text-[0.95rem]" items={selected.notes} />
                </div>
              ) : null}
            </article>

            {/* Sürümler */}
            <section className="mt-16" aria-labelledby="surumler">
              <div className="rule pt-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 id="surumler" className="display-md">
                    Sürümleriniz
                  </h3>
                  <button type="button" className="btn btn-primary" onClick={openForm} disabled={formOpen}>
                    Yeni sürüm yaz
                  </button>
                </div>
                <p className="mt-3 max-w-prose text-[0.92rem]">
                  Orijinal metinden başlayarak kendi sürümünüzü yazın. Sürümler bu tarayıcıda saklanır; hiçbir yapay zekâ aracında çalıştırılmaz.
                </p>

                {formOpen ? (
                  <form onSubmit={saveVersion} className="mt-6 space-y-5 border border-charcoal/35 p-5" aria-label="Yeni prompt sürümü">
                    <div>
                      <label htmlFor="v-label" className="field-label">
                        Sürüm adı
                      </label>
                      <input id="v-label" className="field" value={draftLabel} maxLength={PROMPTLAB_LIMITS.MAX_LABEL} onChange={(e) => setDraftLabel(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="v-text" className="field-label">
                        Prompt metni (İngilizce)
                      </label>
                      <textarea
                        id="v-text"
                        className="field font-mono text-[0.85rem]"
                        rows={14}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        spellCheck={false}
                      />
                    </div>
                    <div>
                      <label htmlFor="v-note" className="field-label">
                        Not (isteğe bağlı)
                      </label>
                      <input id="v-note" className="field" value={draftNote} maxLength={PROMPTLAB_LIMITS.MAX_NOTE} onChange={(e) => setDraftNote(e.target.value)} placeholder="Ne değiştirdiniz ve neden?" />
                    </div>
                    {formError ? (
                      <p role="alert" className="border-l-2 border-charcoal pl-3 font-semibold">
                        {formError}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap gap-3">
                      <button type="submit" className="btn btn-primary">
                        Sürümü kaydet
                      </button>
                      <button type="button" className="btn btn-quiet" onClick={() => setFormOpen(false)}>
                        Vazgeç
                      </button>
                    </div>
                  </form>
                ) : null}

                {versions.length === 0 && !formOpen ? (
                  <p className="mt-6 border border-charcoal/35 p-6">
                    Bu prompt için henüz sürüm yok. Karşılaştırma yapmak için en az bir sürüm yazın. Çalıştırma geçmişi uydurulmaz.
                  </p>
                ) : null}

                {versions.length > 0 ? (
                  <ul className="mt-6 divide-y divide-charcoal/20 border-y border-charcoal/25">
                    {versions.map((v) => (
                      <li key={v.id} className="grid grid-cols-12 items-start gap-x-4 gap-y-2 py-4">
                        <div className="col-span-12 md:col-span-7">
                          <p className="font-display text-[1.25rem] text-olive">{v.label}</p>
                          <p className="text-[0.82rem] text-muted">{formatDate(v.createdAt)}</p>
                          {v.note ? <p className="mt-1 text-[0.92rem]">{v.note}</p> : null}
                        </div>
                        <div className="col-span-12 flex flex-wrap gap-2 md:col-span-5 md:justify-end">
                          <CopyButton text={v.text} label="Kopyala" ariaLabel={`${v.label} sürümünü kopyala`} />
                          <button type="button" className="btn btn-quiet" onClick={() => removeVersion(v.id)} aria-label={`${v.label} sürümünü sil`}>
                            Sil
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>

            {/* Karşılaştırma */}
            <section className="mt-16" aria-labelledby="karsilastirma">
              <div className="rule pt-8">
                <h3 id="karsilastirma" className="display-md">
                  Sürüm karşılaştırma
                </h3>
                {versions.length === 0 ? (
                  <p className="mt-4 max-w-prose">Karşılaştırma için bu prompta ait en az bir sürüm gerekir.</p>
                ) : (
                  <>
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cmp-a" className="field-label">
                          Sol (eski)
                        </label>
                        <select id="cmp-a" className="field" value={effectiveA} onChange={(e) => setAId(e.target.value)}>
                          <option value={BASE}>Orijinal (belge)</option>
                          {versions.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="cmp-b" className="field-label">
                          Sağ (yeni)
                        </label>
                        <select id="cmp-b" className="field" value={effectiveB} onChange={(e) => setBId(e.target.value)}>
                          <option value={BASE}>Orijinal (belge)</option>
                          {versions.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <p className="mt-4 text-[0.9rem]" role="status" aria-live="polite">
                      {labelOf(effectiveA)} → {labelOf(effectiveB)}: {added} satır eklendi, {removed} satır silindi.
                    </p>
                    <div className="codeblock mt-3 !whitespace-normal" role="region" aria-label="Satır bazlı fark" tabIndex={0}>
                      {diff?.map((d, i) => (
                        <div key={i} className={`${d.type === 'add' ? 'diff-add' : d.type === 'del' ? 'diff-del' : 'diff-same'} whitespace-pre-wrap break-words`}>
                          <span className="sr-only">{d.type === 'add' ? 'Eklendi: ' : d.type === 'del' ? 'Silindi: ' : ''}</span>
                          <span aria-hidden="true" className="mr-2 select-none">
                            {d.type === 'add' ? '+' : d.type === 'del' ? '−' : ' '}
                          </span>
                          {d.text === '' ? '\u00A0' : d.text}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>
        </div>
      </Section>

      <Section sand label="Ortak bloklar ve şablonlar">
        <SectionHeading
          number="—"
          eyebrow="Ortak bloklar"
          title="Bloklar ve şablonlar"
          intro="Promptlara eklenen ortak bloklar ve belgedeki şablonlar. Metinler proje belgelerinden alınmıştır."
        />
        <ul className="mt-12 space-y-10">
          {promptsData.blocks.map((b) => (
            <li key={b.id} className="rule pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="display-sm">{b.title}</h3>
                <CopyButton text={b.lines.join('\n')} label="Kopyala" ariaLabel={`${b.title} metnini kopyala`} />
              </div>
              <pre className="codeblock mt-4 !bg-ivory" tabIndex={0} aria-label={b.title}>
                {b.lines.join('\n')}
              </pre>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <StatusBadge status="pending" label="Eksik" />
          <p className="mt-3 max-w-prose">{promptsData.unwritten}</p>
        </div>
      </Section>
    </>
  );
}
