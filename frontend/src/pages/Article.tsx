import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { content } from '../data';
import { useDocumentTitle } from '../lib/hooks';
import { CopyButton, DashList, Inline, KeyValueList, Notice, Section } from '../components/ui';
import type { ArticleBlock, BlogPost, ReviewRow, SocialPost } from '../types';
import NotFound from './NotFound';

function reviewMark(v: boolean | null): string {
  if (v === true) return 'Evet';
  if (v === false) return 'Hayır';
  return 'Bekliyor';
}

function ReviewTable({ rows, caption }: { rows: ReviewRow[]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="table-ed min-w-[32rem]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Kontrol</th>
            <th scope="col">Öz değerlendirme (asistan)</th>
            <th scope="col">İnsan incelemesi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.check}>
              <td>{r.check}</td>
              <td>{reviewMark(r.self)}</td>
              <td>{r.human}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[0.85rem] text-muted">
        Öz değerlendirme, asistanın yazım sırasında yaptığı kontrolü gösterir ve insan incelemesinin yerine geçmez.
      </p>
    </div>
  );
}

function PromptBox({ title, id, lines }: { title: string; id: string; lines: string[] }) {
  const text = lines.join('\n');
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="display-sm">
          {title} <span className="font-mono text-[0.85rem] text-muted">{id}</span>
        </h3>
        <CopyButton text={text} label="Promptu kopyala" ariaLabel={`${id} promptunu kopyala`} />
      </div>
      <pre className="codeblock mt-4" tabIndex={0} aria-label={`${id} prompt metni (İngilizce)`}>
        {text}
      </pre>
    </div>
  );
}

function renderBlock(b: ArticleBlock, i: number, firstParagraphIndex: number) {
  switch (b.type) {
    case 'h2':
      return <h2 key={i}>{b.text}</h2>;
    case 'h3':
      return <h3 key={i}>{b.text}</h3>;
    case 'quote':
      return <blockquote key={i}>{b.text}</blockquote>;
    case 'note':
      return (
        <p key={i} className="border-l border-charcoal/40 pl-4 text-[0.95rem] italic text-muted">
          {b.text}
        </p>
      );
    case 'ul':
      return (
        <ul key={i}>
          {b.items.map((it, j) => (
            <li key={j}>
              <Inline text={it} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p key={i} className={i === firstParagraphIndex ? 'drop-cap' : undefined}>
          <Inline text={b.text} />
        </p>
      );
  }
}

function plainWords(blocks: ArticleBlock[]): number {
  const text = blocks
    .map((b) => (b.type === 'ul' ? b.items.join(' ') : b.text))
    .join(' ')
    .replace(/\*/g, '');
  return text.split(/\s+/).filter(Boolean).length;
}

/* ---------- Blog ---------- */
function BlogView({ blog }: { blog: BlogPost }) {
  const [reading, setReading] = useState(false);
  const firstP = blog.body.findIndex((b) => b.type === 'p');
  const words = useMemo(() => plainWords(blog.body), [blog.body]);

  return (
    <>
      <header className="container-ed pb-12 pt-10 md:pt-16">
        <Link to="/icerik-atolyesi" className="link-ed inline-flex items-center gap-2 text-[0.9rem]">
          <ArrowLeft size={15} aria-hidden="true" /> İçerik Atölyesi
        </Link>
        <p className="eyebrow mt-10">
          {blog.platform} · {blog.pillar} · Persona: {blog.persona}
        </p>
        <h1 className="display-lg mt-5 max-w-[60rem]">{blog.title}</h1>
        <p className="mt-6 text-[0.95rem]">
          <span className="tag tag-sand">{blog.status}</span>
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-quiet" aria-pressed={reading} onClick={() => setReading((r) => !r)}>
            {reading ? 'Okuma modundan çık' : 'Okuma modu'}
          </button>
          <span className="text-[0.88rem] text-muted">
            Arayüzün saydığı kelime: {words} (başlıklar dahil gövde; araçla doğrulanmış SEO sayımı değildir)
          </span>
        </div>
        <div className="rule mt-10" />
      </header>

      <div className="container-ed pb-20">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12">
          <article className={`col-span-12 ${reading ? 'lg:col-span-8 lg:col-start-3' : 'lg:col-span-7'}`} aria-label="Blog yazısı">
            <div className={`prose-ed ${reading ? '!max-w-none !text-[1.25rem]' : ''}`}>
              {blog.body.map((b, i) => renderBlock(b, i, firstP))}
            </div>
            <div className="mt-14">
              <Notice title="Bildirim">{blog.disclosure}</Notice>
            </div>
          </article>

          {!reading ? (
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-label="SEO üst verisi">
              <div className="lg:sticky lg:top-28">
                <h2 className="display-md">SEO üst verisi</h2>
                <div className="mt-5 space-y-5 text-[0.95rem]">
                  <div>
                    <p className="eyebrow !text-charcoal">SEO başlığı</p>
                    <p className="mt-1">{blog.seo.seoTitle}</p>
                    <div className="mt-2">
                      <CopyButton text={blog.seo.seoTitle} label="Başlığı kopyala" />
                    </div>
                  </div>
                  <div>
                    <p className="eyebrow !text-charcoal">Meta açıklaması</p>
                    <p className="mt-1">{blog.seo.metaDescription}</p>
                    <div className="mt-2">
                      <CopyButton text={blog.seo.metaDescription} label="Açıklamayı kopyala" />
                    </div>
                  </div>
                  <div>
                    <p className="eyebrow !text-charcoal">URL slug</p>
                    <p className="mt-1 font-mono text-[0.88rem]">{blog.seo.slug}</p>
                    <div className="mt-2">
                      <CopyButton text={blog.seo.slug} label="Slug'ı kopyala" />
                    </div>
                  </div>
                  <KeyValueList
                    items={[
                      { label: 'Ana anahtar kelime', value: blog.seo.primaryKeyword },
                      { label: 'İkincil anahtar kelimeler', value: blog.seo.secondaryKeywords.join(' · ') },
                      { label: 'Arama hacmi', value: blog.seo.searchVolume },
                      { label: 'Karakter kontrolü', value: blog.seo.charCheck },
                      { label: 'Kelime sayısı (belge)', value: blog.seo.wordCount },
                    ]}
                  />
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      </div>

      <Section sand label="Başlık yapısı ve SEO kontrol listesi">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="display-md">Başlık yapısı</h2>
            <pre className="codeblock mt-5 !bg-ivory" tabIndex={0} aria-label="Başlık hiyerarşisi">
              {blog.headingOutline.join('\n')}
            </pre>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <h2 className="display-md">SEO ve kalite kontrol listesi</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="table-ed min-w-[28rem]">
                <caption className="sr-only">SEO ve kalite kontrol durumları</caption>
                <thead>
                  <tr>
                    <th scope="col">Madde</th>
                    <th scope="col">Durum</th>
                  </tr>
                </thead>
                <tbody>
                  {blog.seoChecklist.map((c) => (
                    <tr key={c.item}>
                      <td>{c.item}</td>
                      <td>{c.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Prompt ve inceleme">
        <div className="grid grid-cols-12 gap-x-10 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <PromptBox title="CO-STAR promptu (İngilizce)" id="P-004" lines={blog.costar} />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h2 className="display-sm">Prompt kaydı</h2>
            <div className="mt-4">
              <KeyValueList items={blog.promptRecord} />
            </div>
            <p className="mt-4 text-[0.9rem]">
              <Link to="/prompt-laboratuvari#P-004" className="link-ed">
                Prompt Laboratuvarı’nda aç
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="display-md">Sorumlu yapay zekâ incelemesi</h2>
          <div className="mt-5">
            <ReviewTable rows={blog.review} caption="Blog yazısı sorumlu yapay zekâ incelemesi" />
          </div>
        </div>
      </Section>
    </>
  );
}

/* ---------- Sosyal medya gönderisi ---------- */
function PostView({ post }: { post: SocialPost }) {
  const caption = post.captionParagraphs.join('\n\n');
  const fullCopy = `${caption}\n\n${post.hashtags.join(' ')}`;

  return (
    <>
      <header className="container-ed pb-12 pt-10 md:pt-16">
        <Link to="/icerik-atolyesi" className="link-ed inline-flex items-center gap-2 text-[0.9rem]">
          <ArrowLeft size={15} aria-hidden="true" /> İçerik Atölyesi
        </Link>
        <div className="mt-10 grid grid-cols-12 gap-x-6">
          <p className="numeral col-span-12 md:col-span-2">{post.number}</p>
          <div className="col-span-12 md:col-span-10">
            <p className="eyebrow">
              {post.platform} · {post.format} · {post.pillar}
            </p>
            <h1 className="display-lg mt-4">{post.title}</h1>
            <p className="mt-6">
              <span className="tag tag-sand">{post.status}</span>
            </p>
          </div>
        </div>
        <div className="rule mt-10" />
      </header>

      <div className="container-ed pb-20">
        <div className="grid grid-cols-12 gap-x-10 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <p className="eyebrow">Kanca</p>
            <p className="lede mt-2">“{post.hook}”</p>

            {post.slides ? (
              <div className="mt-12">
                <h2 className="display-md">Slayt metinleri</h2>
                <ol className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25">
                  {post.slides.map((s) => (
                    <li key={s.slide} className="grid grid-cols-12 gap-x-3 py-3">
                      <span className="eyebrow col-span-3 !text-charcoal">{s.slide}</span>
                      <span className="col-span-9 font-display text-[1.3rem] text-olive">{s.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div className="mt-12">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="display-md">Açıklama (caption)</h2>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={caption} label="Açıklamayı kopyala" />
                  <CopyButton text={fullCopy} label="Hashtag ile kopyala" />
                </div>
              </div>
              <div className="mt-5 border-l border-olive pl-5">
                {post.captionParagraphs.map((p, i) => (
                  <p key={i} className="my-4 text-[1.05rem] leading-[1.8]">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-5 text-[0.95rem]">
                <span className="eyebrow !text-charcoal">Hashtag'ler</span> {post.hashtags.join(' ')}
              </p>
              <p className="mt-2 text-[0.95rem]">
                <span className="eyebrow !text-charcoal">CTA</span> {post.cta}
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h2 className="display-md">Künye</h2>
            <div className="mt-5">
              <KeyValueList
                items={[
                  { label: 'Persona', value: post.persona },
                  { label: 'Platform', value: post.platform },
                  { label: 'Format', value: post.format },
                  { label: 'Amaç', value: post.goal },
                  { label: 'Prompt', value: post.promptId },
                ]}
              />
            </div>

            <h2 className="display-md mt-14">Görsel yönü</h2>
            <div className="mt-5">
              <KeyValueList items={post.visual} />
            </div>
            {post.visualPromptRef.startsWith('P-') ? (
              <p className="mt-4 text-[0.9rem]">
                Planlanan görsel promptu:{' '}
                <Link to={`/prompt-laboratuvari#${post.visualPromptRef}`} className="link-ed">
                  {post.visualPromptRef}
                </Link>{' '}
                (ilk plan; gerçekte kullanılan prompt kayıtlı değil).
              </p>
            ) : null}
            <div className="mt-4">
              <Notice tone="outline" title="Medya durumu">
                Üretilmiş görseller, videolar ve ses{' '}
                <Link to="/kampanya-galerisi" className="link-ed">
                  Kampanya Galerisi
                </Link>
                {' '}sayfasındadır. Bu gönderi için hangi görselin kullanılacağı görsel yönü bölümündeki notlara göre belirlenir; hiçbir içerik yayımlanmamıştır.
              </Notice>
            </div>
          </div>
        </div>
      </div>

      <Section sand label="Alt metin taslakları">
        <h2 className="display-md">Alt metin taslakları</h2>
        <p className="mt-3 max-w-prose text-[0.95rem]">Alt metinler taslaktır; kullanılacak görsele göre doğrulanmalıdır. Mevcut görsellerin alt metinleri Kampanya Galerisi'ndedir.</p>
        <ul className="mt-6 divide-y divide-charcoal/25 border-y border-charcoal/30">
          {post.altTexts.map((a) => (
            <li key={a.slide} className="grid grid-cols-12 items-start gap-x-4 gap-y-2 py-4">
              <span className="eyebrow col-span-12 !text-charcoal sm:col-span-2">{a.slide}</span>
              <p className="col-span-12 sm:col-span-8">{a.text}</p>
              <div className="col-span-12 sm:col-span-2 sm:justify-self-end">
                <CopyButton text={a.text} label="Kopyala" ariaLabel={`${a.slide} alt metnini kopyala`} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Prompt ve inceleme">
        <div className="grid grid-cols-12 gap-x-10 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <PromptBox title="RTF promptu (İngilizce)" id={post.promptId} lines={post.rtf} />
            <p className="mt-4 text-[0.9rem]">
              <Link to={`/prompt-laboratuvari#${post.promptId}`} className="link-ed">
                Prompt Laboratuvarı’nda aç
              </Link>
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <h2 className="display-sm">Bildirimler</h2>
            <DashList className="mt-4" items={post.disclosures} />
          </div>
        </div>
        <div className="mt-16">
          <h2 className="display-md">Sorumlu yapay zekâ incelemesi</h2>
          <div className="mt-5">
            <ReviewTable rows={post.review} caption={`${post.title} sorumlu yapay zekâ incelemesi`} />
          </div>
        </div>
      </Section>
    </>
  );
}

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const blog = content.blog.slug === slug ? content.blog : null;
  const post = content.posts.find((p) => p.slug === slug) ?? null;
  useDocumentTitle(blog?.title ?? post?.title ?? 'İçerik bulunamadı');

  if (blog) return <BlogView blog={blog} />;
  if (post) return <PostView post={post} />;
  return <NotFound />;
}
