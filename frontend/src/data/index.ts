// Tüm içerik JSON dosyalarını tek noktadan, türlü olarak sunar.
// JSON dosyaları proje belgelerinden türetilmiştir; eşleme için bkz. frontend/CONTENT_MAPPING.md.

import brandJson from './brand.json';
import productsJson from './products.json';
import strategyJson from './strategy.json';
import contentJson from './content.json';
import calendarJson from './calendar.json';
import promptsJson from './prompts.json';
import qualityJson from './quality.json';
import storyJson from './story.json';
import mediaJson from './media-manifest.json';

import type {
  BrandData,
  ProductsData,
  StrategyData,
  ContentData,
  CalendarData,
  PromptsData,
  PromptItem,
  QualityData,
  StoryData,
  MediaManifest,
} from '../types';

export const brand = brandJson as unknown as BrandData;
export const products = productsJson as unknown as ProductsData;
export const strategy = strategyJson as unknown as StrategyData;
export const content = contentJson as unknown as ContentData;
export const calendar = calendarJson as unknown as CalendarData;
export const promptsData = promptsJson as unknown as PromptsData;
export const quality = qualityJson as unknown as QualityData;
export const story = storyJson as unknown as StoryData;
export const media = mediaJson as unknown as MediaManifest;

/* ---------- Prompt listesi: P-001…P-004 içerikten, P-005… prompts.json'dan ---------- */

const TEXT_STATUS = 'Metin üretildi';
const TEXT_MODE = 'Asistan oturumda doğrudan yazdı; ayrı araçta çalıştırılmadı';

const textPrompts: PromptItem[] = [
  ...content.posts.map<PromptItem>((post) => ({
    id: post.promptId,
    parentId: post.promptId,
    category: 'Sosyal medya metni (RTF)',
    title: `Gönderi ${post.number}: ${post.title}`,
    purpose: `${post.platform} · ${post.format} · ${post.goal}`,
    framework: 'RTF',
    status: TEXT_STATUS,
    executionMode: TEXT_MODE,
    sourceFile: `content/social-media/${post.number}-*.md`,
    text: post.rtf.join('\n'),
  })),
  {
    id: 'P-004',
    parentId: 'P-004',
    category: 'Blog (CO-STAR)',
    title: 'SEO blog yazısı: Sade Bir Cilt Bakım Rutini',
    purpose: 'Blog · SEO yazısı · Bilgilendirme ve arama trafiği',
    framework: 'CO-STAR',
    status: TEXT_STATUS,
    executionMode: TEXT_MODE,
    sourceFile: 'content/blog/minimal-skincare-routine.md',
    text: content.blog.costar.join('\n'),
  },
];

const textPromptsOrdered = [...textPrompts].sort((a, b) => a.id.localeCompare(b.id));

const rawPrompts: PromptItem[] = promptsData.prompts.map((p) => ({
  id: p.id,
  parentId: p.parentId ?? p.id,
  category: p.category,
  title: p.title,
  purpose: p.purpose,
  framework: p.framework,
  status: p.status,
  executionMode: p.executionMode,
  sourceFile: p.sourceFile,
  text: p.lines.join('\n'),
  negative: p.negative,
  notes: p.notes,
  aspect: p.aspect,
}));

export const allPrompts: PromptItem[] = [...textPromptsOrdered, ...rawPrompts];

export const promptCategories: string[] = promptsData.categories;

function blockBody(id: string): string {
  const block = promptsData.blocks.find((b) => b.id === id);
  return block ? block.lines.join('\n') : '';
}

/** Kopyalanacak tam metin: ortak stil ve negatif blok yer tutucuları açılır. */
export function composePrompt(p: PromptItem): string {
  const style = blockBody('style');
  const negativeBlock = blockBody('negative');
  let out = p.text.split('[STYLE BLOCK]').join(style);
  if (p.negative) {
    const neg = p.negative.split('[NEGATIVE BLOCK]').join(negativeBlock);
    out += `\n\nNEGATIVE: ${neg}`;
  }
  return out;
}

/** Karşılaştırma ve kopyalama için temel metin (negatif dahil, yer tutucular açılmamış). */
export function rawPromptText(p: PromptItem): string {
  return p.negative ? `${p.text}\n\nNEGATIVE: ${p.negative}` : p.text;
}

export function getPostById(id: string) {
  if (id === 'blog') return content.blog;
  return content.posts.find((p) => p.id === id) ?? null;
}

export const statusLabels: Record<string, string> = {
  verified: 'Doğrulandı',
  corrected: 'Düzeltmeyle doğrulandı',
  partial: 'Kısmen desteklendi',
  unverified: 'Doğrulanmadı',
  transferred: 'Aktarıldı',
  interpretation: 'Yorum',
  hypothesis: 'Hipotez',
  assumption: 'Varsayım',
  pending: 'Bekliyor',
  decision: 'Marka kararı',
  draft: 'Taslak',
};
