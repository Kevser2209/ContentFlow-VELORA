import { useState } from 'react';
import { Link } from 'react-router-dom';
import { strategy } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { DashList, KeyValueList, Notice, PageHero, Section, SectionHeading, StatusBadge } from '../components/ui';
import type { SwotItem } from '../types';

const ANCHORS = [
  { id: 'ozet', label: 'Strateji özeti' },
  { id: 'ses-ozeti', label: 'Ses rehberi (tek sayfa)' },
  { id: 'konumlandirma', label: 'Konumlandırma' },
  { id: 'rakipler', label: 'Rakipler' },
  { id: 'personalar', label: 'Personalar' },
  { id: 'swot', label: 'SWOT' },
  { id: 'sutunlar', label: 'İçerik sütunları' },
  { id: 'kanallar', label: 'Kanallar' },
  { id: 'firsatlar', label: 'Fırsat hipotezleri' },
];

const LEGEND: { status: string; text: string }[] = [
  { status: 'verified', text: 'Proje belgelerinde veya resmî kaynakta (ChatGPT, 14.12.2026; marka beyanı) doğrulanmış bilgi' },
  { status: 'corrected', text: 'Düzeltmeyle doğrulandı: ifade resmî kaynağa göre düzeltildi' },
  { status: 'partial', text: 'Kısmen desteklendi: yalnızca bir bölümü kaynakla desteklenir' },
  { status: 'unverified', text: 'Doğrulanmadı: kaynakla teyit edilemedi' },
  { status: 'interpretation', text: 'Yorum: kanıt değildir' },
  { status: 'hypothesis', text: 'Hipotez: test edilmeli' },
  { status: 'assumption', text: 'Varsayım: araştırmayla doğrulanmalı' },
  { status: 'pending', text: 'Araştırma veya doğrulama bekliyor' },
];

function SwotList({ title, items }: { title: string; items: SwotItem[] }) {
  return (
    <div>
      <h3 className="display-md">{title}</h3>
      <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
        {items.map((it) => (
          <li key={it.id} className="grid grid-cols-12 gap-x-3 py-3">
            <span className="eyebrow col-span-2 !text-charcoal">{it.id}</span>
            <div className="col-span-10">
              <p>{it.text}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-[0.85rem] text-muted">
                <StatusBadge status={it.status} />
                <span>Dayanak: {it.basis}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Strategy() {
  useDocumentTitle('Marka Stratejisi');
  const [compId, setCompId] = useState(strategy.competitors[0]?.id ?? '');
  const [personaId, setPersonaId] = useState(strategy.personas[0]?.id ?? '');

  const comp = strategy.competitors.find((c) => c.id === compId) ?? strategy.competitors[0];
  const persona = strategy.personas.find((p) => p.id === personaId) ?? strategy.personas[0];
  const pos = strategy.positioning;
  const sum = strategy.summary;
  const vo = strategy.voiceOnePager;

  return (
    <>
      <PageHero
        number="03"
        eyebrow="Marka Stratejisi"
        title="Konumlandırma, kanıtla ve varsayımla"
        intro="Bu sayfadaki her bilgi bir durum etiketi taşır. Doğrulanmış gözlemler, yorumlar ve hipotezler birbirinden ayrı tutulur."
      >
        <nav aria-label="Bu sayfadaki bölümler" className="flex flex-wrap gap-2">
          {ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="chip">
              {a.label}
            </a>
          ))}
        </nav>
        <details className="mt-8 max-w-[44rem] border border-charcoal/30 p-4">
          <summary className="cursor-pointer font-semibold">Durum etiketleri ne anlama gelir?</summary>
          <ul className="mt-4 space-y-3">
            {LEGEND.map((l) => (
              <li key={l.status} className="flex items-start gap-3">
                <StatusBadge status={l.status} />
                <span className="text-[0.95rem]">{l.text}</span>
              </li>
            ))}
          </ul>
        </details>
      </PageHero>

      {/* Strateji özeti */}
      <Section id="ozet" label="Strateji özeti" className="!pt-4">
        <SectionHeading
          number="01"
          eyebrow="Strateji özeti"
          title="Dört soruda VELORA"
          intro="Why–Who–What–How çerçevesi: markanın neden var olduğu, kimin için konuştuğu, ne söylediği ve bunu nasıl ürettiği."
        />
        <div className="mt-10 max-w-[48rem]">
          <Notice tone="outline" title="Statü">
            {sum.status}
          </Notice>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Marka özeti</h3>
            <div className="mt-5">
              <KeyValueList items={sum.brand} />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="flex items-center gap-3">
              <StatusBadge status={pos.status} />
              <span className="eyebrow">Konumlandırma ifadesi</span>
            </p>
            <p className="lede mt-4">{pos.statement}</p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {sum.wwwh.map((w, i) => (
            <Reveal key={w.key}>
              <article className="rule pt-6" aria-labelledby={`wwwh-${w.key}`}>
                <p className="numeral">{String(i + 1).padStart(2, '0')}</p>
                <p className="eyebrow mt-2">{w.key}</p>
                <h3 id={`wwwh-${w.key}`} className="display-md mt-1">
                  {w.question}
                </h3>
                <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
                  {w.items.map((it) => (
                    <li key={it.label} className="py-3">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="eyebrow !text-charcoal">{it.label}</span>
                        {it.status ? <StatusBadge status={it.status} label={it.statusLabel} /> : null}
                      </p>
                      <p className="mt-1">{it.text}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h3 className="display-md">Kesin sınırlar</h3>
            <p className="mt-4">{sum.limits}</p>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <h3 className="display-md">Rekabet bağlamı</h3>
            <p className="mt-4">
              <StatusBadge status="partial" label="İddia düzeyinde değerlendirildi" />
            </p>
            <p className="mt-3">{sum.competitorContext}</p>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <h3 className="display-md">Açık konular</h3>
            <DashList className="mt-4" items={sum.openItems} />
          </div>
        </div>
        <p className="mt-10 text-[0.85rem] text-muted">Kaynak belge: {sum.source}</p>
      </Section>

      {/* Tek sayfalık ses rehberi */}
      <Section sand id="ses-ozeti" label="Tek sayfalık ses rehberi">
        <SectionHeading
          number="02"
          eyebrow="Ses rehberi · tek sayfa"
          title="Az söyle, doğru söyle, sıcak söyle"
          intro={vo.essence}
        />
        <div className="mt-10 max-w-[48rem]">
          <Notice tone="outline" title="Statü">
            {vo.status}{' '}
            <Link to="/marka-kimligi#ses" className="link-ed">
              Tam rehber ve tüm örnekler: Marka Kimliği, Marka sesi
            </Link>
          </Notice>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Yedi ses özelliği">
          {vo.traits.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Yazım kuralları</h3>
            <DashList className="mt-5" items={vo.rules} />
            <h3 className="display-md mt-12">Tercih edilen sözcükler</h3>
            <p className="mt-4">{vo.preferred}</p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="display-md">Asla kullanılmaz</h3>
            <DashList className="mt-5" items={vo.never} />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Çağrı dili</h3>
            <p className="mt-4">{vo.ctaNote}</p>
            <ul className="mt-5 space-y-3">
              {vo.ctas.map((c) => (
                <li key={c} className="rule pt-3 font-display text-[1.2rem]">
                  {c}
                </li>
              ))}
            </ul>
            <h3 className="display-md mt-12">Kanal notu</h3>
            <p className="mt-4">{vo.channelNote}</p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="display-md">Önce / sonra</h3>
            <ul className="mt-5 space-y-6">
              {vo.beforeAfter.map((b) => (
                <li key={b.before} className="rule pt-4">
                  <p className="text-[0.95rem] line-through decoration-charcoal/50">{b.before}</p>
                  <p className="mt-1 font-display text-[1.3rem] text-olive">{b.after}</p>
                </li>
              ))}
            </ul>
            <h3 className="display-md mt-12">Yayın öncesi beş soru</h3>
            <ol className="mt-5 list-decimal space-y-2 pl-6">
              {vo.preflight.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </div>
        </div>
        <p className="mt-10 text-[0.85rem] text-muted">Kaynak belge: {vo.source}</p>
      </Section>

      {/* Konumlandırma */}
      <Section id="konumlandirma" label="Konumlandırma">
        <SectionHeading number="03" eyebrow="Konumlandırma" title="Sakin Lüks" />
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="flex items-center gap-3">
              <StatusBadge status={pos.status} />
              <span className="eyebrow">Konumlandırma ifadesi</span>
            </p>
            <p className="lede mt-4">{pos.statement}</p>
            <div className="mt-10">
              <KeyValueList items={pos.frame} />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Dört dayanak</h3>
            <ol className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {pos.pillars.map((p, i) => (
                <li key={p.name} className="grid grid-cols-12 gap-x-3 py-3">
                  <span className="numeral col-span-2 !text-[1.8rem]">{String(i + 1).padStart(2, '0')}</span>
                  <div className="col-span-10">
                    <p className="font-display text-[1.3rem] text-olive">{p.name}</p>
                    <p>{p.text}</p>
                    <p className="eyebrow mt-1">Değer: {p.value}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Mesaj hiyerarşisi</h3>
            <p className="lede mt-5">{pos.hierarchy.main}</p>
            <DashList className="mt-4" items={pos.hierarchy.supporting} />
            <div className="mt-6">
              <Notice tone="outline" title="Kanıt notu">
                {pos.hierarchy.proofNote}
              </Notice>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="display-md">Ton konumu</h3>
            <table className="table-ed mt-5">
              <caption className="sr-only">Ses tonunun eksenlere göre konumu</caption>
              <thead>
                <tr>
                  <th scope="col">Eksen</th>
                  <th scope="col">Konum</th>
                </tr>
              </thead>
              <tbody>
                {pos.voicePosition.map((v) => (
                  <tr key={v.axis}>
                    <td>{v.axis}</td>
                    <td>{v.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="display-md mt-12">Hipotezler</h3>
            <DashList className="mt-4" items={pos.hypotheses} />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="display-md">Riskler</h3>
          <div className="mt-5 overflow-x-auto">
            <table className="table-ed min-w-[36rem]">
              <caption className="sr-only">Konumlandırma riskleri ve önlemler</caption>
              <thead>
                <tr>
                  <th scope="col">Risk</th>
                  <th scope="col">Açıklama</th>
                  <th scope="col">Önlem</th>
                </tr>
              </thead>
              <tbody>
                {pos.risks.map((r) => (
                  <tr key={r.risk}>
                    <td className="font-semibold">{r.risk}</td>
                    <td>{r.text}</td>
                    <td>{r.mitigation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* Rakipler */}
      <Section sand id="rakipler" label="Rakip gözlemleri">
        <SectionHeading
          number="04"
          eyebrow="Rakip gözlemleri"
          title="Gözlem ayrı, yorum ayrı"
          intro="Dört markanın resmî kaynaklarından, kullanıcıya göre ChatGPT tarafından 14.12.2026'da gözden geçirilen gözlemler. Rakiplerin doğrulanmış zayıflıkları değil, VELORA için dikkat noktalarıdır."
        />
        <div className="mt-10 max-w-[48rem]">
          <Notice tone="outline" title="Sınırlar">
            <DashList items={strategy.competitorLimits} />
          </Notice>
        </div>
        <div className="mt-6 max-w-[48rem]">
          <Notice title={strategy.competitorReview.title}>
            <DashList items={strategy.competitorReview.items} />
          </Notice>
        </div>

        <div role="group" aria-label="Rakip seçimi" className="mt-10 flex flex-wrap gap-2">
          {strategy.competitors.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={c.id === comp.id} onClick={() => setCompId(c.id)}>
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-12" aria-live="polite">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-lg !text-[clamp(2.25rem,4.5vw,3.75rem)]">{comp.name}</h3>
            <p className="mt-6 flex items-center gap-3">
              <span className="eyebrow !text-charcoal">Gözlemler (iddia düzeyinde durum)</span>
            </p>
            <ul className="mt-4 divide-y divide-charcoal/25 border-y border-charcoal/30">
              {comp.observations.map((o) => (
                <li key={o.id} className="grid grid-cols-12 gap-x-3 py-3">
                  <span className="eyebrow col-span-3 !text-charcoal sm:col-span-2">{o.id}</span>
                  <div className="col-span-9 sm:col-span-8">
                    <p>{o.text}</p>
                    {o.evidence ? <p className="mt-1 text-[0.85rem] text-muted">{o.evidence}</p> : null}
                  </div>
                  <div className="col-span-12 text-[0.82rem] sm:col-span-2 sm:text-right">
                    <StatusBadge status={o.status} />
                    <p className="mt-1">Kaynak: {o.source}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-3">
              <StatusBadge status="interpretation" />
              <span className="eyebrow !text-charcoal">Marka sesi (nitel yorum)</span>
            </p>
            <p className="mt-3">{comp.voice.join(' · ')}</p>
            <p className="mt-6 flex items-center gap-3">
              <StatusBadge status="interpretation" />
              <span className="eyebrow !text-charcoal">Stratejik yorum</span>
            </p>
            <DashList className="mt-3" items={comp.interpretation} />
          </div>
          <div className="col-span-12 space-y-8 lg:col-span-5">
            <div>
              <h4 className="eyebrow !text-charcoal">Olası konumlandırma sınırları</h4>
              <DashList className="mt-3" items={comp.limits} />
            </div>
            <div>
              <p className="flex items-center gap-3">
                <StatusBadge status="hypothesis" />
                <span className="eyebrow !text-charcoal">VELORA için fırsatlar</span>
              </p>
              <DashList className="mt-3" items={comp.opportunities} />
            </div>
            <div>
              <p className="flex items-center gap-3">
                <StatusBadge status="pending" />
                <span className="eyebrow !text-charcoal">Araştırma bekliyor</span>
              </p>
              <DashList className="mt-3" items={comp.pending} />
            </div>
          </div>
        </div>

        <div className="mt-20 max-w-[48rem]">
          <h3 className="display-md">Marka sesi karşılaştırması</h3>
          <p className="mt-3 text-[0.92rem]">{strategy.competitorReview.voiceNote}</p>
          <div className="mt-5 overflow-x-auto">
            <table className="table-ed min-w-[30rem]">
              <caption className="sr-only">Marka sesi karşılaştırması</caption>
              <thead>
                <tr>
                  <th scope="col">Marka</th>
                  <th scope="col">Ses (yorum)</th>
                </tr>
              </thead>
              <tbody>
                {strategy.competitors.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.voice.join(', ')}</td>
                  </tr>
                ))}
                <tr>
                  <td>
                    VELORA <StatusBadge status="hypothesis" label="Önerilen karar" />
                  </td>
                  <td>{strategy.competitorReview.veloraVoice.join(', ')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Ortak çıkarımlar</h3>
            <DashList className="mt-5" items={strategy.commonTakeaways} />
          </div>
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-md">Kaynak kaydı</h3>
            <div className="mt-4 max-w-prose text-[0.92rem]">{strategy.sourcesNote}</div>
            <div className="mt-5 overflow-x-auto">
              <table className="table-ed min-w-[36rem]">
                <caption className="sr-only">İncelenen rakip kaynakları</caption>
                <thead>
                  <tr>
                    <th scope="col">Kod</th>
                    <th scope="col">Marka</th>
                    <th scope="col">Başlık</th>
                    <th scope="col">Durum</th>
                  </tr>
                </thead>
                <tbody>
                  {strategy.sources.map((s) => (
                    <tr key={s.id}>
                      <td className="font-mono">{s.id}</td>
                      <td>{s.brand}</td>
                      <td>
                        <span className="block">{s.title}</span>
                        <span className="block break-all font-mono text-[0.78rem]">{s.url}</span>
                      </td>
                      <td>
                        <StatusBadge status={s.status} />
                        <span className="mt-1 block text-[0.8rem]">{s.evidence}</span>
                        <span className="mt-1 block text-[0.8rem]">
                          {s.accessedOn} — {s.researchedBy}
                        </span>
                        <span className="mt-1 block text-[0.8rem]">{s.directlyInspected ? 'Yerel asistan doğrudan inceledi' : 'Yerel asistan doğrudan incelemedi'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* Personalar */}
      <Section id="personalar" label="Personalar">
        <SectionHeading number="05" eyebrow="Personalar" title="Üç kurgusal okuyucu" intro={strategy.personaDisclaimer} />
        <div role="group" aria-label="Persona seçimi" className="mt-10 flex flex-wrap gap-2">
          {strategy.personas.map((p) => (
            <button key={p.id} type="button" className="chip" aria-pressed={p.id === persona.id} onClick={() => setPersonaId(p.id)}>
              {p.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-12" aria-live="polite">
          <div className="col-span-12 lg:col-span-5">
            <p className="flex items-center gap-3">
              <StatusBadge status="assumption" />
              <span className="eyebrow">Stratejik varsayım</span>
            </p>
            <h3 className="display-xl mt-4 !text-[clamp(3rem,7vw,5.5rem)]">{persona.name}</h3>
            <p className="lede mt-3">{persona.title}</p>
            <div className="mt-8">
              <KeyValueList
                items={[
                  { label: 'Yaş', value: persona.age },
                  { label: 'Meslek', value: persona.job },
                  { label: 'Şehir', value: persona.city },
                  { label: 'Yaşam tarzı', value: persona.lifestyle },
                  { label: 'Ton', value: persona.tone },
                  { label: 'Fırsat mesajı', value: persona.opportunity },
                ]}
              />
            </div>
            {persona.note ? (
              <div className="mt-6">
                <Notice tone="outline" title="Not">
                  {persona.note}
                </Notice>
              </div>
            ) : null}
          </div>
          <div className="col-span-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {[
              { t: 'Motivasyonlar', l: persona.motivations },
              { t: 'İhtiyaçlar', l: persona.needs },
              { t: 'Davranış', l: persona.behavior },
              { t: 'Sorunlar', l: persona.pains },
              { t: 'Kanallar', l: persona.channels },
            ].map((b) => (
              <div key={b.t}>
                <h4 className="eyebrow !text-charcoal">{b.t}</h4>
                <DashList className="mt-3" items={b.l} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SWOT */}
      <Section sand id="swot" label="SWOT">
        <SectionHeading number="06" eyebrow="SWOT" title="Güçlü yanlar ve açık sorular" intro={strategy.swotNote} />
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2">
          <SwotList title="Güçlü yanlar" items={strategy.swot.strengths} />
          <SwotList title="Zayıf yanlar" items={strategy.swot.weaknesses} />
          <SwotList title="Fırsatlar" items={strategy.swot.opportunities} />
          <SwotList title="Tehditler" items={strategy.swot.threats} />
        </div>
      </Section>

      {/* Sütunlar */}
      <Section id="sutunlar" label="İçerik sütunları">
        <SectionHeading number="07" eyebrow="İçerik sütunları" title="Dört sütun, planlama payıyla" intro={strategy.pillarNote} />
        <ol className="mt-14 space-y-14">
          {strategy.pillars.map((p) => (
            <li key={p.id}>
              <Reveal>
                <article className="grid grid-cols-12 gap-x-8 gap-y-6 border-t border-charcoal/25 pt-8">
                  <div className="col-span-12 lg:col-span-4">
                    <p className="numeral">{p.number}</p>
                    <h3 className="display-md mt-3">{p.name}</h3>
                    <p className="eyebrow mt-2">{p.nameOriginal}</p>
                    <div className="mt-5" role="img" aria-label={`Planlama payı yüzde ${p.share}`}>
                      <div className="h-px w-full bg-charcoal/25">
                        <div className="h-[3px] -translate-y-px bg-olive" style={{ width: `${p.share}%` }} />
                      </div>
                      <p className="mt-2 font-display text-[1.6rem] text-olive">%{p.share}</p>
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-8">
                    <KeyValueList
                      items={[
                        { label: 'Değer', value: p.value },
                        { label: 'Personalar', value: p.personas },
                        { label: 'Amaç', value: p.purpose },
                        { label: 'Ana mesaj', value: p.message },
                        { label: 'Ton', value: p.tone },
                        { label: 'Kanca', value: p.hook },
                        { label: 'KPI türü', value: p.kpi },
                        { label: 'Sınır', value: p.limit },
                      ]}
                    />
                    <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <h4 className="eyebrow !text-charcoal">Konular</h4>
                        <DashList className="mt-3" items={p.topics} />
                      </div>
                      <div>
                        <h4 className="eyebrow !text-charcoal">Formatlar</h4>
                        <DashList className="mt-3" items={p.formats} />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Kanallar */}
      <Section dark="olive" id="kanallar" label="Kanallar">
        <SectionHeading number="08" eyebrow="Kanallar" title="Kanal rolleri" intro={strategy.channelNote} />
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {strategy.channels.map((c) => (
            <Reveal key={c.id}>
              <article className="rule pt-6">
                <h3 className="display-md">{c.name}</h3>
                <p className="eyebrow mt-2">{c.funnel}</p>
                <p className="mt-4">{c.role}</p>
                <dl className="mt-4 space-y-2 text-[0.95rem]">
                  <div>
                    <dt className="eyebrow inline">Persona </dt>
                    <dd className="inline">{c.persona}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow inline">Formatlar </dt>
                    <dd className="inline">{c.formats}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow inline">Sıklık (öneri) </dt>
                    <dd className="inline">{c.frequency}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow inline">İzlenecek metrik türü </dt>
                    <dd className="inline">{c.metrics}</dd>
                  </div>
                </dl>
                <DashList className="mt-4 text-[0.95rem]" items={c.notes} />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Fırsatlar */}
      <Section id="firsatlar" label="Fırsat hipotezleri">
        <SectionHeading number="09" eyebrow="Fırsat hipotezleri" title="Kanıtlanmış boşluk değil, test edilecek fikirler" intro={strategy.opportunitiesNote} />
        <div className="mt-12 overflow-x-auto">
          <table className="table-ed min-w-[44rem]">
            <caption className="sr-only">Pazar fırsatı hipotezleri</caption>
            <thead>
              <tr>
                <th scope="col">Kod</th>
                <th scope="col">Fırsat</th>
                <th scope="col">Hipotez</th>
                <th scope="col">Dayanak</th>
                <th scope="col">Uygulama</th>
                <th scope="col">Doğrulama</th>
                <th scope="col">Öncelik</th>
              </tr>
            </thead>
            <tbody>
              {strategy.opportunities.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono">{o.id}</td>
                  <td className="font-semibold">
                    {o.name}
                    <span className="mt-1 block">
                      <StatusBadge status={o.status} />
                    </span>
                  </td>
                  <td>{o.hypothesis}</td>
                  <td>{o.basis}</td>
                  <td>{o.application}</td>
                  <td>{o.validation}</td>
                  <td>{o.priority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
