/** Panoya kopyalar. Modern API yoksa eski yönteme düşer. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* eski yönteme düş */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function downloadFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
}

/* ---------- Renk kontrastı (WCAG 2.x) ---------- */

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function contrastVerdict(ratio: number): string {
  if (ratio >= 7) return 'AAA (normal metin)';
  if (ratio >= 4.5) return 'AA (normal metin)';
  if (ratio >= 3) return 'Yalnızca büyük metin';
  return 'Metin için yetersiz';
}

/* ---------- Satır farkı (prompt sürüm karşılaştırması) ---------- */

export interface DiffOp {
  type: 'same' | 'add' | 'del';
  text: string;
}

export function diffLines(a: string, b: string): DiffOp[] {
  const A = a.split('\n');
  const B = b.split('\n');
  const n = A.length;
  const m = B.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      ops.push({ type: 'same', text: A[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: 'del', text: A[i] });
      i += 1;
    } else {
      ops.push({ type: 'add', text: B[j] });
      j += 1;
    }
  }
  while (i < n) {
    ops.push({ type: 'del', text: A[i] });
    i += 1;
  }
  while (j < m) {
    ops.push({ type: 'add', text: B[j] });
    j += 1;
  }
  return ops;
}

/** Çok basit satır içi biçim: **kalın**, *italik* */
export interface InlineToken {
  type: 'text' | 'strong' | 'em';
  text: string;
}

export function tokenizeInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null = re.exec(input);
  while (match !== null) {
    if (match.index > last) tokens.push({ type: 'text', text: input.slice(last, match.index) });
    const raw = match[0];
    if (raw.startsWith('**')) tokens.push({ type: 'strong', text: raw.slice(2, -2) });
    else tokens.push({ type: 'em', text: raw.slice(1, -1) });
    last = match.index + raw.length;
    match = re.exec(input);
  }
  if (last < input.length) tokens.push({ type: 'text', text: input.slice(last) });
  return tokens;
}
