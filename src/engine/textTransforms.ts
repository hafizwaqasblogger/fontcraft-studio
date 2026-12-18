import type {
  CaseTransformMode,
  CodepointInfo,
  DecoratorFrame,
  FontStyleDefinition,
  ZalgoOptions,
} from '../types/font';
import { FONT_STYLES, ZALGO_BOTTOM, ZALGO_MID, ZALGO_TOP } from './unicodeMaps';

export const MAX_INPUT_LENGTH = 2000;
export const MAX_ZALGO_MARKS_PER_CHAR = 8;

export function sanitizeInputLength(input: string, maxChars = MAX_INPUT_LENGTH): string {
  const chars = Array.from(input);
  if (chars.length <= maxChars) {
    return input;
  }
  return chars.slice(0, maxChars).join('');
}

export function applyCaseTransform(text: string, mode: CaseTransformMode): string {
  if (!text || mode === 'original') return text;

  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      return text.replace(/\S+/g, (word) => {
        const chars = Array.from(word);
        if (chars.length === 0) return word;
        return chars[0].toUpperCase() + chars.slice(1).join('').toLowerCase();
      });
    case 'alternating': {
      let toggle = true;
      return Array.from(text)
        .map((ch) => {
          if (/[a-zA-Z]/.test(ch)) {
            const out = toggle ? ch.toUpperCase() : ch.toLowerCase();
            toggle = !toggle;
            return out;
          }
          return ch;
        })
        .join('');
    }
    case 'spaced':
      return text
        .split('\n')
        .map((line) => Array.from(line).join(' '))
        .join('\n');
    case 'reverse':
      return text
        .split('\n')
        .map((line) => Array.from(line).reverse().join(''))
        .join('\n');
    default:
      return text;
  }
}

function seededUnit(seed: number, index: number, salt: number): number {
  let t = (seed + index * 374761393 + salt * 668265263) >>> 0;
  t = (t ^ (t >>> 13)) * 1274126177;
  t = (t ^ (t >>> 16)) >>> 0;
  return t / 4294967296;
}

function applyZalgoToChar(
  ch: string,
  index: number,
  options: ZalgoOptions
): string {
  if (/\s/.test(ch)) return ch;

  const capPerZone =
    options.intensity === 1 ? 1 : options.intensity === 2 ? 2 : 3;
  const activeZones =
    (options.top ? 1 : 0) + (options.middle ? 1 : 0) + (options.bottom ? 1 : 0);
  if (activeZones === 0) return ch;

  let result = ch;
  let totalAdded = 0;

  const appendFromPool = (pool: string[], saltBase: number) => {
    const count = Math.min(
      capPerZone,
      1 + Math.floor(seededUnit(options.seed, index, saltBase) * capPerZone)
    );
    for (let k = 0; k < count; k++) {
      if (totalAdded >= MAX_ZALGO_MARKS_PER_CHAR) break;
      const pick = Math.floor(
        seededUnit(options.seed, index, saltBase + k + 17) * pool.length
      );
      result += pool[pick] ?? '';
      totalAdded++;
    }
  };

  if (options.top) appendFromPool(ZALGO_TOP, 11);
  if (options.middle) appendFromPool(ZALGO_MID, 29);
  if (options.bottom) appendFromPool(ZALGO_BOTTOM, 47);

  return result;
}

function toFullwidth(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.codePointAt(0);
      if (code === undefined) return ch;
      if (code === 0x20) return '\u3000';
      if (code >= 0x21 && code <= 0x7e) {
        return String.fromCodePoint(code - 0x21 + 0xff01);
      }
      return ch;
    })
    .join('');
}

export const DEFAULT_ZALGO_OPTIONS: ZalgoOptions = {
  intensity: 2,
  top: true,
  middle: false,
  bottom: true,
  seed: 42,
};

export function transformText(
  rawText: string,
  style: FontStyleDefinition,
  zalgoOpts: ZalgoOptions = DEFAULT_ZALGO_OPTIONS,
  customFrame: DecoratorFrame | null = null
): string {
  const safeText = sanitizeInputLength(rawText);
  if (!safeText) return '';

  let core = '';

  if (style.kind === 'fullwidth') {
    core = toFullwidth(safeText);
  } else if (style.kind === 'zalgo') {
    const effectiveOpts: ZalgoOptions =
      style.prefix === 'mild'
        ? { ...zalgoOpts, intensity: 1, middle: false }
        : style.prefix === 'chaotic'
          ? { ...zalgoOpts, intensity: 3, top: true, middle: true, bottom: true }
          : zalgoOpts;

    core = Array.from(safeText)
      .map((ch, idx) => applyZalgoToChar(ch, idx, effectiveOpts))
      .join('');

    if (customFrame) {
      return `${customFrame.left}${core}${customFrame.right}`;
    }
    return core;
  } else if (style.kind === 'combining') {
    const mark = style.combiningMark ?? '';
    core = Array.from(safeText)
      .map((ch) => (/\s/.test(ch) ? ch : `${ch}${mark}`))
      .join('');
  } else if (style.kind === 'reverse-map') {
    const map = style.map ?? {};
    core = safeText
      .split('\n')
      .map((line) =>
        Array.from(line)
          .reverse()
          .map((ch) => map[ch] ?? ch)
          .join('')
      )
      .join('\n');
  } else {
    const map = style.map ?? {};
    const mark = style.combiningMark ?? '';
    const joiner = style.joiner ?? '';

    if (joiner) {
      core = safeText
        .split('\n')
        .map((line) =>
          Array.from(line)
            .map((ch) => {
              const mapped = map[ch] ?? ch;
              return mark && !/\s/.test(ch) ? `${mapped}${mark}` : mapped;
            })
            .join(joiner)
        )
        .join('\n');
    } else {
      core = Array.from(safeText)
        .map((ch) => {
          const mapped = map[ch] ?? ch;
          return mark && !/\s/.test(ch) ? `${mapped}${mark}` : mapped;
        })
        .join('');
    }
  }

  const styledPrefix = style.prefix ?? '';
  const styledSuffix = style.suffix ?? '';
  const withStyleFrame = `${styledPrefix}${core}${styledSuffix}`;

  if (customFrame) {
    return `${customFrame.left}${withStyleFrame}${customFrame.right}`;
  }

  return withStyleFrame;
}

let cachedReverseMap: Map<string, string> | null = null;

function getReversePlainMap(): Map<string, string> {
  if (cachedReverseMap) return cachedReverseMap;
  const rev = new Map<string, string>();
  for (const style of FONT_STYLES) {
    if (!style.map || style.kind === 'reverse-map') continue;
    for (const [ascii, fancy] of Object.entries(style.map)) {
      if (fancy !== ascii && !rev.has(fancy)) {
        rev.set(fancy, ascii);
      }
    }
  }
  cachedReverseMap = rev;
  return rev;
}

export function normalizeFancyToPlain(text: string): string {
  const safe = sanitizeInputLength(text);
  const withoutCombining = safe.replace(/[\u0300-\u036f]/g, '');
  const revMap = getReversePlainMap();
  const mapped = Array.from(withoutCombining)
    .map((ch) => {
      if (ch === '\u3000') return ' ';
      if (ch === '\u200A') return '';
      return revMap.get(ch) ?? ch;
    })
    .join('');

  return mapped.normalize('NFKC');
}

export function countGraphemes(text: string): number {
  if (!text) return 0;
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    let count = 0;
    for (const _ of segmenter.segment(text)) {
      count++;
    }
    return count;
  }
  return Array.from(text).length;
}

function getUnicodeBlockHint(cp: number): string {
  if (cp >= 0x0000 && cp <= 0x007f) return 'Basic Latin (ASCII)';
  if (cp >= 0x0080 && cp <= 0x024f) return 'Latin Extended';
  if (cp >= 0x0250 && cp <= 0x02af) return 'IPA Extensions (Small Caps)';
  if (cp >= 0x0300 && cp <= 0x036f) return 'Combining Diacritical Marks';
  if (cp >= 0x1d00 && cp <= 0x1d7f) return 'Phonetic Extensions (Small Caps / Sub)';
  if (cp >= 0x2070 && cp <= 0x209f) return 'Superscripts and Subscripts';
  if (cp >= 0x2100 && cp <= 0x214f) return 'Letterlike Symbols';
  if (cp >= 0x2460 && cp <= 0x24ff) return 'Enclosed Alphanumerics';
  if (cp >= 0x3000 && cp <= 0x303f) return 'CJK Symbols and Punctuation';
  if (cp >= 0xff00 && cp <= 0xffef) return 'Halfwidth and Fullwidth Forms';
  if (cp >= 0x1d400 && cp <= 0x1d7ff) return 'Mathematical Alphanumeric Symbols';
  if (cp >= 0x1f100 && cp <= 0x1f1ff) return 'Enclosed Alphanumeric Supplement';
  return 'Unicode Symbol / Other Block';
}

export function inspectUnicode(text: string, limit = 64): CodepointInfo[] {
  const chars = Array.from(text).slice(0, limit);
  return chars.map((ch) => {
    const cp = ch.codePointAt(0) ?? 0;
    return {
      char: ch,
      codepoint: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
      utf16Units: ch.length,
      categoryHint: getUnicodeBlockHint(cp),
    };
  });
}
