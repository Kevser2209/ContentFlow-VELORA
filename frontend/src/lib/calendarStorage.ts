import { isRecord } from './storage';

/** Takvim durum işaretleri: { "1": "draft", ... } */
export type CalendarStatusMap = Record<string, string>;

export function makeCalendarValidator(allowedStatuses: string[], days: number[]) {
  const allowed = new Set(allowedStatuses);
  const validDays = new Set(days.map(String));
  return (value: unknown): CalendarStatusMap | null => {
    if (!isRecord(value)) return null;
    const out: CalendarStatusMap = {};
    for (const [k, v] of Object.entries(value)) {
      if (validDays.has(k) && typeof v === 'string' && allowed.has(v)) out[k] = v;
    }
    return out;
  };
}
