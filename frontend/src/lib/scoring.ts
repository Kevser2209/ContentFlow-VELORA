import { isRecord } from './storage';
import type { QualityData, RubricCriterion } from '../types';

/* ---------- Kayıt biçimi ---------- */
export interface Assessment {
  scores: Record<string, number>;
  notes: Record<string, string>;
  redLines: Record<string, boolean>;
  updatedAt: string | null;
}

export interface ScoresState {
  targets: Record<string, Assessment>;
}

export const EMPTY_SCORES: ScoresState = { targets: {} };

export function emptyAssessment(): Assessment {
  return { scores: {}, notes: {}, redLines: {}, updatedAt: null };
}

const MAX_NOTE = 2000;

/** Kayıtlı puanları güvenli biçimde ayıklar; bilinmeyen anahtar ve geçersiz değerler atılır. */
export function makeScoresValidator(quality: QualityData) {
  const criterionIds = new Set(quality.rubric.criteria.map((c) => c.id));
  const targetIds = new Set(quality.rubric.targets.map((t) => t.id));
  const redLineIds = new Set(quality.redLines.map((r) => r.id));

  return (value: unknown): ScoresState | null => {
    if (!isRecord(value) || !isRecord(value.targets)) return null;
    const out: ScoresState = { targets: {} };
    for (const [targetId, raw] of Object.entries(value.targets)) {
      if (!targetIds.has(targetId) || !isRecord(raw)) continue;
      const a = emptyAssessment();
      if (isRecord(raw.scores)) {
        for (const [k, v] of Object.entries(raw.scores)) {
          if (criterionIds.has(k) && typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4) a.scores[k] = v;
        }
      }
      if (isRecord(raw.notes)) {
        for (const [k, v] of Object.entries(raw.notes)) {
          if (criterionIds.has(k) && typeof v === 'string') a.notes[k] = v.slice(0, MAX_NOTE);
        }
      }
      if (isRecord(raw.redLines)) {
        for (const [k, v] of Object.entries(raw.redLines)) {
          if (redLineIds.has(k) && v === true) a.redLines[k] = true;
        }
      }
      a.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : null;
      out.targets[targetId] = a;
    }
    return out;
  };
}

export const NOTE_LIMIT = MAX_NOTE;

/* ---------- Hesaplama ---------- */
export interface IndexResult {
  scoredCount: number;
  totalCount: number;
  complete: boolean;
  /** Yalnızca tüm kriterler puanlandığında dolu. 0–100, bir ondalık. */
  total: number | null;
  contributions: { id: string; name: string; weight: number; score: number | null; points: number | null }[];
  weightSum: number;
}

/** Toplam = Σ (puan / 4 × ağırlık). Tüm kriterler puanlanmadan toplam hesaplanmaz. */
export function computeIndex(criteria: RubricCriterion[], scores: Record<string, number>): IndexResult {
  const weightSum = criteria.reduce((s, c) => s + c.weight, 0);
  const contributions = criteria.map((c) => {
    const score = typeof scores[c.id] === 'number' ? scores[c.id] : null;
    const points = score === null ? null : (score / 4) * c.weight;
    return { id: c.id, name: c.name, weight: c.weight, score, points };
  });
  const scoredCount = contributions.filter((c) => c.score !== null).length;
  const complete = scoredCount === criteria.length;
  const total = complete ? Math.round(contributions.reduce((s, c) => s + (c.points ?? 0), 0) * 10) / 10 : null;
  return { scoredCount, totalCount: criteria.length, complete, total, contributions, weightSum };
}

export interface FlagResult {
  flagged: boolean;
  reasons: string[];
}

/** Etik/doğruluk puanı ≤ 1 veya işaretlenmiş kırmızı çizgi varsa değerlendirme işaretlenir. */
export function computeFlags(quality: QualityData, a: Assessment): FlagResult {
  const reasons: string[] = [];
  quality.rubric.criteria
    .filter((c) => c.critical)
    .forEach((c) => {
      const s = a.scores[c.id];
      if (typeof s === 'number' && s <= 1) reasons.push(`“${c.name}” puanı ${s} (en fazla 1)`);
    });
  quality.redLines.forEach((r) => {
    if (a.redLines[r.id]) reasons.push(`Kırmızı çizgi işaretlendi: ${r.text}`);
  });
  return { flagged: reasons.length > 0, reasons };
}
