import { useEffect, useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { media } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { DashList, Notice, PageHero, Section, SectionHeading } from '../components/ui';
import type { MediaItem } from '../types';

/* ---------- Yardımcılar ---------- */
function formatBytes(n: number): string {
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2).replace('.', ',')} MB`;
  return `${Math.round(n / 1024)} KB`;
}

function formatDuration(s: number | null): string {
  if (s === null) return '—';
  return `${s.toFixed(1).replace('.', ',')} sn`;
}

function resolution(m: MediaItem): string {
  return m.width && m.height ? `${m.width}×${m.height}` : '—';
}

/** Gerçek dosya oranı: kırpma veya bozulma olmasın diye genişlik/yükseklikten türetilir. */
function ratio(m: MediaItem): string | undefined {
  return m.width && m.height ? `${m.width} / ${m.height}` : undefined;
}

function LoadError({ item }: { item: MediaItem }) {
  return (
    <div role="alert" className="border border-charcoal/45 p-6">
      <span className="tag tag-warn">Yüklenemedi</span>
      <p className="mt-3 text-[0.95rem]">
        “{item.title}” dosyası yüklenemedi. Yolu kontrol edin: <span className="font-mono text-[0.85rem]">{item.src}</span>
      </p>
    </div>
  );
}

/* ---------- Tam ekran görüntüleyici ---------- */
function Lightbox({ item, onClose }: { item: MediaItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab') {
        // Odağı iletişim kutusu içinde tut
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox] button'));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [onClose]);

  const goFullscreen = () => {
    const el = figureRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      void el.requestFullscreen().catch(() => undefined);
    }
  };

  return (
    <div
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — büyük görünüm`}
      className="on-dark fixed inset-0 z-50 flex flex-col bg-charcoal p-4 text-ivory md:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">{item.title}</p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-quiet" onClick={goFullscreen}>
            <Expand size={15} aria-hidden="true" />
            <span>Tam ekran</span>
          </button>
          <button ref={closeRef} type="button" className="btn btn-quiet" onClick={onClose} aria-label="Görünümü kapat">
            <X size={15} aria-hidden="true" />
            <span>Kapat</span>
          </button>
        </div>
      </div>
      <figure ref={figureRef} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 bg-charcoal py-4">
        <img
          src={item.src ?? ''}
          alt={item.alt}
          className={`min-h-0 max-h-full max-w-full object-contain ${item.role === 'logo' ? 'bg-ivory p-4' : ''}`}
        />
        <figcaption className="max-w-prose text-center text-[0.9rem]">{item.caption}</figcaption>
      </figure>
    </div>
  );
}

/* ---------- Görsel ---------- */
function ImageTile({ item, onOpen }: { item: MediaItem; onOpen: (m: MediaItem) => void }) {
  const [failed, setFailed] = useState(false);
  if (!item.src || failed) return <LoadError item={item} />;

  return (
    <figure>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="block w-full border border-charcoal/30 bg-ivory"
        aria-label={`${item.title}: büyük görünümde aç`}
      >
        <img
          src={item.src}
          alt={item.alt}
          width={item.width ?? undefined}
          height={item.height ?? undefined}
          loading="lazy"
          onError={() => setFailed(true)}
          className="block h-auto w-full"
          style={{ aspectRatio: ratio(item) }}
        />
      </button>
      <figcaption className="mt-3 text-[0.9rem]">
        <span className="font-semibold">{item.title}</span> — {item.caption}
        <span className="mt-1 block font-mono text-[0.78rem] text-muted">
          {resolution(item)} · {item.format} · {formatBytes(item.sizeBytes)}
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------- Video ---------- */
function VideoPlayer({ item }: { item: MediaItem }) {
  const [failed, setFailed] = useState(false);
  if (!item.src || failed) return <LoadError item={item} />;
  return (
    <video
      controls
      playsInline
      preload="metadata"
      poster={item.poster ?? undefined}
      width={item.width ?? undefined}
      height={item.height ?? undefined}
      className="block h-auto w-full border border-charcoal/30 bg-charcoal"
      style={{ aspectRatio: ratio(item) }}
      onError={() => setFailed(true)}
      aria-label={item.title}
    >
      {/* #t=0.1: tarayıcıya ilk kareyi önizleme olarak göstermesini söyler */}
      <source src={`${item.src}#t=0.1`} type="video/mp4" />
      Tarayıcınız video öğesini desteklemiyor. Dosya: {item.src}
    </video>
  );
}

function Spec({ item }: { item: MediaItem }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9rem]">
      <div>
        <dt className="eyebrow !text-charcoal">Süre</dt>
        <dd>{formatDuration(item.durationSec)}</dd>
      </div>
      <div>
        <dt className="eyebrow !text-charcoal">Çözünürlük</dt>
        <dd>{resolution(item)}</dd>
      </div>
      <div>
        <dt className="eyebrow !text-charcoal">Boyut</dt>
        <dd>{formatBytes(item.sizeBytes)}</dd>
      </div>
      <div>
        <dt className="eyebrow !text-charcoal">Format</dt>
        <dd>{item.format}</dd>
      </div>
    </dl>
  );
}

export default function Gallery() {
  useDocumentTitle('Kampanya Galerisi');
  const [open, setOpen] = useState<MediaItem | null>(null);

  const images = media.items.filter((m) => m.kind === 'image' && m.role !== 'logo');
  const logos = media.items.filter((m) => m.role === 'logo');
  const featured = media.items.find((m) => m.role === 'featured');
  const clips = media.items.filter((m) => m.kind === 'video' && m.role !== 'featured');
  const voice = media.items.find((m) => m.kind === 'audio');

  return (
    <>
      <PageHero
        number="06"
        eyebrow="Kampanya Galerisi"
        title="Sakin Başlangıç: üretilmiş sahneler"
        intro="Beş görsel, beş video, iki logo dosyası ve Türkçe bir seslendirme. Görseller, videolar ve ses yapay zekâ araçlarıyla üretilmiştir; seçim ve kurgu insan eliyledir."
      >
        <Notice title="Eğitim amaçlı kurgusal marka">
          {media.notice} {media.provenanceNote}
        </Notice>
      </PageHero>

      {featured ? (
        <Section className="!pt-0" label="Nihai reklam filmi">
          <SectionHeading number="01" eyebrow="Nihai reklam filmi" title={featured.title} />
          <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-10">
            <div className="col-span-12 md:col-span-5 lg:col-span-4">
              <VideoPlayer item={featured} />
            </div>
            <div className="col-span-12 md:col-span-7 md:col-start-6 lg:col-start-6">
              <p className="lede">{featured.caption}</p>
              <div className="mt-8">
                <Spec item={featured} />
              </div>
              <p className="mt-6 text-[0.9rem]">
                <span className="eyebrow !text-charcoal">Dosya </span>
                <span className="font-mono text-[0.85rem]">{featured.file}</span>
              </p>
              <p className="mt-2 text-[0.9rem]">
                <span className="eyebrow !text-charcoal">Araçlar </span>
                {featured.tool}
              </p>
              <details className="mt-6 border border-charcoal/35 p-4">
                <summary className="cursor-pointer font-semibold">Erişilebilirlik ve doğrulama notu</summary>
                <p className="mt-3">{featured.alt}</p>
                <p className="mt-3 text-[0.9rem]">
                  <span className="eyebrow !text-charcoal">Doğrulama </span>
                  {featured.checked}
                </p>
              </details>
            </div>
          </div>
        </Section>
      ) : null}

      {voice ? (
        <Section sand label="Seslendirme">
          <SectionHeading number="02" eyebrow="Seslendirme" title={voice.title} />
          <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-10">
            <div className="col-span-12 md:col-span-5">
              <audio controls preload="metadata" className="w-full" aria-label={voice.title}>
                <source src={voice.src ?? ''} type="audio/mpeg" />
                Tarayıcınız ses öğesini desteklemiyor. Dosya: {voice.src}
              </audio>
              <div className="mt-8">
                <Spec item={voice} />
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <p className="lede">{voice.caption}</p>
              {voice.transcript ? (
                <blockquote className="mt-6 border-l border-olive pl-5 font-display text-[1.3rem] leading-snug text-olive">
                  {voice.transcript}
                </blockquote>
              ) : null}
              <p className="mt-3 text-[0.85rem]">{voice.checked}</p>
              <p className="mt-4 text-[0.9rem]">
                <span className="eyebrow !text-charcoal">Araç ve ayarlar </span>
                {voice.tool}
              </p>
            </div>
          </div>
        </Section>
      ) : null}

      <Section label="Ürün ve koleksiyon videoları">
        <SectionHeading number="03" eyebrow="Videolar" title="Dört ayrı klip" intro="Üç ürün klibi ve bir koleksiyon klibi. Oranlar dosyalara özgüdür; kırpılmaz." />
        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {clips.map((v) => (
            <li key={v.id}>
              <figure>
                <VideoPlayer item={v} />
                <figcaption className="mt-3 text-[0.9rem]">
                  <span className="font-semibold">{v.title}</span>
                  <span className="mt-1 block font-mono text-[0.78rem] text-muted">
                    {formatDuration(v.durationSec)} · {resolution(v) } · {formatBytes(v.sizeBytes)}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-prose text-[0.9rem]">
          Videolar yalnızca ilk karelerine bakılarak incelenmiştir; tüm kareler izlenerek doğrulanmamıştır. Daily Veil için ayrı bir video üretilmemiştir.
        </p>
      </Section>

      <Section sand label="Görseller">
        <SectionHeading number="04" eyebrow="Görseller" title="Dört ürün, bir koleksiyon" intro="Görsellere tıklayarak büyütebilirsiniz." />
        <ul className="mt-12 grid grid-cols-1 items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((m) => (
            <li key={m.id}>
              <ImageTile item={m} onOpen={setOpen} />
            </li>
          ))}
        </ul>
      </Section>

      {logos.length > 0 ? (
        <Section label="Logo">
          <SectionHeading
            number="05"
            eyebrow="Logo"
            title="Yapraklı V, daire yayı, VELORA"
            intro="İki raster PNG dosyası: zeminli ve şeffaf zeminli sürüm. Vektör dosyası yoktur. Önerilen nihai kimlik, proje sahibinin onayını bekler."
          />
          <ul className="mt-12 grid grid-cols-1 items-start gap-x-8 gap-y-12 sm:grid-cols-2">
            {logos.map((m) => (
              <li key={m.id}>
                <ImageTile item={m} onOpen={setOpen} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section dark="olive" label="Medya envanteri">
        <SectionHeading number="06" eyebrow="Medya envanteri" title="Gerçek dosyalar" />
        <div className="mt-12 overflow-x-auto">
          <table className="table-ed min-w-[56rem]">
            <caption className="sr-only">Medya dosyaları: yol, tür, format, çözünürlük, süre ve boyut</caption>
            <thead>
              <tr>
                <th scope="col" className="!border-ivory !text-ivory">Dosya (assets/)</th>
                <th scope="col" className="!border-ivory !text-ivory">Erişim yolu</th>
                <th scope="col" className="!border-ivory !text-ivory">Format</th>
                <th scope="col" className="!border-ivory !text-ivory">Çözünürlük</th>
                <th scope="col" className="!border-ivory !text-ivory">Süre</th>
                <th scope="col" className="!border-ivory !text-ivory">Boyut</th>
              </tr>
            </thead>
            <tbody>
              {media.items.map((m) => (
                <tr key={m.id}>
                  <td className="!border-ivory/25 font-mono text-[0.78rem]">{m.file}</td>
                  <td className="!border-ivory/25 font-mono text-[0.78rem]">{m.src}</td>
                  <td className="!border-ivory/25">{m.format}</td>
                  <td className="!border-ivory/25">{resolution(m)}</td>
                  <td className="!border-ivory/25">{formatDuration(m.durationSec)}</td>
                  <td className="!border-ivory/25">{formatBytes(m.sizeBytes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="display-md mt-16">Üretim bilgisi (kullanıcı bildirimi)</h3>
        <p className="mt-3 max-w-prose text-[0.95rem]">{media.provenanceNote}</p>
        <div className="mt-5 overflow-x-auto">
          <table className="table-ed min-w-[36rem]">
            <caption className="sr-only">Kullanıcı tarafından bildirilen üretim araçları</caption>
            <thead>
              <tr>
                <th scope="col" className="!border-ivory !text-ivory">Çıktı</th>
                <th scope="col" className="!border-ivory !text-ivory">Araç</th>
                <th scope="col" className="!border-ivory !text-ivory">Ayrıntı</th>
              </tr>
            </thead>
            <tbody>
              {media.reportedProduction.map((r) => (
                <tr key={r.output}>
                  <td className="!border-ivory/25">{r.output}</td>
                  <td className="!border-ivory/25">{r.tool}</td>
                  <td className="!border-ivory/25">{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section label="Eksik ve hazırlanmayan medya">
        <SectionHeading number="07" eyebrow="Açık kalemler" title="Henüz yok" intro="Aşağıdaki kalemler hazırlanmamıştır; yer tutucu dosya oluşturulmamıştır." />
        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {media.gaps.map((g) => (
            <li key={g.id} className="border border-charcoal/35 p-5">
              <span className="tag">Henüz yok</span>
              <h3 className="display-sm mt-4">{g.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-[1.7]">{g.note}</p>
            </li>
          ))}
        </ul>
        <h3 className="display-md mt-16">Yeni medya eklemek için</h3>
        <ol className="mt-5 max-w-[48rem] list-decimal space-y-3 pl-6">
          {media.howToAdd.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <DashList
          className="mt-10 text-[0.92rem]"
          items={[
            'Stok fotoğraf, harici görsel bağlantısı veya yer tutucu görsel kullanılmaz.',
            'Üretilen her dosya reports/ai-usage-log.md içinde kayda geçirilir.',
          ]}
        />
      </Section>

      {open ? <Lightbox item={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
