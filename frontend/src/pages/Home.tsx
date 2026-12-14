import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { allPrompts, brand, calendar, content, media, products } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { DashList, Section, SectionHeading } from '../components/ui';

const MODULES = [
  { to: '/marka-kimligi', title: 'Marka Kimliği', text: 'Hikâye, değerler, palet, tipografi ve görsel yönergeler.' },
  { to: '/urun-koleksiyonu', title: 'Ürün Koleksiyonu', text: 'Dört ürün konsepti; iddia içermeyen editoryal katalog.' },
  { to: '/marka-stratejisi', title: 'Marka Stratejisi', text: 'Strateji özeti (Why–Who–What–How), tek sayfalık ses rehberi, konumlandırma, rakip gözlemleri, personalar, SWOT ve kanallar.' },
  { to: '/icerik-atolyesi', title: 'İçerik Atölyesi', text: 'SEO blog yazısı, üç Instagram gönderisi, bir Pinterest pini ve bir perde arkası içeriği.' },
  { to: '/yayin-takvimi', title: 'Yayın Takvimi', text: 'Yedi günlük plan; yerel durum işaretleri.' },
  { to: '/kampanya-galerisi', title: 'Kampanya Galerisi', text: '5 görsel, 4 klip, nihai reklam filmi, Türkçe seslendirme ve 2 logo dosyası.' },
  { to: '/prompt-laboratuvari', title: 'Prompt Laboratuvarı', text: 'İngilizce promptlar, kopyalama ve kendi sürümlerinizi karşılaştırma.' },
  { to: '/kalite-ve-etik', title: 'Kalite ve Etik', text: 'Sorumlu yapay zekâ listesi ve Marka Uyum İndeksi.' },
  { to: '/proje-hikayesi', title: 'Proje Hikâyesi', text: 'Fazlar, yapay zekâ kullanım kaydı, sınırlamalar ve bildirim.' },
];

export default function Home() {
  useDocumentTitle();

  const figures = [
    { n: String(products.products.length), label: 'ürün konsepti' },
    { n: String(content.posts.length + 1), label: 'yazılı içerik taslağı' },
    { n: String(calendar.entries.length), label: 'günlük içerik planı' },
    { n: String(allPrompts.length), label: 'kayıtlı prompt' },
    { n: String(media.items.filter((m) => m.status === 'available').length), label: 'hazır medya dosyası' },
  ];

  return (
    <>
      {/* Kapak */}
      <section className="container-ed pb-16 pt-10 md:pb-24 md:pt-16" aria-labelledby="kapak">
        <div className="flex items-center justify-between border-b border-charcoal/25 pb-4">
          <p className="eyebrow">Creative Studio</p>
          <p className="eyebrow">Eğitim amaçlı kurgusal marka</p>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 pt-10 md:pt-16">
          <div className="col-span-12 lg:col-span-9">
            <p className="eyebrow">{brand.positioning}</p>
            <h1 id="kapak" className="display-xl mt-6">
              {brand.slogan}
            </h1>
          </div>
          <div className="col-span-12 flex flex-col justify-end lg:col-span-3">
            <p className="font-display text-[1.15rem] italic text-muted">{brand.sloganEn}</p>
            <p className="mt-2 text-[0.85rem] text-muted">İngilizce ikincil ifade</p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-8 pt-14 md:pt-20">
          <div className="col-span-12 md:col-span-5 md:col-start-2">
            <p className="lede">{brand.mission}</p>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-8">
            <p className="text-[1rem] leading-[1.8]">
              Bu çalışma alanı, VELORA için hazırlanan strateji, içerik ve prompt belgelerini tek bir editoryal arayüzde
              toplar. Her şey mevcut proje belgelerinden gelir; olmayan araştırma veya inceleme sonucu
              gösterilmez.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/marka-kimligi" className="btn btn-primary">
                Marka kimliğini keşfedin
              </Link>
              <Link to="/proje-hikayesi" className="btn btn-quiet">
                Proje hikâyesi
              </Link>
            </div>
          </div>
        </div>

        {/* Palet şeridi (dekoratif) */}
        <div className="mt-16 md:mt-24" aria-hidden="true">
          <div className="grid h-3 grid-cols-12 gap-0">
            {brand.palette.map((c) => (
              <div key={c.id} className={c.id === 'ivory' ? 'col-span-3 border border-charcoal/30' : 'col-span-2'} style={{ backgroundColor: c.hex }} />
            ))}
            <div className="col-span-1 bg-ivory" />
          </div>
        </div>
        <p className="mt-3 text-[0.82rem] text-muted">
          Palet: {brand.palette.map((c) => `${c.name} ${c.hex}`).join(' · ')}
        </p>
      </section>

      {/* Gerçek rakamlar */}
      <section className="border-y border-charcoal/25" aria-label="Çalışma alanının içeriği">
        <div className="container-ed grid grid-cols-2 gap-y-8 py-10 md:grid-cols-5">
          {figures.map((f) => (
            <div key={f.label}>
              <p className="numeral">{f.n}</p>
              <p className="eyebrow mt-2">{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dizin */}
      <Section label="Bölümler">
        <SectionHeading number="—" eyebrow="Dizin" title="Dokuz bölüm, tek bir akış" intro="Her bölüm, proje belgelerinin bir kısmını editoryal biçimde sunar." />
        <ol className="mt-14 divide-y divide-charcoal/20 border-y border-charcoal/25">
          {MODULES.map((m, i) => (
            <li key={m.to}>
              <Reveal>
                <Link to={m.to} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7 md:py-9">
                  <span className="numeral col-span-3 md:col-span-2">{String(i + 1).padStart(2, '0')}</span>
                  <span className="display-md col-span-9 transition-colors group-hover:text-charcoal md:col-span-5">{m.title}</span>
                  <span className="col-span-10 col-start-3 text-[0.98rem] md:col-span-4 md:col-start-8 md:col-end-12">{m.text}</span>
                  <ArrowUpRight className="col-span-2 justify-self-end text-olive transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:col-span-1" size={22} aria-hidden="true" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Durum */}
      <Section dark="olive" label="Dürüst durum">
        <SectionHeading number="—" eyebrow="Durum" title="Neyin hazır olduğunu açıkça söyleriz" />
        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <h3 className="display-sm">Hazır</h3>
            <DashList
              className="mt-4 text-[0.98rem]"
              items={[
                'Marka, strateji ve ses tonu belgeleri',
                'Blog yazısı ve beş sosyal medya içeriğinin metni (taslak)',
                '5 görsel, 4 klip, nihai film ve Türkçe seslendirme (yapay zekâ ile üretildi; yayımlanmadı)',
                '7 günlük içerik planı',
                'Görsel, video ve ses planları ve promptları (planlama taslağı)',
              ]}
            />
          </div>
          <div className="col-span-12 md:col-span-4">
            <h3 className="display-sm">Bekleyen</h3>
            <DashList
              className="mt-4 text-[0.98rem]"
              items={[
                'Vektör logo, blog kapağı, Pinterest 2:3 görseli',
                'Ritüel köşesi görseli ve Gün 7 slaytları',
                'Araç lisansları ve kullanım koşulları',
                'Videoların tamamının izlenmesi ve seslendirmenin dinlenmesi',
                'İnsan incelemesi ve etik/telif denetimi',
                'Yazı tipi lisans doğrulaması',
              ]}
            />
          </div>
          <div className="col-span-12 md:col-span-4">
            <h3 className="display-sm">Doğrulanmadı</h3>
            <DashList
              className="mt-4 text-[0.98rem]"
              items={[
                'Rakip kaynakları (ChatGPT incelemesi, kullanıcı aktardı)',
                'Personalar ve kanal planı (stratejik varsayım)',
                'Anahtar kelime arama hacmi',
                'SEO aracıyla blog doğrulaması (sayımlar betikle yapıldı)',
                'Gerçek üretim promptları (kayıtlı değil)',
                'Üretim araçlarının dosya meta verisiyle doğrulanması (kullanıcı bildirimi)',
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
