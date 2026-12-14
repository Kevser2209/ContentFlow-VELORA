import { isRecord } from './storage';

export interface UserVersion {
  id: string;
  promptId: string;
  label: string;
  text: string;
  note: string;
  createdAt: string;
}

export interface PromptLabState {
  versions: UserVersion[];
}

export const EMPTY_PROMPTLAB: PromptLabState = { versions: [] };

const MAX_VERSIONS = 200;
const MAX_TEXT = 30000;
const MAX_LABEL = 120;
const MAX_NOTE = 1000;

/** Kayıtlı veriyi güvenli biçimde ayıklar; bozuk kayıtlar atılır. */
export function validatePromptLab(value: unknown): PromptLabState | null {
  if (!isRecord(value) || !Array.isArray(value.versions)) return null;
  const versions: UserVersion[] = [];
  for (const raw of value.versions) {
    if (!isRecord(raw)) continue;
    const { id, promptId, label, text, note, createdAt } = raw;
    if (
      typeof id !== 'string' ||
      typeof promptId !== 'string' ||
      typeof label !== 'string' ||
      typeof text !== 'string' ||
      typeof createdAt !== 'string'
    ) {
      continue;
    }
    versions.push({
      id: id.slice(0, 80),
      promptId: promptId.slice(0, 40),
      label: label.slice(0, MAX_LABEL),
      text: text.slice(0, MAX_TEXT),
      note: typeof note === 'string' ? note.slice(0, MAX_NOTE) : '',
      createdAt,
    });
    if (versions.length >= MAX_VERSIONS) break;
  }
  return { versions };
}

export const PROMPTLAB_LIMITS = { MAX_VERSIONS, MAX_TEXT, MAX_LABEL, MAX_NOTE };
