// VELORA Creative Studio — veri türleri.
// İçerik JSON dosyaları proje belgelerinden türetilmiştir (bkz. frontend/CONTENT_MAPPING.md).

export type InfoStatus =
  | 'verified' // 🟢 Doğrulandı (resmî kaynakta ChatGPT teyitli marka beyanı veya proje belgesinde doğrulanmış)
  | 'corrected' // 🟢✏️ Düzeltmeyle doğrulandı
  | 'partial' // 🟡 Kısmen desteklendi
  | 'unverified' // ⚠️ Kaynakla doğrulanamadı
  | 'transferred' // 🟠 Aktarıldı (kullanıcı tarafından sağlandı, bu projede doğrudan doğrulanmadı)
  | 'interpretation' // 💭 Yorum
  | 'hypothesis' // 🧪 Hipotez
  | 'assumption' // 🟡 Varsayım
  | 'pending' // ⏳ Araştırma / doğrulama bekliyor
  | 'decision' // Proje kararı (marka kararı)
  | 'draft'; // Taslak

export interface LabelValue {
  label: string;
  value: string;
}

/* ---------- Marka ---------- */
export interface PaletteColor {
  id: string;
  name: string;
  hex: string;
  role: string;
  character: string;
  ratio: string;
  usage: string;
  textOn: 'light' | 'dark';
}

export interface VoiceAttribute {
  name: string;
  meaning: string;
  looksLike: string;
  avoid: string;
}

export interface BeforeAfter {
  before: string;
  after: string;
}

export interface BrandData {
  source: string;
  name: string;
  slogan: string;
  sloganEn: string;
  positioning: string;
  disclosure: string;
  statusNote: string;
  identity: LabelValue[];
  vision: string;
  mission: string;
  essence: string;
  promise: string;
  personality: { name: string; meaning: string; avoid: string }[];
  values: { name: string; text: string }[];
  palette: PaletteColor[];
  paletteCombos: { use: string; background: string; foreground: string }[];
  paletteAvoid: string[];
  contrastNote: string;
  contrastPairs: { foreground: string; background: string; note: string }[];
  typographyInterface: { role: string; family: string; note: string }[];
  typographyBrand: { role: string; direction: string; candidates: string }[];
  typographyRules: string[];
  typographyLicenseNote: string;
  logoDirection: LabelValue[];
  logoOriginality: string[];
  logoStatus: string;
  visualPrinciples: { name: string; text: string }[];
  packagingCommon: LabelValue[];
  photography: LabelValue[];
  formats: { format: string; ratio: string; guide: string }[];
  originalityChecklist: string[];
  voice: {
    essence: string;
    formula: string;
    attributes: VoiceAttribute[];
    rules: string[];
    approved: { category: string; words: string }[];
    prohibited: { category: string; examples: string; reason: string }[];
    toneExamples: { situation: string; example: string }[];
    ctaApproved: { goal: string; examples: string }[];
    ctaProhibited: string[];
    channels: { channel: string; tone: string; format: string }[];
    beforeAfter: BeforeAfter[];
  };
}

/* ---------- Ürünler ---------- */
export interface Product {
  id: string;
  number: string;
  name: string;
  category: string;
  role: string;
  sensory: string;
  accentName: string;
  accentHex: string;
  textOn: 'light' | 'dark';
  form: string;
  bodyAndCap: string;
  angle: string;
  sampleMessage: string;
  ingredient: string;
  claim: string;
  extraNote?: string;
}

export interface ProductsData {
  source: string;
  disclaimer: string;
  approach: string;
  ritualFlow: { step: number; product: string; role: string }[];
  ritualNote: string;
  products: Product[];
  common: LabelValue[];
  prohibitedPhrases: { phrase: string; reason: string }[];
  pendingTasks: { text: string; done: boolean }[];
}

/* ---------- Strateji ---------- */
export interface Observation {
  id: string;
  text: string;
  source: string;
  status: InfoStatus;
  evidence?: string;
}

export interface Competitor {
  id: string;
  name: string;
  observations: Observation[];
  voice: string[];
  interpretation: string[];
  limits: string[];
  opportunities: string[];
  pending: string[];
}

export interface SourceItem {
  id: string;
  brand: string;
  title: string;
  url: string;
  type: string;
  researchedBy: string;
  accessedOn: string;
  directlyInspected: boolean;
  evidence: string;
  status: InfoStatus;
}

export interface Persona {
  id: string;
  name: string;
  title: string;
  age: string;
  job: string;
  city: string;
  lifestyle: string;
  motivations: string[];
  needs: string[];
  behavior: string[];
  pains: string[];
  channels: string[];
  tone: string;
  opportunity: string;
  note?: string;
}

export interface SwotItem {
  id: string;
  text: string;
  basis: string;
  status: InfoStatus;
}

export interface Pillar {
  id: string;
  number: string;
  name: string;
  nameOriginal: string;
  share: number;
  value: string;
  personas: string;
  purpose: string;
  message: string;
  topics: string[];
  formats: string[];
  tone: string;
  hook: string;
  kpi: string;
  limit: string;
}

export interface Channel {
  id: string;
  name: string;
  role: string;
  funnel: string;
  persona: string;
  formats: string;
  frequency: string;
  notes: string[];
  metrics: string;
}

export interface Opportunity {
  id: string;
  name: string;
  hypothesis: string;
  basis: string;
  application: string;
  validation: string;
  priority: string;
  status: InfoStatus;
}

export interface StrategySummary {
  source: string;
  status: string;
  brand: LabelValue[];
  wwwh: {
    key: 'WHY' | 'WHO' | 'WHAT' | 'HOW';
    question: string;
    items: { label: string; text: string; status?: InfoStatus; statusLabel?: string }[];
  }[];
  limits: string;
  competitorContext: string;
  openItems: string[];
}

export interface VoiceOnePager {
  source: string;
  status: string;
  essence: string;
  formula: string;
  traits: string[];
  rules: string[];
  preferred: string;
  never: string[];
  ctas: string[];
  ctaNote: string;
  channelNote: string;
  beforeAfter: { before: string; after: string }[];
  preflight: string[];
}

export interface StrategyData {
  source: string;
  summary: StrategySummary;
  voiceOnePager: VoiceOnePager;
  positioning: {
    statement: string;
    status: InfoStatus;
    frame: LabelValue[];
    pillars: { name: string; text: string; value: string }[];
    hypotheses: string[];
    hierarchy: { main: string; supporting: string[]; proofNote: string };
    voicePosition: { axis: string; position: string }[];
    risks: { risk: string; text: string; mitigation: string }[];
  };
  competitorLimits: string[];
  competitorReview: { title: string; items: string[]; veloraVoice: string[]; voiceNote: string };
  competitors: Competitor[];
  commonTakeaways: string[];
  sources: SourceItem[];
  sourcesNote: string;
  personas: Persona[];
  personaDisclaimer: string;
  swot: {
    strengths: SwotItem[];
    weaknesses: SwotItem[];
    opportunities: SwotItem[];
    threats: SwotItem[];
  };
  swotNote: string;
  pillars: Pillar[];
  pillarNote: string;
  channels: Channel[];
  channelNote: string;
  opportunities: Opportunity[];
  opportunitiesNote: string;
}

/* ---------- İçerik ---------- */
export type ArticleBlock =
  | { type: 'h2' | 'h3' | 'p' | 'quote' | 'note'; text: string }
  | { type: 'ul'; items: string[] };

export interface ReviewRow {
  check: string;
  self: boolean | null;
  human: string;
}

export interface BlogPost {
  id: 'blog';
  slug: string;
  title: string;
  status: string;
  pillar: string;
  persona: string;
  platform: string;
  seo: {
    seoTitle: string;
    metaDescription: string;
    slug: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
    searchVolume: string;
    charCheck: string;
    wordCount: string;
  };
  headingOutline: string[];
  body: ArticleBlock[];
  disclosure: string;
  costar: string[];
  promptRecord: LabelValue[];
  seoChecklist: { item: string; status: string }[];
  review: ReviewRow[];
}

export interface SocialPost {
  id: string;
  slug: string;
  number: string;
  title: string;
  promptId: string;
  status: string;
  persona: string;
  platform: string;
  format: string;
  pillar: string;
  goal: string;
  hook: string;
  slides?: { slide: string; text: string }[];
  captionParagraphs: string[];
  cta: string;
  hashtags: string[];
  visual: LabelValue[];
  visualPromptRef: string;
  altTexts: { slide: string; text: string }[];
  rtf: string[];
  review: ReviewRow[];
  disclosures: string[];
}

export interface ContentData {
  source: string;
  blog: BlogPost;
  posts: SocialPost[];
}

/* ---------- Takvim ---------- */
export interface CalendarEntry {
  day: number;
  pillar: string;
  persona: string;
  platform: string;
  format: string;
  topic: string;
  objective: string;
  cta: string;
  visual: string;
  kpi: string;
  documentStatus: string;
  defaultStatus: string;
  contentRef: string | null;
  contentNote?: string;
}

export interface CalendarData {
  source: string;
  notice: string;
  kpiNote: string;
  statusOptions: { id: string; label: string; hint: string }[];
  entries: CalendarEntry[];
  distribution: { pillar: string; days: string; count: number; actual: string; target: string }[];
  distributionNote: string;
  platforms: { platform: string; count: string }[];
  preChecks: string[];
}

/* ---------- Prompt ---------- */
export interface PromptItem {
  id: string;
  parentId: string;
  category: string;
  title: string;
  purpose: string;
  framework: string;
  status: string;
  executionMode: string;
  sourceFile: string;
  text: string;
  negative?: string;
  notes?: string[];
  aspect?: string;
}

export interface RawPrompt {
  id: string;
  parentId?: string;
  category: string;
  title: string;
  purpose: string;
  framework: string;
  status: string;
  executionMode: string;
  sourceFile: string;
  lines: string[];
  negative?: string;
  notes?: string[];
  aspect?: string;
}

export interface PromptBlock {
  id: string;
  title: string;
  lines: string[];
}

export interface PromptsData {
  source: string;
  notice: string;
  categories: string[];
  blocks: PromptBlock[];
  prompts: RawPrompt[];
  unwritten: string;
}

/* ---------- Kalite ---------- */
export interface ChecklistItem {
  id: string;
  text: string;
  docChecked: boolean;
}

export interface ChecklistSection {
  id: string;
  title: string;
  note?: string;
  items: ChecklistItem[];
}

export interface RubricCriterion {
  id: string;
  name: string;
  weight: number;
  explanation: string;
  lookFor: string[];
  source: string;
  critical?: boolean;
}

export interface QualityData {
  source: string;
  notice: string;
  checklist: ChecklistSection[];
  outputReviews: { output: string; self: string; human: string; note: string }[];
  mediaReviews: { output: string; note: string }[];
  finalApproval: { item: string; status: string }[];
  redLines: { id: string; text: string }[];
  rubric: {
    disclosure: string;
    scaleLabels: { score: number; label: string; description: string }[];
    criteria: RubricCriterion[];
    targets: { id: string; label: string; note: string }[];
    flagRule: string;
  };
}

/* ---------- Hikâye ---------- */
export type EvidenceState = 'present' | 'partial' | 'missing';
export interface StoryMandatoryItem {
  id: string;
  deliverable: string;
  text: string;
  evidence: EvidenceState;
  evidenceDetail: string;
  approval: 'pending' | 'approved';
  published: boolean;
  note: string;
}
export interface StoryOfficial {
  intro: string;
  verifiedOn: string;
  evidenceLabels: Record<EvidenceState, string>;
  stages: { id: string; title: string; itemIds: string[]; note: string }[];
  mandatory: StoryMandatoryItem[];
  optional: { text: string; state: 'done' | 'partial' | 'notdone'; note: string }[];
}
export interface StoryData {
  source: string;
  disclosure: string;
  purpose: string;
  phases: { id: string; title: string; outputs: string; status: string; note?: string }[];
  official: StoryOfficial;
  aiLog: {
    id: string;
    date: string;
    phase: string;
    tool: string;
    purpose: string;
    input: string;
    output: string;
    media: string;
    verification: string;
    risks: string;
  }[];
  aiSummary: { type: string; produced: string }[];
  tools: { tool: string; purpose: string; status: string }[];
  workflow: { step: string; title: string; text: string; state: string }[];
  limitations: string[];
  deviations: { date: string; issue: string; resolution: string }[];
  principles: string[];
  constraints: string[];
}

/* ---------- Medya ---------- */
export type MediaKind = 'image' | 'video' | 'audio';

export interface MediaItem {
  id: string;
  kind: MediaKind;
  group: string;
  role: 'featured' | 'collection' | 'product' | 'voice' | 'logo';
  title: string;
  promptRef: string;
  plannedFile: string;
  status: 'pending' | 'available';
  src: string | null;
  poster: string | null;
  alt: string;
  caption: string;
  transcript: string | null;
  tool: string | null;
  createdAt: string | null;
  /** "genişlik:yükseklik" biçiminde gerçek dosya oranı; ses için "—". */
  aspect: string;
  file: string;
  format: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  durationSec: number | null;
  checked: string;
}

export interface MediaGap {
  id: string;
  title: string;
  note: string;
}

export interface MediaManifest {
  notice: string;
  disclosure: string;
  provenanceNote: string;
  reportedProduction: { output: string; tool: string; detail: string }[];
  howToAdd: string[];
  items: MediaItem[];
  gaps: MediaGap[];
}
