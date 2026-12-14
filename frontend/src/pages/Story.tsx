import { story } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { Reveal } from '../components/Reveal';
import { DashList, KeyValueList, Notice, PageHero, Section, SectionHeading } from '../components/ui';

const STATE_LABEL: Record<string, string> = {
  done: 'Tamam',
  partial: 'Kısmi',
  pending: 'Bekliyor',
};

const ANCHORS = [
  { id: 'teslimatlar', label: 'Zorunlu teslimatlar' },
  { id: 'fazlar', label: 'Çalışma fazları' },
  { id: 'yz-kaydi', label: 'Yapay zekâ kaydı' },
  { id: 'is-akisi', label: 'İş akışı' },
  { id: 'sinirlar', label: 'Sınırlamalar' },
  { id: 'bildirim', label: 'Bildirim' },
];

export default function Story() {
  useDocumentTitle('Proje Hikâyesi');

  const { official } = story;
  const mandatory = official.mandatory;
  const total = mandatory.length;
  const presentCount = mandatory.filter((m) => m.evidence === 'present').length;
  const partialCount = mandatory.filter((m) => m.evidence === 'partial').length;
  const missingCount = mandatory.filter((m) => m.evidence === 'missing').length;
  const approvedCount = mandatory.filter((m) => m.approval === 'approved').length;
  const stageState = (ids: string[]) => {
    const items = ids.map((id) => mandatory.find((m) => m.id === id)).filter((m) => m !== undefined);
    if (items.some((m) => m.evidence === 'missing')) return 'missing' as const;
    if (items.every((m) => m.evidence === 'present')) return 'present' as const;
    return 'partial' as const;
  };
  const OPTIONAL_LABEL: Record<string, string> = { done: 'Yapıldı', partial: 'Kısmen', notdone: 'Yapılmadı' };

  return (
    <>
      <PageHero
        number="09"
        eyebrow="Proje Hikâyesi"
        title="Ne yapıldı, ne yapılmadı"
        intro={story.purpose}
      >
        <nav aria-label="Bu sayfadaki bölümler" className="flex flex-wrap gap-2">
          {ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="chip">
              {a.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 max-w-[48rem]">
          <Notice title="Bildirim">{story.disclosure}</Notice>
        </div>
      </PageHero>

      {/* Resmî zorunlu teslimatlar */}
      <Section sand id="teslimatlar" label="Zorunlu teslimatlar" className="!pt-4">
        <SectionHeading
          number="01"
          eyebrow="Resmî gereksinimler"
          title={`Zorunlu teslimatlar: ${total} kalemde ${presentCount} tam kanıt, ${partialCount} kısmi, ${missingCount} eksik`}
          intro={official.intro}
        />

        <dl className="mt-10 grid grid-cols-2 gap-px border border-charcoal/30 bg-charcoal/25 md:grid-cols-4">
          {[
            ['Üretim kanıtı (tam)', `${presentCount} / ${total}`],
            ['Kısmi / eksik', `${partialCount} / ${missingCount}`],
            ['İnsan onayı', `${approvedCount} / ${total}`],
            ['Kamuya yayın', 'Gerekmez'],
          ].map(([k, v]) => (
            <div key={k} className="bg-ivory p-5">
              <dt className="eyebrow">{k}</dt>
              <dd className="display-md mt-2">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-[48rem] text-[0.9rem] text-muted">
          Üç ayrı kavram: <strong>üretim</strong> (dosya var), <strong>insan onayı</strong> (biri inceleyip onayladı) ve{' '}
          <strong>kamuya yayın</strong> (bir kanalda yayımlandı; bu eğitim projesinde gerekmez ve yapılmadı). Kontrol tarihi: {official.verifiedOn}.
        </p>

        <h3 className="display-md mt-14">Dört zorunlu aşama</h3>
        <ol className="mt-5 divide-y divide-charcoal/25 border-y border-charcoal/30">
          {official.stages.map((st) => {
            const state = stageState(st.itemIds);
            return (
              <li key={st.id} className="grid grid-cols-12 gap-x-4 gap-y-1 py-4">
                <span className="col-span-12 sm:col-span-2">
                  <span className={`tag ${state === 'present' ? 'tag-solid' : ''}`}>{official.evidenceLabels[state]}</span>
                </span>
                <span className="col-span-12 font-semibold sm:col-span-4">{st.title}</span>
                <span className="col-span-12 sm:col-span-6">{st.note}</span>
              </li>
            );
          })}
        </ol>

        <h3 className="display-md mt-14">Resmî teslimat kalemleri</h3>
        <ul className="mt-5 divide-y divide-charcoal/25 border-y border-charcoal/30">
          {mandatory.map((m) => (
            <li key={m.id} className="grid grid-cols-12 gap-x-4 gap-y-2 py-5">
              <div className="col-span-12 flex flex-wrap gap-2 sm:col-span-3">
                <span className={`tag ${m.evidence === 'present' ? 'tag-solid' : ''}`}>
                  Kanıt: {official.evidenceLabels[m.evidence]}
                </span>
                <span className="tag">İnsan onayı: {m.approval === 'approved' ? 'Var' : 'Bekliyor'}</span>
                <span className="tag">Kamuya yayın: {m.published ? 'Yayımlandı' : 'Gerekmez, yapılmadı'}</span>
              </div>
              <div className="col-span-12 sm:col-span-9">
                <p className="text-[0.78rem] uppercase tracking-[0.12em] text-muted">{m.deliverable}</p>
                <p className="font-semibold">{m.text}</p>
                <p className="mt-1 text-[0.88rem] text-muted">Kanıt: {m.evidenceDetail}</p>
                <p className="mt-2">{m.note}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="display-md mt-14">İsteğe bağlı ve zorunlu olmayan çalışmalar</h3>
        <p className="mt-3 max-w-[48rem]">
          Aşağıdakiler resmî olarak zorunlu değildir; yapılmamış olmaları zorunlu teslimat durumunu etkilemez. Yine de gerçek durumları gizlenmeden yazılmıştır.
        </p>
        <ul className="mt-5 divide-y divide-charcoal/25 border-y border-charcoal/30">
          {official.optional.map((o) => (
            <li key={o.text} className="grid grid-cols-12 gap-x-4 gap-y-1 py-4">
              <span className="col-span-12 sm:col-span-2">
                <span className={`tag ${o.state === 'done' ? 'tag-solid' : ''}`}>{OPTIONAL_LABEL[o.state]}</span>
              </span>
              <span className="col-span-12 font-semibold sm:col-span-5">{o.text}</span>
              <span className="col-span-12 sm:col-span-5">{o.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Fazlar */}
      <Section id="fazlar" label="Çalışma fazları">
        <SectionHeading
          number="02"
          eyebrow="Çalışma fazları"
          title="Sekiz iç faz ve ön yüz uzantısı"
          intro="Bunlar çalışmanın iç sıralamasıdır; resmî dört aşamayla birebir örtüşmez. Resmî durum yukarıdaki bölümde verilir."
        />
        <ol className="mt-12 divide-y divide-charcoal/20 border-y border-charcoal/25">
          {story.phases.map((p) => (
            <li key={p.id}>
              <Reveal>
                <div className="grid grid-cols-12 gap-x-6 gap-y-2 py-7">
                  <span className="numeral col-span-3 md:col-span-1">{p.id}</span>
                  <h3 className="display-md col-span-9 md:col-span-4">{p.title}</h3>
                  <p className="col-span-12 md:col-span-4">{p.outputs}</p>
                  <div className="col-span-12 md:col-span-3">
                    <p className="font-semibold">{p.status}</p>
                    {p.note ? <p className="mt-1 text-[0.88rem] text-muted">{p.note}</p> : null}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Yapay zekâ kaydı */}
      <Section id="yz-kaydi" label="Yapay zekâ kullanım kaydı">
        <SectionHeading number="03" eyebrow="Yapay zekâ kullanım kaydı" title="Yalnızca gerçekten yapılan kullanım" />
        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-md">Kayıtlar</h3>
            <div className="mt-5 divide-y divide-charcoal/25 border-y border-charcoal/30">
              {story.aiLog.map((l) => (
                <details key={l.id} className="group py-4">
                  <summary className="cursor-pointer">
                    <span className="grid grid-cols-12 items-baseline gap-x-3">
                      <span className="col-span-3 font-mono text-[0.9rem] sm:col-span-2">{l.id}</span>
                      <span className="col-span-9 font-display text-[1.25rem] text-olive sm:col-span-7">{l.phase}</span>
                      <span className="col-span-12 text-[0.85rem] text-muted sm:col-span-3 sm:text-right">{l.date}</span>
                    </span>
                  </summary>
                  <div className="mt-4">
                    <KeyValueList
                      items={[
                        { label: 'Araç', value: l.tool },
                        { label: 'Amaç', value: l.purpose },
                        { label: 'Girdi', value: l.input },
                        { label: 'Çıktı', value: l.output },
                        { label: 'Üretilen medya', value: l.media },
                        { label: 'Doğrulama', value: l.verification },
                        { label: 'Riskler', value: l.risks },
                      ]}
                    />
                  </div>
                </details>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h3 className="display-md">Özet</h3>
            <table className="table-ed mt-5">
              <caption className="sr-only">Çıktı türüne göre yapay zekâ üretim özeti</caption>
              <thead>
                <tr>
                  <th scope="col">Çıktı türü</th>
                  <th scope="col">Üretildi mi?</th>
                </tr>
              </thead>
              <tbody>
                {story.aiSummary.map((a) => (
                  <tr key={a.type}>
                    <td>{a.type}</td>
                    <td>{a.produced}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="display-md mt-14">Araç envanteri</h3>
            <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {story.tools.map((t) => (
                <li key={t.tool} className="py-3">
                  <p className="font-semibold">{t.tool}</p>
                  <p className="text-[0.92rem]">{t.purpose} · {t.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* İş akışı */}
      <Section dark="olive" id="is-akisi" label="İş akışı">
        <SectionHeading number="04" eyebrow="İş akışı" title="Fikirden teslime sekiz adım" />
        <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          {story.workflow.map((w) => (
            <li key={w.step} className="rule pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="numeral !text-[2rem]">{w.step}</span>
                <span className="eyebrow">{STATE_LABEL[w.state] ?? w.state}</span>
              </div>
              <h3 className="display-sm mt-2">{w.title}</h3>
              <p className="mt-2">{w.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Sınırlamalar */}
      <Section id="sinirlar" label="Sınırlamalar ve sapmalar">
        <SectionHeading number="05" eyebrow="Sınırlamalar" title="Bildiğimiz sınırlar" />
        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Sınırlamalar</h3>
            <DashList className="mt-5" items={story.limitations} />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Sapma kaydı</h3>
            <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
              {story.deviations.map((d) => (
                <li key={d.issue} className="py-4">
                  <p className="eyebrow">{d.date}</p>
                  <p className="mt-1 font-semibold">{d.issue}</p>
                  <p className="mt-1">{d.resolution}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Bildirim */}
      <Section sand id="bildirim" label="Bildirim ve ilkeler">
        <SectionHeading number="06" eyebrow="Bildirim ve ilkeler" title="Şeffaflık ilkeleri" />
        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">İlkeler</h3>
            <ol className="mt-5 space-y-3">
              {story.principles.map((p, i) => (
                <li key={p} className="grid grid-cols-12 gap-x-3">
                  <span className="numeral col-span-2 !text-[1.6rem]">{i + 1}</span>
                  <span className="col-span-10">{p}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <h3 className="display-md">Proje kısıtları</h3>
            <DashList className="mt-5" items={story.constraints} />
          </div>
        </div>
      </Section>
    </>
  );
}
