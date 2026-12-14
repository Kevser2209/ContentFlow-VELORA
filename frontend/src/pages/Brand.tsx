import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { brand } from '../data';
import { contrastRatio, contrastVerdict, copyText } from '../lib/utils';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { DashList, KeyValueList, Notice, PageHero, Section, SectionHeading } from '../components/ui';
import type { PaletteColor } from '../types';

const ANCHORS = [
  { id: 'hikaye', label: 'Hikâye' },
  { id: 'palet', label: 'Palet' },
  { id: 'tipografi', label: 'Tipografi' },
  { id: 'ses', label: 'Marka sesi' },
  { id: 'gorsel', label: 'Görsel yönergeler' },
];

function Swatch({ color, onCopied }: { color: PaletteColor; onCopied: (msg: string) => void }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const textColor = color.textOn === 'light' ? '#F5F0E8' : '#252823';

  const copy = async () => {
    const ok = await copyText(color.hex);
    onCopied(ok ? `${color.name} ${color.hex} panoya kopyalandı` : 'Kopyalama başarısız');
    if (ok) {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={copy}
        aria-label={`${color.name} rengi ${color.hex}. Kopyalamak için etkinleştirin`}
        className="flex min-h-[15rem] flex-col justify-between border border-charcoal/30 p-5 text-left transition-transform hover:-translate-y-0.5"
        style={{ backgroundColor: color.hex, color: textColor }}
      >
        <span className="font-display text-[2rem] font-light leading-none">{color.name}</span>
        <span className="flex items-center gap-2 font-mono text-[0.9rem]">
          {copied ? <Check size={15} aria-hidden="true" /> : null}
          {copied ? 'Kopyalandı' : color.hex}
        </span>
      </button>
      <div className="mt-4 space-y-1 text-[0.92rem]">
        <p className="font-semibold">{color.role}</p>
        <p className="text-muted">{color.character}</p>
        <p>
          <span className="eyebrow !text-charcoal">Oran</span> {color.ratio}
        </p>
        <p className="leading-[1.65]">{color.usage}</p>
      </div>
    </div>
  );
}

export default function Brand() {
  useDocumentTitle('Marka Kimliği');
  const [announce, setAnnounce] = useState('');

  const hexOf = (id: string) => brand.palette.find((p) => p.id === id)?.hex ?? '#000000';
  const nameOf = (id: string) => brand.palette.find((p) => p.id === id)?.name ?? id;

  return (
    <>
      <PageHero
        number="01"
        eyebrow="Marka Kimliği"
        title="Sadeliğin içindeki zarafet"
        intro={brand.essence + ' ' + brand.positioning + '.'}
      >
        <nav aria-label="Bu sayfadaki bölümler" className="flex flex-wrap gap-2">
          {ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="chip">
              {a.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* Hikâye */}
      <Section id="hikaye" label="Marka hikâyesi" className="!pt-4">
        <SectionHeading number="01" eyebrow="Hikâye" title="Kimlik, vizyon ve misyon" />
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <KeyValueList items={brand.identity} />
            <div className="mt-8">
              <Notice title="Statü">{brand.statusNote}</Notice>
            </div>
          </div>
          <div className="col-span-12 space-y-10 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow">Vizyon</p>
              <p className="lede mt-2">{brand.vision}</p>
            </Reveal>
            <Reveal>
              <p className="eyebrow">Misyon</p>
              <p className="lede mt-2">{brand.mission}</p>
            </Reveal>
            <Reveal>
              <p className="eyebrow">Marka vaadi</p>
              <p className="lede mt-2">{brand.promise}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Kişilik</h3>
            <ul className="mt-6 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {brand.personality.map((p) => (
                <li key={p.name} className="py-4">
                  <p className="font-display text-[1.35rem] text-olive">{p.name}</p>
                  <p className="mt-1">{p.meaning}</p>
                  <p className="mt-1 text-[0.9rem] text-muted">Kaçınılacak: {p.avoid}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="display-md">Değerler</h3>
            <ol className="mt-6 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {brand.values.map((v, i) => (
                <li key={v.name} className="grid grid-cols-12 gap-x-4 py-4">
                  <span className="numeral col-span-2 !text-[2rem]">{String(i + 1).padStart(2, '0')}</span>
                  <div className="col-span-10">
                    <p className="font-display text-[1.35rem] text-olive">{v.name}</p>
                    <p className="mt-1">{v.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Palet */}
      <Section sand id="palet" label="Renk paleti">
        <SectionHeading
          number="02"
          eyebrow="Renk paleti"
          title="Beş ton, sakin bir denge"
          intro="Bir renk bloğunu etkinleştirerek HEX kodunu panoya kopyalayabilirsiniz."
        />
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {brand.palette.map((c) => (
            <Reveal key={c.id}>
              <Swatch color={c} onCopied={setAnnounce} />
            </Reveal>
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Kombinasyonlar</h3>
            <table className="table-ed mt-6">
              <caption className="sr-only">Önerilen palet kombinasyonları</caption>
              <thead>
                <tr>
                  <th scope="col">Kullanım</th>
                  <th scope="col">Zemin</th>
                  <th scope="col">Ön plan</th>
                </tr>
              </thead>
              <tbody>
                {brand.paletteCombos.map((c) => (
                  <tr key={c.use}>
                    <td>{c.use}</td>
                    <td>{c.background}</td>
                    <td>{c.foreground}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h3 className="display-md">Kaçınılacaklar</h3>
            <DashList className="mt-6" items={brand.paletteAvoid} />
          </div>
        </div>

        <div className="mt-20">
          <h3 className="display-md">Kontrast kontrolü</h3>
          <div className="mt-4 max-w-prose">
            <Notice tone="outline">{brand.contrastNote}</Notice>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="table-ed min-w-[40rem]">
              <caption className="sr-only">Palet çiftleri için hesaplanan WCAG kontrast oranları</caption>
              <thead>
                <tr>
                  <th scope="col">Örnek</th>
                  <th scope="col">Ön plan</th>
                  <th scope="col">Zemin</th>
                  <th scope="col">Oran</th>
                  <th scope="col">Değerlendirme</th>
                  <th scope="col">Not</th>
                </tr>
              </thead>
              <tbody>
                {brand.contrastPairs.map((p) => {
                  const ratio = contrastRatio(hexOf(p.foreground), hexOf(p.background));
                  return (
                    <tr key={`${p.foreground}-${p.background}`}>
                      <td>
                        <span
                          className="inline-block border border-charcoal/30 px-3 py-1 font-display text-[1.15rem]"
                          style={{ color: hexOf(p.foreground), backgroundColor: hexOf(p.background) }}
                          aria-hidden="true"
                        >
                          Aa
                        </span>
                      </td>
                      <td>{nameOf(p.foreground)}</td>
                      <td>{nameOf(p.background)}</td>
                      <td className="font-mono">{ratio.toFixed(2)}:1</td>
                      <td>{contrastVerdict(ratio)}</td>
                      <td>{p.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* Tipografi */}
      <Section id="tipografi" label="Tipografi">
        <SectionHeading number="03" eyebrow="Tipografi" title="İnce serif, sakin sans" />
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-[0.95] text-olive">Aa Güzellik</p>
            <p className="mt-4 font-display text-[1.6rem] font-light">ÇĞİÖŞÜ çğıöşü — Türkçe karakter örneği</p>
            <p className="mt-6 max-w-prose">
              Yukarıdaki örnek, tarayıcıda yüklü yazı tipiyle gösterilir. Yazı tipi dosyaları lisans doğrulanana kadar
              pakete dahil edilmemiştir; bu nedenle gördüğünüz yüz, yedek yığından (Georgia / sistem sans-serif)
              gelebilir.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-sm">Arayüz için onaylı yön</h3>
            <ul className="mt-4 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {brand.typographyInterface.map((t) => (
                <li key={t.role} className="py-3">
                  <p className="eyebrow !text-charcoal">{t.role}</p>
                  <p className="font-display text-[1.4rem] text-olive">{t.family}</p>
                  <p className="text-[0.92rem] text-muted">{t.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-sm">Marka belgesindeki tipografi yönü</h3>
            <table className="table-ed mt-4">
              <caption className="sr-only">Marka belgesindeki tipografi rolleri ve aday yazı tipleri</caption>
              <thead>
                <tr>
                  <th scope="col">Rol</th>
                  <th scope="col">Yön</th>
                  <th scope="col">Adaylar</th>
                </tr>
              </thead>
              <tbody>
                {brand.typographyBrand.map((t) => (
                  <tr key={t.role}>
                    <td>{t.role}</td>
                    <td>{t.direction}</td>
                    <td>{t.candidates}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-sm">Kurallar</h3>
            <DashList className="mt-4" items={brand.typographyRules} />
            <div className="mt-6">
              <Notice title="Lisans notu">{brand.typographyLicenseNote}</Notice>
            </div>
          </div>
        </div>
      </Section>

      {/* Ses */}
      <Section dark="olive" id="ses" label="Marka sesi">
        <SectionHeading number="04" eyebrow="Marka sesi" title="Söylediğimiz kadarını söyleriz" intro={brand.voice.essence} />
        <p className="lede mt-10 max-w-[44rem]">{brand.voice.formula}</p>
        <p className="mt-6 max-w-[44rem]">
          Bu bölüm tam ses rehberidir. Kısa özet ve strateji bağlamı için{' '}
          <Link to="/marka-stratejisi#ses-ozeti" className="link-ed">
            Marka Stratejisi, tek sayfalık ses rehberi
          </Link>{' '}
          ve{' '}
          <Link to="/marka-stratejisi#ozet" className="link-ed">
            strateji özeti
          </Link>{' '}
          bölümlerine bakın.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
          {brand.voice.attributes.map((a, i) => (
            <Reveal key={a.name}>
              <div className="rule pt-5">
                <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="display-md mt-1">{a.name}</h3>
                <p className="mt-2">{a.meaning}</p>
                <p className="mt-2 text-[0.92rem]">
                  <span className="eyebrow">Nasıl görünür</span> {a.looksLike}
                </p>
                <p className="mt-1 text-[0.92rem]">
                  <span className="eyebrow">Kaçınılır</span> {a.avoid}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">İlkeler</h3>
            <DashList className="mt-5" items={brand.voice.rules} />
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="display-md">Önce / sonra</h3>
            <ul className="mt-5 space-y-6">
              {brand.voice.beforeAfter.map((b, i) => (
                <li key={i} className="rule pt-4">
                  <p className="text-[0.95rem] line-through decoration-ivory/60">{b.before}</p>
                  <p className="mt-1 font-display text-[1.3rem]">{b.after}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Onaylı sözcükler</h3>
            <ul className="mt-5 divide-y divide-ivory/25 border-y border-ivory/30">
              {brand.voice.approved.map((w) => (
                <li key={w.category} className="py-3">
                  <p className="eyebrow">{w.category}</p>
                  <p>{w.words}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Yasaklı ifadeler</h3>
            <ul className="mt-5 divide-y divide-ivory/25 border-y border-ivory/30">
              {brand.voice.prohibited.map((w) => (
                <li key={w.category} className="py-3">
                  <p className="eyebrow">{w.category}</p>
                  <p>{w.examples}</p>
                  <p className="mt-1 text-[0.9rem] text-ivory/85">{w.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Duruma göre ton</h3>
            <ul className="mt-5 space-y-5">
              {brand.voice.toneExamples.map((t) => (
                <li key={t.situation} className="rule pt-3">
                  <p className="eyebrow">{t.situation}</p>
                  <p className="font-display text-[1.25rem]">{t.example}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Çağrı (CTA) dili</h3>
            <ul className="mt-5 space-y-4">
              {brand.voice.ctaApproved.map((c) => (
                <li key={c.goal} className="rule pt-3">
                  <p className="eyebrow">{c.goal}</p>
                  <p>{c.examples}</p>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-8">Kullanılmayan çağrılar</p>
            <DashList className="mt-3" items={brand.voice.ctaProhibited} />
          </div>
        </div>

        <div className="mt-20">
          <h3 className="display-md">Kanallara uyarlama</h3>
          <div className="mt-5 overflow-x-auto">
            <table className="table-ed min-w-[34rem]">
              <caption className="sr-only">Kanallara göre ton ve format</caption>
              <thead>
                <tr>
                  <th scope="col" className="!border-ivory !text-ivory">Kanal</th>
                  <th scope="col" className="!border-ivory !text-ivory">Ton</th>
                  <th scope="col" className="!border-ivory !text-ivory">Format</th>
                </tr>
              </thead>
              <tbody>
                {brand.voice.channels.map((c) => (
                  <tr key={c.channel}>
                    <td className="!border-ivory/25">{c.channel}</td>
                    <td className="!border-ivory/25">{c.tone}</td>
                    <td className="!border-ivory/25">{c.format}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* Görsel yönergeler */}
      <Section id="gorsel" label="Görsel yönergeler">
        <SectionHeading number="05" eyebrow="Görsel yönergeler" title="Boşluk, ışık ve mat doku" />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {brand.visualPrinciples.map((v, i) => (
            <Reveal key={v.name}>
              <div className="rule pt-5">
                <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="display-md mt-1">{v.name}</h3>
                <p className="mt-2">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Logo yönü</h3>
            <div className="mt-5">
              <KeyValueList items={brand.logoDirection} />
            </div>
            <p className="eyebrow mt-8">Özgünlük kontrolü</p>
            <DashList className="mt-3" items={brand.logoOriginality} />
            <div className="mt-6">
              <Notice title="Durum">{brand.logoStatus}</Notice>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Ortak ambalaj dili</h3>
            <div className="mt-5">
              <KeyValueList items={brand.packagingCommon} />
            </div>
            <h3 className="display-md mt-14">Fotoğraf dili</h3>
            <div className="mt-5">
              <KeyValueList items={brand.photography} />
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-md">Formatlar</h3>
            <table className="table-ed mt-5">
              <caption className="sr-only">Kullanım formatları ve oranları</caption>
              <thead>
                <tr>
                  <th scope="col">Format</th>
                  <th scope="col">Oran</th>
                  <th scope="col">Yönerge</th>
                </tr>
              </thead>
              <tbody>
                {brand.formats.map((f) => (
                  <tr key={f.format}>
                    <td>{f.format}</td>
                    <td className="font-mono">{f.ratio}</td>
                    <td>{f.guide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Özgünlük kontrol listesi</h3>
            <DashList className="mt-5" items={brand.originalityChecklist} />
          </div>
        </div>
      </Section>
    </>
  );
}
