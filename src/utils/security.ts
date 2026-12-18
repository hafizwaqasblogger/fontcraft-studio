const STORAGE_PREFIX = 'fontcraft_v1_';

export function safeStorageGet<T>(
  key: string,
  validator: (value: unknown) => value is T,
  fallback: T
): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return fallback;
    if (raw.length > 50_000) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validator(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function safeStorageSet<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const serialized = JSON.stringify(value);
    if (serialized.length > 50_000) return false;
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, serialized);
    return true;
  } catch {
    return false;
  }
}

export function isStringArray(
  maxItems: number,
  maxItemLen: number
): (value: unknown) => value is string[] {
  return (value: unknown): value is string[] => {
    if (!Array.isArray(value) || value.length > maxItems) return false;
    return value.every(
      (item) => typeof item === 'string' && item.length > 0 && item.length <= maxItemLen
    );
  };
}

export function isHistoryArray(
  value: unknown
): value is { id: string; text: string; styleName: string; copiedAt: number }[] {
  if (!Array.isArray(value) || value.length > 25) return false;
  return value.every(
    (entry) =>
      typeof entry === 'object' &&
      entry !== null &&
      typeof (entry as Record<string, unknown>).id === 'string' &&
      typeof (entry as Record<string, unknown>).text === 'string' &&
      ((entry as Record<string, unknown>).text as string).length <= 2500 &&
      typeof (entry as Record<string, unknown>).styleName === 'string' &&
      typeof (entry as Record<string, unknown>).copiedAt === 'number'
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text || typeof navigator === 'undefined') return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'sr-only';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
