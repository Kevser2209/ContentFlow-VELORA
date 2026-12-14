import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export const STORAGE_KEYS = {
  calendar: 'velora.calendar.status',
  checklist: 'velora.checklist',
  scores: 'velora.scores',
  promptlab: 'velora.promptlab',
  meta: 'velora.meta',
} as const;

export const SCHEMA_VERSION = 1;

export type Validator<T> = (value: unknown) => T | null;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** localStorage kullanılabilir mi? (Gizli mod / kota / politika engelleri için) */
export function storageAvailable(): boolean {
  try {
    const k = '__velora_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

/** Güvenli okuma: JSON bozuksa veya doğrulama başarısızsa yedek değeri döndürür. */
export function readStorage<T>(key: string, validate: Validator<T>, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    const cleaned = validate(parsed);
    return cleaned === null ? fallback : cleaned;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* yoksay */
  }
}

/**
 * LocalStorage ile kalıcı durum.
 * Varsayılan değerler yalnızca kullanıcı değişiklik yaptığında yazılır.
 */
export function useStoredState<T>(
  key: string,
  fallback: T,
  validate: Validator<T>,
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const [value, setValue] = useState<T>(() => readStorage(key, validate, fallback));
  const baseline = useRef<T>(value);

  useEffect(() => {
    if (value === baseline.current) return;
    writeStorage(key, value);
  }, [key, value]);

  const reset = useCallback(() => {
    removeStorage(key);
    baseline.current = fallback;
    setValue(fallback);
  }, [key, fallback]);

  return [value, setValue, reset];
}

/* ---------- Yedekleme: dışa / içe aktarma ---------- */

export interface BackupFile {
  app: 'velora-creative-studio';
  schemaVersion: number;
  exportedAt: string;
  data: Record<string, unknown>;
}

export function buildBackup(): BackupFile {
  const data: Record<string, unknown> = {};
  (Object.values(STORAGE_KEYS) as string[]).forEach((key) => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) data[key] = JSON.parse(raw);
    } catch {
      /* bozuk kayıtları yedeğe alma */
    }
  });
  return {
    app: 'velora-creative-studio',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function applyBackup(raw: unknown): { ok: boolean; message: string } {
  if (!isRecord(raw) || raw.app !== 'velora-creative-studio' || !isRecord(raw.data)) {
    return { ok: false, message: 'Dosya geçerli bir VELORA Creative Studio yedeği değil.' };
  }
  if (typeof raw.schemaVersion !== 'number' || raw.schemaVersion > SCHEMA_VERSION) {
    return { ok: false, message: 'Yedek dosyasının sürümü bu uygulamayla uyumlu değil.' };
  }
  const allowed = new Set<string>(Object.values(STORAGE_KEYS));
  let count = 0;
  for (const [key, value] of Object.entries(raw.data)) {
    if (!allowed.has(key)) continue;
    if (writeStorage(key, value)) count += 1;
  }
  return { ok: true, message: `${count} kayıt içe aktarıldı. Sayfa yenilenecek.` };
}

export function clearAllStored(): void {
  (Object.values(STORAGE_KEYS) as string[]).forEach(removeStorage);
}
