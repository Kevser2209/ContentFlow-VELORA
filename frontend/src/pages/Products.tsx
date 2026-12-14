import { Link } from 'react-router-dom';
import { media, products } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { KeyValueList, Notice, PageHero, Section, SectionHeading } from '../components/ui';

const IMG_BY_PRODUCT: Record<string, string> = {
  'dew-essence': 'img-dew',
  'soft-ritual': 'img-soft',
  'pure-balance': 'img-pure',
  'daily-veil': 'img-daily',
};

export default function Products() {
  useDocumentTitle('Ürün Koleksiyonu');

  return (
    <>
      <PageHero
        number="02"
        eyebrow="Ürün Koleksiyonu"
        title="Az ama özenli dört konsept"
        intro={products.approach}
      >
        <Notice title="Önemli bildirim">{products.disclaimer}</Notice>
      </PageHero>

      {/* Ritüel akışı */}
      <Section className="!pt-4" label="Ritüel akışı">
        <SectionHeading number="—" eyebrow="Ritüel akışı" title="Dört adımlık sade bir sıra" intro={products.ritualNote} />
        <ol className="mt-12 grid grid-cols-1 border-y border-charcoal/25 sm:grid-cols-2 lg:grid-cols-4">
          {products.ritualFlow.map((s) => (
            <li key={s.step} className="border-b border-charcoal/20 p-6 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <p className="numeral">{String(s.step).padStart(2, '0')}</p>
              <p className="display-sm mt-3">{s.product}</p>
              <p className="eyebrow mt-2">{s.role}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Katalog */}
      <div aria-label="Ürün kataloğu">
        {products.products.map((p, i) => (
          <Section key={p.id} sand={i % 2 === 1} id={p.id} label={p.name}>
            <Reveal>
              <article className="grid grid-cols-12 gap-x-8 gap-y-10">
                <div className={`col-span-12 lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2 lg:col-start-8' : ''}`}>
                  <p className="numeral">{p.number}</p>
                  <h2 className="display-xl mt-4 !text-[clamp(2.75rem,7vw,5.5rem)]">{p.name}</h2>
                  <p className="eyebrow mt-4 !text-charcoal">{p.category}</p>

                  {(() => {
                    const img = media.items.find((m) => m.id === IMG_BY_PRODUCT[p.id] && m.status === 'available' && m.src);
                    if (!img || !img.src) return null;
                    return (
                      <figure className="mt-10">
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={img.width ?? undefined}
                          height={img.height ?? undefined}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full max-w-[26rem] border border-charcoal/25"
                        />
                        <figcaption className="mt-2 text-[0.8rem]">
                          Yapay zekâ ile üretilmiş konsept görseli (kurgusal marka; ürün satışta değildir). Tam görüntü gösterilir, kırpılmaz.
                        </figcaption>
                      </figure>
                    );
                  })()}
                  <div className="mt-10" aria-hidden="true">
                    <div className="flex h-24 items-end border border-charcoal/30" style={{ backgroundColor: '#F5F0E8' }}>
                      <div className="h-3 w-full" style={{ backgroundColor: p.accentHex }} />
                    </div>
                  </div>
                  <p className="mt-3 text-[0.88rem]">
                    <span className="eyebrow !text-charcoal">Vurgu rengi</span> {p.accentName} · {p.accentHex}
                  </p>
                  <p className="mt-1 text-[0.82rem]">
                    Şerit, belgedeki ilk karardaki vurgu rengini gösterir; üretilen görselin kapak rengi bundan farklı olabilir (tasarım revizyonu, onay bekliyor).
                  </p>
                </div>

                <div className={`col-span-12 lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
                  <p className="lede">{p.angle}</p>
                  <div className="mt-8">
                    <KeyValueList
                      items={[
                        { label: 'Ritüeldeki rol', value: p.role },
                        { label: 'Duyusal tema', value: p.sensory },
                        { label: 'Biçim', value: p.form },
                        { label: 'Gövde ve kapak', value: p.bodyAndCap },
                        { label: 'Örnek mesaj', value: `“${p.sampleMessage}”` },
                        { label: 'İçerik', value: p.ingredient },
                        { label: 'İddia', value: p.claim },
                      ]}
                    />
                  </div>
                  {p.extraNote ? (
                    <div className="mt-6">
                      <Notice tone="outline" title="Not">
                        {p.extraNote}
                      </Notice>
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </Section>
        ))}
      </div>

      {/* Ortak ve yasaklı */}
      <Section label="Ortak ilkeler ve yasak ifadeler">
        <div className="grid grid-cols-12 gap-x-8 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="display-md">Ortak ilkeler</h2>
            <div className="mt-6">
              <KeyValueList items={products.common} />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="display-md">Kullanılmayan ifadeler</h2>
            <table className="table-ed mt-6">
              <caption className="sr-only">Ürün iletişiminde kullanılmayan ifadeler ve nedenleri</caption>
              <thead>
                <tr>
                  <th scope="col">İfade</th>
                  <th scope="col">Neden</th>
                </tr>
              </thead>
              <tbody>
                {products.prohibitedPhrases.map((p) => (
                  <tr key={p.phrase}>
                    <td className="font-semibold">{p.phrase}</td>
                    <td>{p.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20 rule pt-10">
          <h2 className="display-md">Bekleyen işler</h2>
          <ul className="mt-6 grid grid-cols-1 gap-y-3 md:grid-cols-2 md:gap-x-10">
            {products.pendingTasks.map((t) => (
              <li key={t.text} className="flex gap-3">
                <span className="tag mt-1 shrink-0">{t.done ? 'Tamam' : 'Bekliyor'}</span>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.95rem]">
            Ambalaj ve görsel üretim promptları için{' '}
            <Link to="/prompt-laboratuvari" className="link-ed">
              Prompt Laboratuvarı
            </Link>
            ; üretilen görseller için{' '}
            <Link to="/kampanya-galerisi" className="link-ed">
              Kampanya Galerisi
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
