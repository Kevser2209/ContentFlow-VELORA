import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { content } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { Notice, PageHero, Section } from '../components/ui';

interface Entry {
  slug: string;
  number: string;
  title: string;
  platform: string;
  format: string;
  pillar: string;
  persona: string;
  status: string;
  hook: string;
}

export default function Workshop() {
  useDocumentTitle('İçerik Atölyesi');
  const [platform, setPlatform] = useState('Tümü');
  const [pillar, setPillar] = useState('Tümü');

  const entries: Entry[] = useMemo(
    () => [
      {
        slug: content.blog.slug,
        number: '04',
        title: content.blog.title,
        platform: content.blog.platform,
        format: 'SEO blog yazısı',
        pillar: content.blog.pillar,
        persona: content.blog.persona,
        status: content.blog.status,
        hook: content.blog.seo.metaDescription,
      },
      ...content.posts.map((p) => ({
        slug: p.slug,
        number: p.number,
        title: p.title,
        platform: p.platform,
        format: p.format,
        pillar: p.pillar,
        persona: p.persona,
        status: p.status,
        hook: p.hook,
      })),
    ],
    [],
  );

  const platforms = ['Tümü', ...Array.from(new Set(entries.map((e) => e.platform)))];
  const pillars = ['Tümü', ...Array.from(new Set(entries.map((e) => e.pillar)))];

  const shown = [...entries]
    .sort((a, b) => a.number.localeCompare(b.number))
    .filter((e) => (platform === 'Tümü' || e.platform === platform) && (pillar === 'Tümü' || e.pillar === pillar));

  return (
    <>
      <PageHero
        number="04"
        eyebrow="İçerik Atölyesi"
        title="Yazılı taslaklar, tek bir masada"
        intro="Bir SEO blog yazısı, üç Instagram gönderisi, bir Pinterest pini ve bir perde arkası gönderisi. Metinler yapay zekâ desteğiyle taslak olarak yazıldı; hiçbiri yayımlanmadı ve insan incelemesi bekliyor."
      >
        <Notice title="Durum">
          Üretilmiş görseller Kampanya Galerisi'nde yer alır. Pinterest pininin 2:3 uyarlaması ve Gün 7 tipografik slaytları henüz hazırlanmadı. Her içeriğin alt metinleri, görsel yönü ve İngilizce prompt kaydı ilgili sayfasında yer alır.
        </Notice>
      </PageHero>

      <Section className="!pt-0" label="İçerik listesi">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
        </div>

        <p className="mt-8 text-[0.9rem] text-muted" role="status" aria-live="polite">
          {shown.length} içerik gösteriliyor.
        </p>

        {shown.length === 0 ? (
          <p className="mt-8 border border-charcoal/35 p-8">Bu filtrelerle eşleşen içerik yok. Filtreleri değiştirin.</p>
        ) : (
          <ol className="mt-6 divide-y divide-charcoal/20 border-y border-charcoal/25">
            {shown.map((e) => (
              <li key={e.slug}>
                <Reveal>
                  <Link to={`/icerik-atolyesi/${e.slug}`} className="group grid grid-cols-12 gap-x-6 gap-y-3 py-9">
                    <span className="numeral col-span-3 md:col-span-1">{e.number}</span>
                    <div className="col-span-9 md:col-span-6">
                      <h2 className="display-md">{e.title}</h2>
                      <p className="mt-3 max-w-prose text-[0.98rem]">“{e.hook}”</p>
                    </div>
                    <dl className="col-span-12 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.88rem] md:col-span-4 md:col-start-8">
                      <div>
                        <dt className="eyebrow">Platform</dt>
                        <dd>{e.platform}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Format</dt>
                        <dd>{e.format}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Sütun</dt>
                        <dd>{e.pillar}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Persona</dt>
                        <dd>{e.persona}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="eyebrow">Statü</dt>
                        <dd>{e.status}</dd>
                      </div>
                    </dl>
                    <ArrowUpRight className="col-span-12 text-olive transition-transform group-hover:translate-x-0.5 md:col-span-1 md:col-start-12 md:row-start-1 md:justify-self-end" size={22} aria-hidden="true" />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </Section>
    </>
  );
}
