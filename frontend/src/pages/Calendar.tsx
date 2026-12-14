import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calendar, content } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { STORAGE_KEYS, useStoredState } from '../lib/storage';
import { makeCalendarValidator } from '../lib/calendarStorage';
import type { CalendarStatusMap } from '../lib/calendarStorage';
import { DashList, KeyValueList, Notice, PageHero, Section, SectionHeading } from '../components/ui';
import type { CalendarEntry } from '../types';

const EMPTY: CalendarStatusMap = {};
const validate = makeCalendarValidator(
  calendar.statusOptions.map((s) => s.id),
  calendar.entries.map((e) => e.day),
);

function contentLink(ref: string | null): { to: string; label: string } | null {
  if (!ref) return null;
  if (ref === 'blog') return { to: `/icerik-atolyesi/${content.blog.slug}`, label: 'Blog yazısını aç' };
  const post = content.posts.find((p) => p.id === ref);
  return post ? { to: `/icerik-atolyesi/${post.slug}`, label: `Gönderi ${post.number} içeriğini aç` } : null;
}

export default function Calendar() {
  useDocumentTitle('Yayın Takvimi');
  const [overrides, setOverrides, resetOverrides] = useStoredState<CalendarStatusMap>(STORAGE_KEYS.calendar, EMPTY, validate);
  const [pillar, setPillar] = useState('Tümü');
  const [platform, setPlatform] = useState('Tümü');
  const [selectedDay, setSelectedDay] = useState<number>(calendar.entries[0]?.day ?? 1);

  const pillars = useMemo(() => ['Tümü', ...Array.from(new Set(calendar.entries.map((e) => e.pillar)))], []);
  const platforms = useMemo(() => ['Tümü', ...Array.from(new Set(calendar.entries.map((e) => e.platform)))], []);

  const statusOf = (e: CalendarEntry): string => overrides[String(e.day)] ?? e.defaultStatus;
  const labelOf = (id: string): string => calendar.statusOptions.find((s) => s.id === id)?.label ?? id;

  const shown = calendar.entries.filter(
    (e) => (pillar === 'Tümü' || e.pillar === pillar) && (platform === 'Tümü' || e.platform === platform),
  );
  const selected = shown.find((e) => e.day === selectedDay) ?? shown[0] ?? null;
  const changed = Object.keys(overrides).length;

  const setStatus = (day: number, id: string) => {
    setOverrides((prev) => {
      const entry = calendar.entries.find((e) => e.day === day);
      const next = { ...prev };
      if (entry && entry.defaultStatus === id) delete next[String(day)];
      else next[String(day)] = id;
      return next;
    });
  };

  const link = selected ? contentLink(selected.contentRef) : null;

  return (
    <>
      <PageHero
        number="05"
        eyebrow="Yayın Takvimi"
        title="Yedi günlük sakin bir plan"
        intro="Konu, format, çağrı ve görsel notlarıyla yedi günlük içerik planı. Bu takvim bir planlama alıştırmasıdır."
      >
        <Notice title="Hiçbir içerik yayımlanmadı">{calendar.notice}</Notice>
      </PageHero>

      <Section className="!pt-0" label="Takvim">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6 md:flex-row md:gap-10">
            <div role="group" aria-label="İçerik sütunu filtresi">
              <p className="eyebrow mb-2">İçerik sütunu</p>
              <div className="flex flex-wrap gap-2">
                {pillars.map((p) => (
                  <button key={p} type="button" className="chip" aria-pressed={pillar === p} onClick={() => setPillar(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div role="group" aria-label="Platform filtresi">
              <p className="eyebrow mb-2">Platform</p>
              <div className="flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <button key={p} type="button" className="chip" aria-pressed={platform === p} onClick={() => setPlatform(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="btn btn-quiet"
              disabled={changed === 0}
              onClick={() => {
                if (window.confirm('Yerel durum işaretleri varsayılan değerlere döndürülsün mü?')) resetOverrides();
              }}
            >
              Durumları sıfırla{changed > 0 ? ` (${changed})` : ''}
            </button>
          </div>
        </div>

        <p className="mt-8 text-[0.9rem] text-muted" role="status" aria-live="polite">
          {shown.length} / {calendar.entries.length} gün gösteriliyor.
        </p>

        <div className="mt-6 grid grid-cols-12 gap-x-10 gap-y-12">
          {/* Liste */}
          <div className="col-span-12 lg:col-span-6">
            {shown.length === 0 ? (
              <p className="border border-charcoal/35 p-8">Bu filtrelerle eşleşen gün yok. Filtreleri değiştirin.</p>
            ) : (
              <ol className="divide-y divide-charcoal/20 border-y border-charcoal/25">
                {shown.map((e) => {
                  const active = selected?.day === e.day;
                  return (
                    <li key={e.day}>
                      <button
                        type="button"
                        onClick={() => setSelectedDay(e.day)}
                        aria-current={active ? 'true' : undefined}
                        className={`grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-1 px-3 py-5 text-left transition-colors ${
                          active ? 'bg-olive text-ivory' : 'hover:bg-sand/60'
                        }`}
                      >
                        <span className={`font-display text-[2.2rem] font-light leading-none ${active ? 'text-ivory' : 'text-olive'} col-span-2`}>
                          {String(e.day).padStart(2, '0')}
                        </span>
                        <span className="col-span-10">
                          <span className="block font-display text-[1.3rem] leading-tight">{e.topic}</span>
                          <span className="mt-1 block text-[0.85rem]">
                            {e.platform} · {e.format}
                          </span>
                          <span className="mt-2 inline-flex">
                            <span className={`tag ${active ? '!border-ivory !text-ivory' : ''}`}>{labelOf(statusOf(e))}</span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Ayrıntı */}
          <div className="col-span-12 lg:col-span-6">
            {selected ? (
              <article aria-label={`Gün ${selected.day} ayrıntısı`} className="lg:sticky lg:top-28" aria-live="polite">
                <p className="eyebrow">Gün {selected.day} · {selected.pillar}</p>
                <h2 className="display-md mt-2">{selected.topic}</h2>

                <div className="mt-6">
                  <label htmlFor="durum" className="field-label">
                    Yerel durum işareti
                  </label>
                  <select
                    id="durum"
                    className="field max-w-sm"
                    value={statusOf(selected)}
                    onChange={(ev) => setStatus(selected.day, ev.target.value)}
                  >
                    {calendar.statusOptions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-[0.88rem]">
                    {calendar.statusOptions.find((s) => s.id === statusOf(selected))?.hint} Bu işaret yalnızca bu tarayıcıda saklanır.
                  </p>
                </div>

                <div className="mt-8">
                  <KeyValueList
                    items={[
                      { label: 'Hedef persona', value: selected.persona },
                      { label: 'Platform', value: selected.platform },
                      { label: 'Format', value: selected.format },
                      { label: 'Amaç', value: selected.objective },
                      { label: 'CTA', value: selected.cta },
                      { label: 'Önerilen görsel', value: selected.visual },
                      { label: 'Önerilen KPI türü', value: selected.kpi },
                      { label: 'Belgedeki yayın durumu', value: selected.documentStatus },
                    ]}
                  />
                </div>

                <div className="mt-6 text-[0.95rem]">
                  {link ? (
                    <Link to={link.to} className="btn btn-primary">
                      {link.label}
                    </Link>
                  ) : (
                    <p>{selected.contentNote ?? 'Bu gün için içerik bağlantısı yok.'}</p>
                  )}
                  {selected.day === 5 ? (
                    <p className="mt-3">
                      <Link to="/prompt-laboratuvari#P-010" className="link-ed">
                        Video promptu (P-010)
                      </Link>
                      {' · '}
                      <Link to="/prompt-laboratuvari#P-011" className="link-ed">
                        Seslendirme promptu (P-011)
                      </Link>
                    </p>
                  ) : null}
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </Section>

      <Section sand label="Dağılım">
        <SectionHeading number="—" eyebrow="Dağılım" title="Sütun ve platform dengesi" intro={calendar.distributionNote} />
        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="table-ed min-w-[30rem]">
                <caption className="sr-only">İçerik sütunlarının takvimdeki dağılımı</caption>
                <thead>
                  <tr>
                    <th scope="col">Sütun</th>
                    <th scope="col">Gün</th>
                    <th scope="col">Kalem</th>
                    <th scope="col">Gerçekleşen pay</th>
                    <th scope="col">Önerilen hedef</th>
                  </tr>
                </thead>
                <tbody>
                  {calendar.distribution.map((d) => (
                    <tr key={d.pillar}>
                      <td>{d.pillar}</td>
                      <td>{d.days}</td>
                      <td>{d.count}</td>
                      <td>{d.actual}</td>
                      <td>{d.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <table className="table-ed">
              <caption className="sr-only">Platform dağılımı</caption>
              <thead>
                <tr>
                  <th scope="col">Platform</th>
                  <th scope="col">Kalem</th>
                </tr>
              </thead>
              <tbody>
                {calendar.platforms.map((p) => (
                  <tr key={p.platform}>
                    <td>{p.platform}</td>
                    <td>{p.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-x-10 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Yayın öncesi kontrol</h3>
            <p className="mt-3 text-[0.92rem]">Her içerik yayına alınmadan önce:</p>
            <DashList className="mt-3" items={calendar.preChecks} />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">KPI notu</h3>
            <p className="mt-3">{calendar.kpiNote}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
