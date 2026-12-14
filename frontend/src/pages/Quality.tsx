import { useMemo, useState } from 'react';
import { quality } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { STORAGE_KEYS, isRecord, useStoredState } from '../lib/storage';
import { EMPTY_SCORES, NOTE_LIMIT, computeFlags, computeIndex, emptyAssessment, makeScoresValidator } from '../lib/scoring';
import type { Assessment, ScoresState } from '../lib/scoring';
import { downloadFile } from '../lib/utils';
import { LocalDataPanel } from '../components/LocalDataPanel';
import { DashList, Notice, PageHero, Section, SectionHeading } from '../components/ui';

/* ---------- Kontrol listesi kaydı ---------- */
interface ChecklistState {
  checked: Record<string, boolean>;
}
const EMPTY_CHECKLIST: ChecklistState = { checked: {} };
const checklistIds = new Set(quality.checklist.flatMap((s) => s.items.filter((i) => !i.docChecked).map((i) => i.id)));

function validateChecklist(value: unknown): ChecklistState | null {
  if (!isRecord(value) || !isRecord(value.checked)) return null;
  const checked: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(value.checked)) {
    if (checklistIds.has(k) && v === true) checked[k] = true;
  }
  return { checked };
}

const validateScores = makeScoresValidator(quality);

const ANCHORS = [
  { id: 'indeks', label: 'Marka Uyum İndeksi' },
  { id: 'liste', label: 'Kontrol listesi' },
  { id: 'kayitlar', label: 'Çıktı kayıtları' },
  { id: 'kirmizi', label: 'Kırmızı çizgiler' },
  { id: 'yerel-veri', label: 'Yerel veriler' },
];

export default function Quality() {
  useDocumentTitle('Kalite ve Etik');
  const rubric = quality.rubric;

  const [scores, setScores, resetScores] = useStoredState<ScoresState>(STORAGE_KEYS.scores, EMPTY_SCORES, validateScores);
  const [checklist, setChecklist, resetChecklist] = useStoredState<ChecklistState>(STORAGE_KEYS.checklist, EMPTY_CHECKLIST, validateChecklist);
  const [targetId, setTargetId] = useState(rubric.targets[0].id);

  const target = rubric.targets.find((t) => t.id === targetId) ?? rubric.targets[0];
  const assessment: Assessment = scores.targets[target.id] ?? emptyAssessment();
  const result = useMemo(() => computeIndex(rubric.criteria, assessment.scores), [rubric.criteria, assessment.scores]);
  const flags = useMemo(() => computeFlags(quality, assessment), [assessment]);

  const update = (fn: (a: Assessment) => Assessment) => {
    setScores((prev) => {
      const current = prev.targets[target.id] ?? emptyAssessment();
      const next = fn(current);
      return { targets: { ...prev.targets, [target.id]: { ...next, updatedAt: new Date().toISOString() } } };
    });
  };

  const setScore = (criterionId: string, value: number) =>
    update((a) => ({ ...a, scores: { ...a.scores, [criterionId]: value } }));

  const clearScore = (criterionId: string) =>
    update((a) => {
      const s = { ...a.scores };
      delete s[criterionId];
      return { ...a, scores: s };
    });

  const setNote = (criterionId: string, value: string) =>
    update((a) => ({ ...a, notes: { ...a.notes, [criterionId]: value.slice(0, NOTE_LIMIT) } }));

  const toggleRed = (id: string, on: boolean) =>
    update((a) => {
      const r = { ...a.redLines };
      if (on) r[id] = true;
      else delete r[id];
      return { ...a, redLines: r };
    });

  const resetTarget = () => {
    if (!window.confirm(`“${target.label}” değerlendirmesi sıfırlansın mı?`)) return;
    setScores((prev) => {
      const next = { ...prev.targets };
      delete next[target.id];
      return { targets: next };
    });
  };

  const resetAllScores = () => {
    if (!window.confirm('Tüm hedeflerin puanları ve notları silinsin mi?')) return;
    resetScores();
  };

  const exportJson = () => {
    const assessments = rubric.targets
      .filter((t) => scores.targets[t.id])
      .map((t) => {
        const a = scores.targets[t.id];
        const r = computeIndex(rubric.criteria, a.scores);
        const f = computeFlags(quality, a);
        return {
          targetId: t.id,
          targetLabel: t.label,
          updatedAt: a.updatedAt,
          complete: r.complete,
          total: r.total,
          scale: '0–100 (yalnızca tüm kriterler puanlandığında hesaplanır)',
          flagged: f.flagged,
          flagReasons: f.reasons,
          criteria: r.contributions.map((c) => ({
            id: c.id,
            name: c.name,
            weight: c.weight,
            score: c.score,
            points: c.points,
            note: a.notes[c.id] ?? '',
          })),
          redLines: quality.redLines.map((rl) => ({ id: rl.id, text: rl.text, marked: Boolean(a.redLines[rl.id]) })),
        };
      });
    const payload = {
      app: 'velora-creative-studio',
      exportType: 'brand-alignment-index',
      exportedAt: new Date().toISOString(),
      disclosure: rubric.disclosure,
      methodology: {
        formula: 'Toplam = Σ (puan / 4 × ağırlık)',
        scaleLabels: rubric.scaleLabels,
        weights: rubric.criteria.map((c) => ({ id: c.id, name: c.name, weight: c.weight })),
        flagRule: rubric.flagRule,
      },
      assessments,
    };
    downloadFile(`velora-marka-uyum-indeksi-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
  };

  // Kontrol listesi sayıları
  const humanItems = quality.checklist.flatMap((s) => s.items.filter((i) => !i.docChecked));
  const humanDone = humanItems.filter((i) => checklist.checked[i.id]).length;
  const hasAnyScore = Object.keys(scores.targets).length > 0;

  return (
    <>
      <PageHero
        number="08"
        eyebrow="Kalite ve Etik"
        title="Sorumlu yapay zekâ, açıkça"
        intro="Kontrol listesi, kırmızı çizgiler ve insan tarafından puanlanan bir marka uyum rubriği. Hiçbir çıktı insan incelemesinden geçmedi; asistan gözlemleri bu sayfada puan sayılmaz."
      >
        <nav aria-label="Bu sayfadaki bölümler" className="flex flex-wrap gap-2">
          {ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="chip">
              {a.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* İndeks */}
      <Section id="indeks" label="Marka Uyum İndeksi" className="!pt-4">
        <SectionHeading number="01" eyebrow="Marka Uyum İndeksi" title="İnsan puanlar, sistem toplar" />

        <div className="mt-10 max-w-[52rem]">
          <Notice title="Yöntem bildirimi">{rubric.disclosure}</Notice>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Yöntem</h3>
            <ol className="mt-5 space-y-3">
              <li>
                <span className="eyebrow !text-charcoal">Formül </span>
                Toplam = Σ (puan ÷ 4 × ağırlık)
              </li>
              <li>
                <span className="eyebrow !text-charcoal">Ağırlıklar </span>
                Dokuz kriter; ağırlıkların toplamı {result.weightSum}.
              </li>
              <li>
                <span className="eyebrow !text-charcoal">Kural </span>
                Tüm kriterler puanlanmadan toplam gösterilmez.
              </li>
              <li>
                <span className="eyebrow !text-charcoal">Bayrak </span>
                {rubric.flagRule}
              </li>
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-md">Puan ölçeği</h3>
            <table className="table-ed mt-5">
              <caption className="sr-only">0–4 puan ölçeği</caption>
              <thead>
                <tr>
                  <th scope="col">Puan</th>
                  <th scope="col">Anlamı</th>
                  <th scope="col">Açıklama</th>
                </tr>
              </thead>
              <tbody>
                {rubric.scaleLabels.map((s) => (
                  <tr key={s.score}>
                    <td className="font-mono">{s.score}</td>
                    <td className="font-semibold">{s.label}</td>
                    <td>{s.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hedef seçimi */}
        <div className="mt-16 rule pt-8">
          <p className="eyebrow">Değerlendirilecek çıktı</p>
          <div role="group" aria-label="Değerlendirme hedefi" className="mt-3 flex flex-wrap gap-2">
            {rubric.targets.map((t) => {
              const a = scores.targets[t.id];
              const started = a ? Object.keys(a.scores).length : 0;
              return (
                <button key={t.id} type="button" className="chip" aria-pressed={t.id === target.id} onClick={() => setTargetId(t.id)}>
                  {t.label}
                  {started > 0 ? <span className="ml-2 text-[0.75rem]">({started}/{rubric.criteria.length})</span> : null}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[0.92rem]">{target.note}. Medya yalnızca tamamı incelendikten sonra puanlanmalıdır.</p>
        </div>

        {/* Sonuç */}
        <div className="mt-10 grid grid-cols-12 gap-x-10 gap-y-8 border-y border-charcoal/30 py-8" aria-live="polite">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow">Marka Uyum İndeksi</p>
            {result.total !== null ? (
              <p className="mt-2 font-display text-[4.5rem] font-light leading-none text-olive">
                {result.total.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                <span className="ml-2 text-[1.5rem] text-muted">/ 100</span>
              </p>
            ) : (
              <p className="mt-2 font-display text-[2rem] font-light leading-tight text-charcoal">Toplam henüz hesaplanmadı</p>
            )}
          </div>
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow">İlerleme</p>
            <p className="mt-2 text-[1.1rem]">
              {result.scoredCount} / {result.totalCount} kriter puanlandı
            </p>
            {!result.complete ? (
              <p className="mt-1 text-[0.9rem]">Toplam için kalan {result.totalCount - result.scoredCount} kriteri puanlayın.</p>
            ) : null}
            <div className="mt-3 h-1 w-full bg-charcoal/15" aria-hidden="true">
              <div className="h-1 bg-olive" style={{ width: `${(result.scoredCount / result.totalCount) * 100}%` }} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow">Etik ve doğruluk bayrağı</p>
            {flags.flagged ? (
              <div role="alert" className="mt-2 bg-charcoal p-4 text-ivory">
                <p className="font-semibold uppercase tracking-[0.12em]">İnceleme gerektiriyor</p>
                <ul className="mt-2 space-y-1 text-[0.92rem]">
                  {flags.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[0.85rem]">Toplam puandan bağımsız olarak işaretlenir.</p>
              </div>
            ) : (
              <p className="mt-2 text-[0.95rem]">Bayrak yok. Bu, bir onay anlamına gelmez; insan incelemesi gereklidir.</p>
            )}
          </div>
        </div>

        {/* Kriterler */}
        <ol className="mt-14 divide-y divide-charcoal/25 border-y border-charcoal/25">
          {rubric.criteria.map((c, i) => {
            const score = assessment.scores[c.id];
            const qId = `crit-${c.id}`;
            return (
              <li key={c.id} className="grid grid-cols-12 gap-x-8 gap-y-5 py-9">
                <div className="col-span-12 lg:col-span-5">
                  <p className="numeral">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="display-md mt-2">{c.name}</h3>
                  <p className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="tag tag-solid">Ağırlık {c.weight}</span>
                    {c.critical ? <span className="tag tag-warn">Kritik kriter</span> : null}
                  </p>
                  <p className="mt-4">{c.explanation}</p>
                  <details className="mt-4 border border-charcoal/30 p-3">
                    <summary className="cursor-pointer font-semibold">Neye bakılır?</summary>
                    <DashList className="mt-3 text-[0.93rem]" items={c.lookFor} />
                    <p className="mt-3 text-[0.82rem] text-muted">Kaynak belge: {c.source}</p>
                  </details>
                </div>
                <div className="col-span-12 lg:col-span-7">
                  <fieldset>
                    <legend className="field-label">{c.name} için puan (0–4)</legend>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {rubric.scaleLabels.map((s) => (
                        <label key={s.score} className="cursor-pointer">
                          <input
                            type="radio"
                            name={qId}
                            value={s.score}
                            checked={score === s.score}
                            onChange={() => setScore(c.id, s.score)}
                            className="peer sr-only"
                          />
                          <span className="chip flex-col !items-start !py-2 peer-checked:border-olive peer-checked:bg-olive peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive">
                            <span className="font-mono text-[1rem]">{s.score}</span>
                            <span className="text-[0.75rem]">{s.label}</span>
                          </span>
                        </label>
                      ))}
                      <button type="button" className="btn btn-quiet self-start" disabled={score === undefined} onClick={() => clearScore(c.id)}>
                        Temizle
                      </button>
                    </div>
                  </fieldset>
                  <p className="mt-3 text-[0.9rem]">
                    Katkı:{' '}
                    {score === undefined ? (
                      <span className="text-muted">puanlanmadı</span>
                    ) : (
                      <span className="font-mono">
                        {((score / 4) * c.weight).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} / {c.weight}
                      </span>
                    )}
                    {c.critical && score !== undefined && score <= 1 ? <span className="ml-3 tag tag-warn">Bayraklı</span> : null}
                  </p>
                  <div className="mt-4">
                    <label htmlFor={`${qId}-note`} className="field-label">
                      Not (isteğe bağlı)
                    </label>
                    <textarea
                      id={`${qId}-note`}
                      className="field"
                      rows={3}
                      maxLength={NOTE_LIMIT}
                      value={assessment.notes[c.id] ?? ''}
                      onChange={(e) => setNote(c.id, e.target.value)}
                      placeholder="Gerekçenizi veya gözleminizi yazın."
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Kırmızı çizgi anahtarları */}
        <div className="mt-14">
          <h3 className="display-md">Kırmızı çizgiler (elle işaretleme)</h3>
          <p className="mt-2 max-w-prose text-[0.95rem]">Bir ihlal gözlemlediyseniz işaretleyin; toplam puan ne olursa olsun değerlendirme bayraklanır.</p>
          <fieldset className="mt-5">
            <legend className="sr-only">Kırmızı çizgi ihlalleri — {target.label}</legend>
            <ul className="divide-y divide-charcoal/20 border-y border-charcoal/25">
              {quality.redLines.map((r) => (
                <li key={r.id}>
                  <label className="flex min-h-[3rem] cursor-pointer items-center gap-4 py-2">
                    <input
                      type="checkbox"
                      className="h-5 w-5 shrink-0 accent-[#454D3D]"
                      checked={Boolean(assessment.redLines[r.id])}
                      onChange={(e) => toggleRed(r.id, e.target.checked)}
                    />
                    <span>{r.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>

        {/* Sonuç tablosu */}
        <div className="mt-14">
          <h3 className="display-md">Katkı tablosu — {target.label}</h3>
          <div className="mt-5 overflow-x-auto">
            <table className="table-ed min-w-[30rem]">
              <caption className="sr-only">Kriter bazlı puan ve katkılar</caption>
              <thead>
                <tr>
                  <th scope="col">Kriter</th>
                  <th scope="col">Ağırlık</th>
                  <th scope="col">Puan</th>
                  <th scope="col">Katkı</th>
                </tr>
              </thead>
              <tbody>
                {result.contributions.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td className="font-mono">{c.weight}</td>
                    <td className="font-mono">{c.score === null ? '—' : `${c.score} / 4`}</td>
                    <td className="font-mono">{c.points === null ? '—' : c.points.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" className="!border-t !border-charcoal">
                    Toplam
                  </th>
                  <td className="border-t border-charcoal font-mono">{result.weightSum}</td>
                  <td className="border-t border-charcoal" />
                  <td className="border-t border-charcoal font-mono font-semibold">
                    {result.total === null ? 'Hesaplanmadı' : result.total.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary" onClick={exportJson} disabled={!hasAnyScore}>
              JSON olarak dışa aktar
            </button>
            <button type="button" className="btn btn-quiet" onClick={resetTarget} disabled={!scores.targets[target.id]}>
              Bu hedefi sıfırla
            </button>
            <button type="button" className="btn btn-quiet" onClick={resetAllScores} disabled={!hasAnyScore}>
              Tüm puanları sıfırla
            </button>
          </div>
          <p className="mt-3 text-[0.88rem] text-muted">
            Puanlar yalnızca bu tarayıcıda saklanır. İndeks bir yayın onayı veya kalite eşiği değildir.
          </p>
        </div>
      </Section>

      {/* Kontrol listesi */}
      <Section sand id="liste" label="Sorumlu yapay zekâ kontrol listesi">
        <SectionHeading number="02" eyebrow="Kontrol listesi" title="Sorumlu yapay zekâ kontrol listesi" intro={quality.notice} />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <p className="text-[1.05rem]" role="status" aria-live="polite">
            İnsan incelemesiyle işaretlenen: <strong>{humanDone}</strong> / {humanItems.length}
          </p>
          <button
            type="button"
            className="btn btn-quiet"
            disabled={humanDone === 0}
            onClick={() => {
              if (window.confirm('Kontrol listesindeki yerel işaretler temizlensin mi?')) resetChecklist();
            }}
          >
            İşaretleri temizle
          </button>
        </div>
        <div className="mt-12 space-y-14">
          {quality.checklist.map((s) => (
            <fieldset key={s.id}>
              <legend className="display-md">{s.title}</legend>
              {s.note ? <p className="mt-2 text-[0.92rem]">{s.note}</p> : null}
              <ul className="mt-4 divide-y divide-charcoal/25 border-y border-charcoal/30">
                {s.items.map((it) => {
                  const checked = it.docChecked || Boolean(checklist.checked[it.id]);
                  return (
                    <li key={it.id}>
                      <label className={`flex min-h-[3rem] items-start gap-4 py-3 ${it.docChecked ? 'cursor-default' : 'cursor-pointer'}`}>
                        <input
                          type="checkbox"
                          className="mt-1 h-5 w-5 shrink-0 accent-[#454D3D]"
                          checked={checked}
                          disabled={it.docChecked}
                          onChange={(e) =>
                            setChecklist((prev) => {
                              const next = { ...prev.checked };
                              if (e.target.checked) next[it.id] = true;
                              else delete next[it.id];
                              return { checked: next };
                            })
                          }
                        />
                        <span>
                          {it.text}
                          {it.docChecked ? <span className="ml-2 tag tag-sand">Belgede işaretli</span> : null}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          ))}
        </div>
      </Section>

      {/* Çıktı kayıtları */}
      <Section id="kayitlar" label="Çıktı bazlı kayıtlar">
        <SectionHeading number="03" eyebrow="Çıktı kayıtları" title="Asistan öz değerlendirmesi, insan incelemesi bekliyor" />
        <div className="mt-12 overflow-x-auto">
          <table className="table-ed min-w-[40rem]">
            <caption className="sr-only">Çıktı bazlı kontrol kayıtları</caption>
            <thead>
              <tr>
                <th scope="col">Çıktı</th>
                <th scope="col">Öz değerlendirme (asistan, 13.12.2026)</th>
                <th scope="col">İnsan incelemesi</th>
                <th scope="col">Not</th>
              </tr>
            </thead>
            <tbody>
              {quality.outputReviews.map((r) => (
                <tr key={r.output}>
                  <td className="font-semibold">{r.output}</td>
                  <td>{r.self}</td>
                  <td>{r.human}</td>
                  <td>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="display-md mt-16">Medya çıktılarının durumu</h3>
        <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
          {quality.mediaReviews.map((m) => (
            <li key={m.output} className="grid grid-cols-12 gap-x-4 py-3">
              <span className="col-span-12 font-semibold sm:col-span-4">{m.output}</span>
              <span className="col-span-12 sm:col-span-8">{m.note}</span>
            </li>
          ))}
        </ul>

        <h3 className="display-md mt-16">Nihai onay</h3>
        <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
          {quality.finalApproval.map((f) => (
            <li key={f.item} className="flex items-center justify-between gap-4 py-3">
              <span>{f.item}</span>
              <span className="tag tag-warn">{f.status}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Kırmızı çizgiler */}
      <Section dark="olive" id="kirmizi" label="Kırmızı çizgiler">
        <SectionHeading number="04" eyebrow="Kırmızı çizgiler" title="İhlalde çıktı reddedilir" />
        <ol className="mt-12 max-w-[48rem] divide-y divide-ivory/25 border-y border-ivory/30">
          {quality.redLines.map((r, i) => (
            <li key={r.id} className="grid grid-cols-12 gap-x-4 py-4">
              <span className="numeral col-span-2 !text-[1.8rem]">{String(i + 1).padStart(2, '0')}</span>
              <span className="col-span-10 font-display text-[1.35rem]">{r.text}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Yerel veri */}
      <Section id="yerel-veri" label="Yerel veriler ve yedek">
        <SectionHeading number="05" eyebrow="Yerel veriler" title="Verileriniz bu tarayıcıda kalır" />
        <div className="mt-10 max-w-[48rem]">
          <LocalDataPanel />
        </div>
      </Section>
    </>
  );
}
