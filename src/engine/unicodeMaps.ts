import type { FontStyleDefinition } from '../types/font';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function buildRangeMap(options: {
  upperStart?: number;
  lowerStart?: number;
  digitStart?: number;
  exceptions?: Record<string, number>;
  mirrorLowerToUpper?: boolean;
}): Record<string, string> {
  const map: Record<string, string> = {};
  const { upperStart, lowerStart, digitStart, exceptions = {}, mirrorLowerToUpper = false } = options;

  if (upperStart !== undefined) {
    for (let i = 0; i < UPPER.length; i++) {
      const ch = UPPER[i];
      const cp = exceptions[ch] ?? upperStart + i;
      map[ch] = String.fromCodePoint(cp);
    }
  }

  if (lowerStart !== undefined) {
    for (let i = 0; i < LOWER.length; i++) {
      const ch = LOWER[i];
      const cp = exceptions[ch] ?? lowerStart + i;
      map[ch] = String.fromCodePoint(cp);
    }
  } else if (mirrorLowerToUpper && upperStart !== undefined) {
    for (let i = 0; i < LOWER.length; i++) {
      const ch = LOWER[i];
      const up = UPPER[i];
      const cp = exceptions[ch] ?? exceptions[up] ?? upperStart + i;
      map[ch] = String.fromCodePoint(cp);
    }
  }

  if (digitStart !== undefined) {
    for (let i = 0; i < DIGITS.length; i++) {
      const ch = DIGITS[i];
      const cp = exceptions[ch] ?? digitStart + i;
      map[ch] = String.fromCodePoint(cp);
    }
  }

  return map;
}

function buildCustomMap(
  upperChars: string[],
  lowerChars?: string[],
  digitChars?: string[]
): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 0; i < UPPER.length; i++) {
    if (upperChars[i]) map[UPPER[i]] = upperChars[i];
  }
  const lowerSrc = lowerChars ?? upperChars;
  for (let i = 0; i < LOWER.length; i++) {
    if (lowerSrc[i]) map[LOWER[i]] = lowerSrc[i];
  }
  if (digitChars) {
    for (let i = 0; i < DIGITS.length; i++) {
      if (digitChars[i]) map[DIGITS[i]] = digitChars[i];
    }
  }
  return map;
}

// Verified Mathematical Alphanumeric Symbols + Letterlike Symbols exceptions
export const BOLD_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d400,
  lowerStart: 0x1d41a,
  digitStart: 0x1d7ce,
});

export const ITALIC_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d434,
  lowerStart: 0x1d44e,
  exceptions: { h: 0x210e },
});

export const BOLD_ITALIC_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d468,
  lowerStart: 0x1d482,
});

export const SCRIPT_MAP = buildRangeMap({
  upperStart: 0x1d49c,
  lowerStart: 0x1d4b6,
  exceptions: {
    B: 0x212c,
    E: 0x2130,
    F: 0x2131,
    H: 0x210b,
    I: 0x2110,
    L: 0x2112,
    M: 0x2133,
    R: 0x211b,
    e: 0x212f,
    g: 0x210a,
    o: 0x2134,
  },
});

export const BOLD_SCRIPT_MAP = buildRangeMap({
  upperStart: 0x1d4d0,
  lowerStart: 0x1d4ea,
});

export const FRAKTUR_MAP = buildRangeMap({
  upperStart: 0x1d504,
  lowerStart: 0x1d51e,
  exceptions: {
    C: 0x212d,
    H: 0x210c,
    I: 0x2111,
    R: 0x211c,
    Z: 0x2128,
  },
});

export const BOLD_FRAKTUR_MAP = buildRangeMap({
  upperStart: 0x1d56c,
  lowerStart: 0x1d586,
});

export const DOUBLE_STRUCK_MAP = buildRangeMap({
  upperStart: 0x1d538,
  lowerStart: 0x1d552,
  digitStart: 0x1d7d8,
  exceptions: {
    C: 0x2102,
    H: 0x210d,
    N: 0x2115,
    P: 0x2119,
    Q: 0x211a,
    R: 0x211d,
    Z: 0x2124,
  },
});

export const SANS_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d5a0,
  lowerStart: 0x1d5ba,
  digitStart: 0x1d7e2,
});

export const BOLD_SANS_MAP = buildRangeMap({
  upperStart: 0x1d5d4,
  lowerStart: 0x1d5ee,
  digitStart: 0x1d7ec,
});

export const ITALIC_SANS_MAP = buildRangeMap({
  upperStart: 0x1d608,
  lowerStart: 0x1d622,
});

export const BOLD_ITALIC_SANS_MAP = buildRangeMap({
  upperStart: 0x1d63c,
  lowerStart: 0x1d656,
});

export const MONOSPACE_MAP = buildRangeMap({
  upperStart: 0x1d670,
  lowerStart: 0x1d68a,
  digitStart: 0x1d7f6,
});

export const CIRCLED_MAP = buildRangeMap({
  upperStart: 0x24b6,
  lowerStart: 0x24d0,
  digitStart: 0x2460 - 1, // shift so 1 -> 0x2460, handled cleanly below
  exceptions: {
    '0': 0x24ea,
    '1': 0x2460,
    '2': 0x2461,
    '3': 0x2462,
    '4': 0x2463,
    '5': 0x2464,
    '6': 0x2465,
    '7': 0x2466,
    '8': 0x2467,
    '9': 0x2468,
  },
});

export const NEGATIVE_CIRCLED_MAP = buildRangeMap({
  upperStart: 0x1f150,
  mirrorLowerToUpper: true,
  digitStart: 0x2776 - 1,
  exceptions: {
    '0': 0x24ff,
    '1': 0x2776,
    '2': 0x2777,
    '3': 0x2778,
    '4': 0x2779,
    '5': 0x277a,
    '6': 0x277b,
    '7': 0x277c,
    '8': 0x277d,
    '9': 0x277e,
  },
});

export const SQUARED_MAP = buildRangeMap({
  upperStart: 0x1f130,
  mirrorLowerToUpper: true,
});

export const NEGATIVE_SQUARED_MAP = buildRangeMap({
  upperStart: 0x1f170,
  mirrorLowerToUpper: true,
});

export const PARENTHESIZED_MAP = buildRangeMap({
  upperStart: 0x1f110,
  lowerStart: 0x249c,
  exceptions: {
    '1': 0x2474,
    '2': 0x2475,
    '3': 0x2476,
    '4': 0x2477,
    '5': 0x2478,
    '6': 0x2479,
    '7': 0x247a,
    '8': 0x247b,
    '9': 0x247c,
  },
});

export const PARENTHESIZED_CLASSIC_MAP = buildRangeMap({
  upperStart: 0x249c,
  lowerStart: 0x249c,
  exceptions: {
    '1': 0x2474,
    '2': 0x2475,
    '3': 0x2476,
    '4': 0x2477,
    '5': 0x2478,
    '6': 0x2479,
    '7': 0x247a,
    '8': 0x247b,
    '9': 0x247c,
  },
});

export const REGIONAL_TILES_MAP = buildRangeMap({
  upperStart: 0x1f1e6,
  mirrorLowerToUpper: true,
});

export const SMALL_CAPS_MAP = buildCustomMap(
  UPPER.split(''),
  [
    'ᴀ', 'ʙ', 'ᴄ', 'ᴅ', 'ᴇ', 'ꜰ', 'ɢ', 'ʜ', 'ɪ', 'ᴊ', 'ᴋ', 'ʟ', 'ᴍ',
    'ɴ', 'ᴏ', 'ᴘ', 'ꞯ', 'ʀ', 'ꜱ', 'ᴛ', 'ᴜ', 'ᴠ', 'ᴡ', 'x', 'ʏ', 'ᴢ',
  ]
);

export const ALL_SMALL_CAPS_MAP = buildCustomMap(
  [
    'ᴀ', 'ʙ', 'ᴄ', 'ᴅ', 'ᴇ', 'ꜰ', 'ɢ', 'ʜ', 'ɪ', 'ᴊ', 'ᴋ', 'ʟ', 'ᴍ',
    'ɴ', 'ᴏ', 'ᴘ', 'ꞯ', 'ʀ', 'ꜱ', 'ᴛ', 'ᴜ', 'ᴠ', 'ᴡ', 'x', 'ʏ', 'ᴢ',
  ]
);

export const SUPERSCRIPT_MAP = buildCustomMap(
  [
    'ᴬ', 'ᴮ', 'ᶜ', 'ᴰ', 'ᴱ', 'ᶠ', 'ᴳ', 'ᴴ', 'ᴵ', 'ᴶ', 'ᴷ', 'ᴸ', 'ᴹ',
    'ᴺ', 'ᴼ', 'ᴾ', 'Q', 'ᴿ', 'ˢ', 'ᵀ', 'ᵁ', 'ⱽ', 'ᵂ', 'ˣ', 'ʸ', 'ᶻ',
  ],
  [
    'ᵃ', 'ᵇ', 'ᶜ', 'ᵈ', 'ᵉ', 'ᶠ', 'ᵍ', 'ʰ', 'ⁱ', 'ʲ', 'ᵏ', 'ˡ', 'ᵐ',
    'ⁿ', 'ᵒ', 'ᵖ', 'q', 'ʳ', 'ˢ', 'ᵗ', 'ᵘ', 'ᵛ', 'ʷ', 'ˣ', 'ʸ', 'ᶻ',
  ],
  ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']
);

export const SUBSCRIPT_MAP = buildCustomMap(
  [
    'ₐ', 'b', 'c', 'd', 'ₑ', 'f', 'g', 'ₕ', 'ᵢ', 'ⱼ', 'ₖ', 'ₗ', 'ₘ',
    'ₙ', 'ₒ', 'ₚ', 'q', 'ᵣ', 'ₛ', 'ₜ', 'ᵤ', 'ᵥ', 'w', 'ₓ', 'y', 'z',
  ],
  [
    'ₐ', 'b', 'c', 'd', 'ₑ', 'f', 'g', 'ₕ', 'ᵢ', 'ⱼ', 'ₖ', 'ₗ', 'ₘ',
    'ₙ', 'ₒ', 'ₚ', 'q', 'ᵣ', 'ₛ', 'ₜ', 'ᵤ', 'ᵥ', 'w', 'ₓ', 'y', 'z',
  ],
  ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
);

export const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
  i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd',
  q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
  y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H',
  I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
  Q: 'Ό', R: 'ᴚ', S: 'S', T: '┴', U: '∩', V: 'Λ', W: 'M', X: 'X',
  Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ',
  '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': '\'', '\'': ',', '"': '„', '?': '¿', '!': '¡',
  '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{',
  '<': '>', '>': '<', '&': '⅋', '_': '‾',
};

export const MIRROR_MAP: Record<string, string> = {
  a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ꟻ', g: 'ǫ', h: 'ʜ',
  i: 'i', j: 'ꞁ', k: 'ʞ', l: 'l', m: 'm', n: 'n', o: 'o', p: 'q',
  q: 'p', r: 'ɿ', s: 'ꙅ', t: 'ƚ', u: 'u', v: 'v', w: 'w', x: 'x',
  y: 'y', z: 'z',
  A: 'A', B: 'ᙠ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'ꟻ', G: 'Ꭾ', H: 'H',
  I: 'I', J: 'Ⴑ', K: 'ꓘ', L: '⅃', M: 'M', N: 'И', O: 'O', P: 'ꟼ',
  Q: 'Ọ', R: 'Я', S: 'Ꙅ', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X',
  Y: 'Y', Z: 'Z',
  '(': ')', ')': '(', '[': ']', ']': '[', '<': '>', '>': '<',
};

export const CURRENCY_TECH_MAP = buildCustomMap(
  [
    '₳', '฿', '₵', 'Đ', 'Ɇ', '₣', '₲', 'Ⱨ', 'ł', 'J', '₭', 'Ⱡ', '₥',
    '₦', 'Ø', '₱', 'Q', 'Ɽ', '₴', '₮', 'Ʉ', 'V', '₩', 'Ӿ', '¥', 'Ⱬ',
  ]
);

export const LATIN_ORNATE_MAP = buildCustomMap(
  [
    'Λ', 'Ɓ', 'Ƈ', 'Ɗ', 'Ɇ', 'Ƒ', 'Ɠ', 'Ħ', 'Ī', 'Ɉ', 'Ƙ', 'Ł', 'Ɱ',
    '₦', 'Ø', '₱', 'Q', 'Ɍ', 'Ş', 'Ŧ', 'Ʉ', 'V', '₩', 'Ӿ', '¥', 'Ƶ',
  ],
  [
    'ɑ', 'ɓ', 'ƈ', 'ɗ', 'ɇ', 'ƒ', 'ɠ', 'ħ', 'ɨ', 'ʝ', 'ƙ', 'ł', 'ɱ',
    'ɲ', 'ø', 'ƥ', 'ʠ', 'ɽ', 'ş', 'ŧ', 'ʉ', 'ʋ', 'ɯ', 'ӿ', 'ɏ', 'ƶ',
  ]
);

export const ASIAN_STROKE_MAP = buildCustomMap(
  [
    '卂', '乃', '匚', '刀', '乇', '千', 'Ꮆ', '卄', '工', 'ﾌ', 'Ҝ', 'ㄥ', '从',
    '几', '口', '尸', 'Ɋ', '尺', '丂', 'ㄒ', '凵', 'リ', '山', '乂', 'ㄚ', '乙',
  ]
);

export const CUTE_ROUNDED_MAP = buildCustomMap(
  [
    'ᗩ', 'ᗷ', 'ᑕ', 'ᗪ', 'E', 'ᖴ', 'G', 'ᕼ', 'I', 'ᒍ', 'K', 'ᒪ', 'ᗰ',
    'ᑎ', 'O', 'ᑭ', 'ᑫ', 'ᖇ', 'ᔕ', 'T', 'ᑌ', 'ᐯ', 'ᗯ', '᙭', 'Y', 'ᘔ',
  ],
  [
    'ᗩ', 'ᗷ', 'ᑕ', 'ᗪ', 'e', 'ᖴ', 'g', 'ᕼ', 'i', 'ᒍ', 'k', 'ᒪ', 'ᗰ',
    'ᑎ', 'o', 'ᑭ', 'ᑫ', 'ᖇ', 'ᔕ', 't', 'ᑌ', 'ᐯ', 'ᗯ', '᙭', 'y', 'ᘔ',
  ]
);

export const CYBER_SHARP_MAP = buildCustomMap(
  [
    'Λ', 'ß', 'ᄃ', 'D', 'Σ', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'П', 'Ө', 'P', 'Q', 'Я', 'Ƨ', 'T', 'Ц', 'V', 'Щ', 'X', 'Y', 'Z',
  ]
);

export const SLASHED_NORDIC_MAP = buildCustomMap(
  [
    'Ⱥ', 'Ƀ', 'Ȼ', 'Đ', 'Ɇ', 'F', 'Ǥ', 'Ħ', 'Ɨ', 'Ɉ', '₭', 'Ł', 'M',
    '₦', 'Ø', 'Ᵽ', 'Q', 'Ɍ', 'S', 'Ŧ', 'Ʉ', 'V', 'W', 'X', 'Ɏ', 'Ƶ',
  ],
  [
    'ⱥ', 'ƀ', 'ȼ', 'đ', 'ɇ', 'f', 'ǥ', 'ħ', 'ɨ', 'ɉ', 'ƙ', 'ł', 'm',
    'ɲ', 'ø', 'ᵽ', 'q', 'ɍ', 's', 'ŧ', 'ʉ', 'v', 'w', 'x', 'ɏ', 'ƶ',
  ]
);

export const DOT_SEPARATED_MAP = SANS_SERIF_MAP;

export const ZALGO_TOP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310',
  '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343',
  '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350',
  '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d',
  '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369',
];

export const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327',
  '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e',
  '\u035f', '\u0360', '\u0362', '\u0338', '\u0337', '\u0361',
];

export const ZALGO_BOTTOM = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f',
  '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c',
  '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339',
  '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d',
  '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323',
];

export const FONT_STYLES: FontStyleDefinition[] = [
  // SERIF & CLASSIC
  {
    id: 'bold-serif',
    name: 'Bold Serif',
    category: 'serif',
    description: 'Authoritative editorial serif bold ideal for headlines and bio titles.',
    compatibility: 'universal',
    compatibilityNote: 'Works cleanly across Instagram, TikTok, X, Discord, and WhatsApp.',
    screenReaderSafe: false,
    tags: ['bold', 'serif', 'classic', 'heading', 'instagram'],
    kind: 'map',
    map: BOLD_SERIF_MAP,
  },
  {
    id: 'italic-serif',
    name: 'Italic Serif',
    category: 'serif',
    description: 'Refined editorial italics for quotes, subtitles, and captions.',
    compatibility: 'universal',
    compatibilityNote: 'Supported across iOS, Android, macOS, and Windows.',
    screenReaderSafe: false,
    tags: ['italic', 'serif', 'quote', 'aesthetic'],
    kind: 'map',
    map: ITALIC_SERIF_MAP,
  },
  {
    id: 'bold-italic-serif',
    name: 'Bold Italic Serif',
    category: 'serif',
    description: 'High-contrast magazine display lettering for dramatic emphasis.',
    compatibility: 'universal',
    compatibilityNote: 'Universal rendering on modern mobile and desktop browsers.',
    screenReaderSafe: false,
    tags: ['bold', 'italic', 'serif', 'magazine'],
    kind: 'map',
    map: BOLD_ITALIC_SERIF_MAP,
  },
  {
    id: 'fraktur-gothic',
    name: 'Gothic Fraktur',
    category: 'serif',
    description: 'Classic Old English medieval blackletter favored for edgy profiles.',
    compatibility: 'universal',
    compatibilityNote: 'Great in bios; avoid in strict gaming IGN filters.',
    screenReaderSafe: false,
    tags: ['gothic', 'old english', 'fraktur', 'medieval', 'dark'],
    kind: 'map',
    map: FRAKTUR_MAP,
  },
  {
    id: 'bold-fraktur',
    name: 'Bold Blackletter',
    category: 'serif',
    description: 'Heavy dark gothic script with maximum visual weight.',
    compatibility: 'universal',
    compatibilityNote: 'Cleanly supported on iOS, Android, Discord, and Instagram.',
    screenReaderSafe: false,
    tags: ['bold', 'gothic', 'blackletter', 'heavy', 'metal'],
    kind: 'map',
    map: BOLD_FRAKTUR_MAP,
  },
  {
    id: 'double-struck',
    name: 'Double-Struck Outline',
    category: 'serif',
    description: 'Mathematical blackboard bold outline glyphs with crisp geometry.',
    compatibility: 'universal',
    compatibilityNote: 'Includes full A-Z, a-z, and 0-9 numerals.',
    screenReaderSafe: false,
    tags: ['outline', 'hollow', 'math', 'double struck', 'clean'],
    kind: 'map',
    map: DOUBLE_STRUCK_MAP,
  },
  {
    id: 'small-caps-mixed',
    name: 'Small Caps (Title)',
    category: 'serif',
    description: 'Preserves full capitals while transforming lowercase into petite capitals.',
    compatibility: 'modern',
    compatibilityNote: 'Cleanest minimal bio look; supported on iOS 13+ and Android 10+.',
    screenReaderSafe: false,
    tags: ['small caps', 'minimal', 'clean', 'linkedin', 'instagram'],
    kind: 'map',
    map: SMALL_CAPS_MAP,
  },
  {
    id: 'all-small-caps',
    name: 'All Small Caps',
    category: 'serif',
    description: 'Uniform miniature uppercase rhythm for minimalist tags and labels.',
    compatibility: 'modern',
    compatibilityNote: 'Highly legible in Instagram and TikTok bio lines.',
    screenReaderSafe: false,
    tags: ['small', 'caps', 'minimalist', 'tiny'],
    kind: 'map',
    map: ALL_SMALL_CAPS_MAP,
  },
  {
    id: 'editorial-spaced-serif',
    name: 'Wide Bold Serif',
    category: 'serif',
    description: 'Tracked-out luxury brand spacing paired with Bold Serif glyphs.',
    compatibility: 'universal',
    compatibilityNote: 'Works everywhere plain text and spaces are supported.',
    screenReaderSafe: false,
    tags: ['luxury', 'spaced', 'fashion', 'brand'],
    kind: 'map',
    map: BOLD_SERIF_MAP,
    joiner: ' ',
  },

  // SANS & MODERN
  {
    id: 'bold-sans',
    name: 'Bold Sans-Serif',
    category: 'sans',
    description: 'Clean geometric bold ideal for Instagram names, X posts, and CTAs.',
    compatibility: 'universal',
    compatibilityNote: 'Includes full bold digits 0-9; widest compatibility.',
    screenReaderSafe: false,
    tags: ['bold', 'sans', 'modern', 'clean', 'twitter', 'instagram'],
    kind: 'map',
    map: BOLD_SANS_MAP,
  },
  {
    id: 'italic-sans',
    name: 'Italic Sans-Serif',
    category: 'sans',
    description: 'Sleek slanted sans-serif for subtle emphasis in modern bios.',
    compatibility: 'universal',
    compatibilityNote: 'Works cleanly across all modern mobile and desktop apps.',
    screenReaderSafe: false,
    tags: ['italic', 'sans', 'sleek', 'modern'],
    kind: 'map',
    map: ITALIC_SANS_MAP,
  },
  {
    id: 'bold-italic-sans',
    name: 'Bold Italic Sans',
    category: 'sans',
    description: 'Dynamic slanted bold sans for kinetic promos and punchy headers.',
    compatibility: 'universal',
    compatibilityNote: 'Supported universally across major social networks.',
    screenReaderSafe: false,
    tags: ['bold', 'italic', 'sans', 'sport', 'promo'],
    kind: 'map',
    map: BOLD_ITALIC_SANS_MAP,
  },
  {
    id: 'clean-sans',
    name: 'Geometric Sans',
    category: 'sans',
    description: 'Mathematical sans-serif that stands apart from standard OS UI fonts.',
    compatibility: 'universal',
    compatibilityNote: 'Great when you want subtle polish without flashy symbols.',
    screenReaderSafe: false,
    tags: ['sans', 'minimal', 'ui', 'subtle'],
    kind: 'map',
    map: SANS_SERIF_MAP,
  },
  {
    id: 'monospace',
    name: 'Monospace Typewriter',
    category: 'sans',
    description: 'Fixed-width terminal typewriter aesthetic favored by developers.',
    compatibility: 'universal',
    compatibilityNote: 'Supports A-Z, a-z, and 0-9 numerals cleanly.',
    screenReaderSafe: false,
    tags: ['mono', 'code', 'developer', 'typewriter', 'discord'],
    kind: 'map',
    map: MONOSPACE_MAP,
  },
  {
    id: 'vaporwave-fullwidth',
    name: 'Vaporwave Fullwidth',
    category: 'sans',
    description: 'Retro 90s Japanese fullwidth aesthetic spacing for letters and symbols.',
    compatibility: 'universal',
    compatibilityNote: 'Converts ASCII punctuation and numbers too for cohesive width.',
    screenReaderSafe: false,
    tags: ['vaporwave', 'aesthetic', 'wide', 'retro', 'anime'],
    kind: 'fullwidth',
  },
  {
    id: 'superscript-tiny',
    name: 'Tiny Superscript',
    category: 'sans',
    description: 'Raised miniature letters ideal for delicate taglines and footers.',
    compatibility: 'modern',
    compatibilityNote: 'Most letters supported natively; q renders at normal height for clarity.',
    screenReaderSafe: false,
    tags: ['tiny', 'small', 'superscript', 'mini', 'cute'],
    kind: 'map',
    map: SUPERSCRIPT_MAP,
  },
  {
    id: 'subscript-low',
    name: 'Subscript Micro',
    category: 'sans',
    description: 'Lowered micro typography for subtle status tags and chemical accents.',
    compatibility: 'modern',
    compatibilityNote: 'Unicode lacks standard subscripts for a few consonants (fallback kept legible).',
    screenReaderSafe: false,
    tags: ['subscript', 'micro', 'tiny', 'science'],
    kind: 'map',
    map: SUBSCRIPT_MAP,
  },
  {
    id: 'wide-tracked-sans',
    name: 'Tracked Sans (W i d e)',
    category: 'sans',
    description: 'Airy spaced modern sans-serif for minimalist headers.',
    compatibility: 'universal',
    compatibilityNote: 'Universal rendering across every messaging and social platform.',
    screenReaderSafe: false,
    tags: ['spaced', 'wide', 'minimal', 'aesthetic'],
    kind: 'map',
    map: SANS_SERIF_MAP,
    joiner: ' ',
  },
  {
    id: 'dotted-sans',
    name: 'Dotted Spacer',
    category: 'sans',
    description: 'Clean geometric letters separated by minimalist middle dots.',
    compatibility: 'universal',
    compatibilityNote: 'High legibility on mobile screens and Discord banners.',
    screenReaderSafe: false,
    tags: ['dot', 'spaced', 'modern', 'aesthetic'],
    kind: 'map',
    map: DOT_SEPARATED_MAP,
    joiner: '·',
  },

  // SCRIPT & CURSIVE
  {
    id: 'cursive-script',
    name: 'Cursive Script',
    category: 'script',
    description: 'Flowing calligraphic handwriting for feminine, luxury, and lifestyle bios.',
    compatibility: 'universal',
    compatibilityNote: 'Includes verified Letterlike Symbols exceptions (ℬ, ℰ, ℋ, ℯ, ℊ, ℴ).',
    screenReaderSafe: false,
    tags: ['cursive', 'script', 'handwriting', 'calligraphy', 'instagram'],
    kind: 'map',
    map: SCRIPT_MAP,
  },
  {
    id: 'bold-cursive',
    name: 'Bold Calligraphy',
    category: 'script',
    description: 'Rich, thicker cursive script that stays crisp even at small bio sizes.',
    compatibility: 'universal',
    compatibilityNote: 'More readable on dark-mode phones than thin script.',
    screenReaderSafe: false,
    tags: ['bold', 'cursive', 'calligraphy', 'script', 'aesthetic'],
    kind: 'map',
    map: BOLD_SCRIPT_MAP,
  },
  {
    id: 'sparkle-cursive',
    name: 'Sparkle Calligraphy',
    category: 'script',
    description: 'Bold cursive framed with soft twinkling star flourishes.',
    compatibility: 'universal',
    compatibilityNote: 'Popular for Instagram and TikTok display names.',
    screenReaderSafe: false,
    tags: ['sparkle', 'cursive', 'cute', 'aesthetic', 'bio'],
    kind: 'map',
    map: BOLD_SCRIPT_MAP,
    prefix: '✧･ﾟ: * ',
    suffix: ' * :･ﾟ✧',
  },
  {
    id: 'ribbon-script',
    name: 'Ribbon Script',
    category: 'script',
    description: 'Classic cursive framed in delicate bracketed wings.',
    compatibility: 'universal',
    compatibilityNote: 'Renders cleanly on WhatsApp About, TikTok, and IG.',
    screenReaderSafe: false,
    tags: ['ribbon', 'cursive', 'aesthetic', 'frame'],
    kind: 'map',
    map: SCRIPT_MAP,
    prefix: '꧁ ',
    suffix: ' ꧂',
  },
  {
    id: 'floral-bold-script',
    name: 'Floral Script',
    category: 'script',
    description: 'Soft botanical flourish paired with bold calligraphic letters.',
    compatibility: 'universal',
    compatibilityNote: 'Great for beauty, photography, and creator bios.',
    screenReaderSafe: false,
    tags: ['floral', 'script', 'creator', 'soft'],
    kind: 'map',
    map: BOLD_SCRIPT_MAP,
    prefix: '✿ ',
    suffix: ' ✿',
  },
  {
    id: 'quote-script',
    name: 'Editorial Quote Script',
    category: 'script',
    description: 'Calligraphic text wrapped in classic typographic quotation marks.',
    compatibility: 'universal',
    compatibilityNote: 'Ideal for WhatsApp status lines and Instagram captions.',
    screenReaderSafe: false,
    tags: ['quote', 'cursive', 'status', 'whatsapp'],
    kind: 'map',
    map: BOLD_SCRIPT_MAP,
    prefix: '❝ ',
    suffix: ' ❞',
  },

  // ENCLOSED & BADGE
  {
    id: 'circled-bubble',
    name: 'Bubble Circled',
    category: 'enclosed',
    description: 'Clean white-filled circle glyphs for playful tags and highlights.',
    compatibility: 'universal',
    compatibilityNote: 'Full A-Z, a-z, and 0-9 support since early Unicode standards.',
    screenReaderSafe: false,
    tags: ['bubble', 'circle', 'cute', 'badge'],
    kind: 'map',
    map: CIRCLED_MAP,
  },
  {
    id: 'negative-circled',
    name: 'Dark Bubble Badge',
    category: 'enclosed',
    description: 'High-contrast solid filled circles for bold badges and initials.',
    compatibility: 'modern',
    compatibilityNote: 'Uppercase-styled dark spheres; renders cleanly on iOS & Android.',
    screenReaderSafe: false,
    tags: ['dark', 'bubble', 'circle', 'badge', 'bold'],
    kind: 'map',
    map: NEGATIVE_CIRCLED_MAP,
  },
  {
    id: 'squared-outline',
    name: 'Squared Block',
    category: 'enclosed',
    description: 'Crisp boxy outline tiles for structured banners and status headers.',
    compatibility: 'modern',
    compatibilityNote: 'Works well on Discord, X, and modern Android/iOS.',
    screenReaderSafe: false,
    tags: ['square', 'box', 'block', 'tile'],
    kind: 'map',
    map: SQUARED_MAP,
  },
  {
    id: 'negative-squared',
    name: 'Dark Square Tile',
    category: 'enclosed',
    description: 'Solid dark square tiles inspired by keycaps and UI badges.',
    compatibility: 'modern',
    compatibilityNote: 'Notice some platforms render A/B/O/P in color emoji style.',
    screenReaderSafe: false,
    tags: ['square', 'dark', 'keycap', 'badge'],
    kind: 'map',
    map: NEGATIVE_SQUARED_MAP,
  },
  {
    id: 'parenthesized-classic',
    name: 'Parenthesized Tag',
    category: 'enclosed',
    description: 'Compact letters tucked neatly inside balanced parentheses.',
    compatibility: 'universal',
    compatibilityNote: 'Universal compatibility across older phones and gaming lobbies.',
    screenReaderSafe: false,
    tags: ['parentheses', 'compact', 'tag', 'classic'],
    kind: 'map',
    map: PARENTHESIZED_CLASSIC_MAP,
  },
  {
    id: 'parenthesized-case',
    name: 'Parenthesized Dual-Case',
    category: 'enclosed',
    description: 'Distinct uppercase and lowercase parenthesized glyphs.',
    compatibility: 'modern',
    compatibilityNote: 'Uppercase glyphs use Unicode 5.2+ Enclosed Alphanumeric Supplement.',
    screenReaderSafe: false,
    tags: ['parentheses', 'case', 'badge'],
    kind: 'map',
    map: PARENTHESIZED_MAP,
  },
  {
    id: 'regional-tiles',
    name: 'Spaced Flag Tiles',
    category: 'enclosed',
    description: 'Blue/accent regional block letters spaced with hair-spaces to prevent flag merging.',
    compatibility: 'modern',
    compatibilityNote: 'Separated safely with zero-width/hair spacing so pairs do not turn into country flags.',
    screenReaderSafe: false,
    tags: ['tiles', 'blue', 'discord', 'blocks'],
    kind: 'map',
    map: REGIONAL_TILES_MAP,
    joiner: '\u200A',
  },
  {
    id: 'bracketed-pill',
    name: 'Bracketed Pill',
    category: 'enclosed',
    description: 'Clean geometric small caps enclosed in bold Japanese lenticular brackets.',
    compatibility: 'universal',
    compatibilityNote: 'Sharp UI badge look for section headers inside long bios.',
    screenReaderSafe: false,
    tags: ['bracket', 'pill', 'header', 'bio'],
    kind: 'map',
    map: SMALL_CAPS_MAP,
    prefix: '【 ',
    suffix: ' 】',
  },

  // CREATIVE & GAMING
  {
    id: 'asian-stroke',
    name: 'Manga Stroke',
    category: 'creative',
    description: 'Stylized stroke characters popular for anime edits and gaming tags.',
    compatibility: 'universal',
    compatibilityNote: 'Mixes CJK strokes with Latin lookalikes; great for PUBG/Free Fire.',
    screenReaderSafe: false,
    tags: ['anime', 'manga', 'gaming', 'asian', 'pubg'],
    kind: 'map',
    map: ASIAN_STROKE_MAP,
  },
  {
    id: 'cute-rounded',
    name: 'Kawaii Rounded',
    category: 'creative',
    description: 'Playful Canadian Aboriginal syllabics lookalike lettering.',
    compatibility: 'universal',
    compatibilityNote: 'Super popular for cozy aesthetic bios and cozy game profiles.',
    screenReaderSafe: false,
    tags: ['cute', 'kawaii', 'soft', 'rounded', 'tiktok'],
    kind: 'map',
    map: CUTE_ROUNDED_MAP,
  },
  {
    id: 'cyber-sharp',
    name: 'Cyber Sharp',
    category: 'creative',
    description: 'Angular futuristic lettering tuned for esports and tech handles.',
    compatibility: 'universal',
    compatibilityNote: 'High legibility in dark themes and Discord channels.',
    screenReaderSafe: false,
    tags: ['cyber', 'gaming', 'esports', 'sharp', 'valorant'],
    kind: 'map',
    map: CYBER_SHARP_MAP,
  },
  {
    id: 'currency-hacker',
    name: 'Currency / Hacker',
    category: 'creative',
    description: 'Symbolic glyphs borrowed from global currency & phonetic marks.',
    compatibility: 'universal',
    compatibilityNote: 'Ideal for edgy usernames and clan tags.',
    screenReaderSafe: false,
    tags: ['hacker', 'currency', 'edgy', 'gaming'],
    kind: 'map',
    map: CURRENCY_TECH_MAP,
  },
  {
    id: 'latin-ornate',
    name: 'Ornate Exotic',
    category: 'creative',
    description: 'Curated Latin Extended characters with sharp editorial hooks.',
    compatibility: 'modern',
    compatibilityNote: 'Renders cleanly on modern iOS, Android, and desktop browsers.',
    screenReaderSafe: false,
    tags: ['exotic', 'ornate', 'unique', 'aesthetic'],
    kind: 'map',
    map: LATIN_ORNATE_MAP,
  },
  {
    id: 'slashed-nordic',
    name: 'Nordic Slashed',
    category: 'creative',
    description: 'Cross-stroked Nordic and Latin Extended runes for clan names.',
    compatibility: 'modern',
    compatibilityNote: 'Great for RPG, Viking, and Battle Royale profiles.',
    screenReaderSafe: false,
    tags: ['nordic', 'viking', 'slashed', 'clan', 'gaming'],
    kind: 'map',
    map: SLASHED_NORDIC_MAP,
  },
  {
    id: 'upside-down',
    name: 'Upside Down (Flipped)',
    category: 'creative',
    description: 'Flips characters 180° and reverses letter order so it reads inverted.',
    compatibility: 'universal',
    compatibilityNote: 'Classic playful trick for X/Twitter posts and Discord jokes.',
    screenReaderSafe: false,
    tags: ['upside down', 'flipped', 'inverted', 'fun'],
    kind: 'reverse-map',
    map: UPSIDE_DOWN_MAP,
    reverse: true,
  },
  {
    id: 'mirror-text',
    name: 'Mirror Reversed',
    category: 'creative',
    description: 'Horizontal mirror reflection effect with reversed character flow.',
    compatibility: 'modern',
    compatibilityNote: 'Works best on modern browsers and mobile devices.',
    screenReaderSafe: false,
    tags: ['mirror', 'reverse', 'backwards'],
    kind: 'reverse-map',
    map: MIRROR_MAP,
    reverse: true,
  },
  {
    id: 'clan-vip-badge',
    name: 'VIP Clan Wing',
    category: 'creative',
    description: 'PUBG / Free Fire inspired clan emblem framing bold sans lettering.',
    compatibility: 'universal',
    compatibilityNote: 'Keep names short (under 14 chars) for game IGN limits.',
    screenReaderSafe: false,
    tags: ['pubg', 'free fire', 'bgmi', 'clan', 'gaming'],
    kind: 'map',
    map: BOLD_SANS_MAP,
    prefix: '亗『',
    suffix: '』亗',
  },
  {
    id: 'star-streamer',
    name: 'Starlight Streamer',
    category: 'creative',
    description: 'Classic gaming & streamer wing decorator with high visual symmetry.',
    compatibility: 'universal',
    compatibilityNote: 'Works nicely on Twitch panels, Discord, and YouTube.',
    screenReaderSafe: false,
    tags: ['streamer', 'gaming', 'stars', 'twitch'],
    kind: 'map',
    map: BOLD_SANS_MAP,
    prefix: '★彡 ',
    suffix: ' 彡★',
  },
  {
    id: 'corner-frame-bold',
    name: 'Corner Boxed',
    category: 'creative',
    description: 'Sharp white corner brackets around crisp bold sans text.',
    compatibility: 'universal',
    compatibilityNote: 'Clean structural framing for subheadings and links.',
    screenReaderSafe: false,
    tags: ['corner', 'frame', 'clean', 'link'],
    kind: 'map',
    map: BOLD_SANS_MAP,
    prefix: '『 ',
    suffix: ' 』',
  },
  {
    id: 'strikethrough',
    name: 'Strikethrough',
    category: 'creative',
    description: 'Applies combining long stroke overlay across every letter.',
    compatibility: 'universal',
    compatibilityNote: 'Great for ironic X/Twitter edits and before/after comparisons.',
    screenReaderSafe: false,
    tags: ['strikethrough', 'crossed', 'slash', 'edit'],
    kind: 'combining',
    combiningMark: '\u0336',
  },
  {
    id: 'slash-through',
    name: 'Diagonal Slash',
    category: 'creative',
    description: 'Applies diagonal combining solidus overlay across characters.',
    compatibility: 'universal',
    compatibilityNote: 'Compact slash aesthetic for redacted/retro styling.',
    screenReaderSafe: false,
    tags: ['slash', 'diagonal', 'crossed'],
    kind: 'combining',
    combiningMark: '\u0337',
  },
  {
    id: 'underline-single',
    name: 'Underlined Text',
    category: 'creative',
    description: 'Adds a clean Unicode underline beneath text even in plain-text bios.',
    compatibility: 'universal',
    compatibilityNote: 'Works in Instagram bios and WhatsApp where HTML <u> is blocked.',
    screenReaderSafe: false,
    tags: ['underline', 'bio', 'highlight', 'plain text'],
    kind: 'combining',
    combiningMark: '\u0332',
  },
  {
    id: 'underline-double',
    name: 'Double Underline',
    category: 'creative',
    description: 'Twin horizontal rules underneath every letter for bold emphasis.',
    compatibility: 'universal',
    compatibilityNote: 'Ideal for highlighting key links or CTA words in bios.',
    screenReaderSafe: false,
    tags: ['double underline', 'cta', 'emphasis'],
    kind: 'combining',
    combiningMark: '\u0333',
  },
  {
    id: 'wavy-underline',
    name: 'Wavy Underline',
    category: 'creative',
    description: 'Combining tilde-below wave accent for playful editorial highlights.',
    compatibility: 'universal',
    compatibilityNote: 'Supported smoothly on modern mobile browsers and apps.',
    screenReaderSafe: false,
    tags: ['wavy', 'tilde', 'underline', 'playful'],
    kind: 'combining',
    combiningMark: '\u0330',
  },
  {
    id: 'overline-top',
    name: 'Overlined Header',
    category: 'creative',
    description: 'Top-bar combining rule giving text an architectural divider feel.',
    compatibility: 'universal',
    compatibilityNote: 'Clean look when paired with uppercase or small caps.',
    screenReaderSafe: false,
    tags: ['overline', 'architectural', 'bar'],
    kind: 'combining',
    combiningMark: '\u0305',
  },
  {
    id: 'dotted-crown',
    name: 'Dotted Halo',
    category: 'creative',
    description: 'Minimal combining dot centered over each letter.',
    compatibility: 'universal',
    compatibilityNote: 'Subtle stylized accent for short handles and quotes.',
    screenReaderSafe: false,
    tags: ['dot', 'halo', 'minimal'],
    kind: 'combining',
    combiningMark: '\u0307',
  },
  {
    id: 'ring-above',
    name: 'Ringed Crown',
    category: 'creative',
    description: 'Combining ring mark floating neatly above each character.',
    compatibility: 'modern',
    compatibilityNote: 'Delicate visual accent; works best on short 1-3 word titles.',
    screenReaderSafe: false,
    tags: ['ring', 'crown', 'cute'],
    kind: 'combining',
    combiningMark: '\u030A',
  },
  {
    id: 'arrow-below',
    name: 'Arrow Beneath',
    category: 'creative',
    description: 'Upward pointer mark positioned beneath every character.',
    compatibility: 'modern',
    compatibilityNote: 'Creative stylistic flourish for Discord/gaming headers.',
    screenReaderSafe: false,
    tags: ['arrow', 'creative', 'gaming'],
    kind: 'combining',
    combiningMark: '\u034E',
  },
  {
    id: 'wave-overlay',
    name: 'Tilde Strike',
    category: 'creative',
    description: 'Horizontal wavy tilde cutting through the centerline of text.',
    compatibility: 'universal',
    compatibilityNote: 'Distinctive alternative to straight strikethrough.',
    screenReaderSafe: false,
    tags: ['tilde', 'strike', 'wavy'],
    kind: 'combining',
    combiningMark: '\u0334',
  },
  {
    id: 'lightning-gothic',
    name: 'Storm Gothic',
    category: 'creative',
    description: 'Dark Fraktur text charged with lightning separators.',
    compatibility: 'universal',
    compatibilityNote: 'High-impact style for gaming teams and music promos.',
    screenReaderSafe: false,
    tags: ['lightning', 'gothic', 'gaming', 'storm'],
    kind: 'map',
    map: BOLD_FRAKTUR_MAP,
    prefix: '⚡ ',
    suffix: ' ⚡',
  },

  // GLITCH / ZALGO
  {
    id: 'zalgo-custom',
    name: 'Interactive Zalgo Glitch',
    category: 'glitch',
    description: 'Live-tunable corrupted horror/cyberpunk text controlled by your Zalgo slider.',
    compatibility: 'experimental',
    compatibilityNote: 'Stacked diacritics are capped safely (max 8/glyph) and may clip in tight line-heights.',
    screenReaderSafe: false,
    tags: ['zalgo', 'glitch', 'cursed', 'horror', 'cyberpunk'],
    kind: 'zalgo',
  },
  {
    id: 'zalgo-mild',
    name: 'Soft Glitch Mist',
    category: 'glitch',
    description: 'Controlled mild diacritic distortion that keeps every word readable.',
    compatibility: 'modern',
    compatibilityNote: 'Much cleaner for bios than extreme Zalgo blocks.',
    screenReaderSafe: false,
    tags: ['glitch', 'mild', 'readable', 'aesthetic'],
    kind: 'zalgo',
    prefix: 'mild',
  },
  {
    id: 'zalgo-chaotic',
    name: 'Void Static Chaos',
    category: 'glitch',
    description: 'Heavy multi-layered vertical glitch trails for Discord memes & Halloween.',
    compatibility: 'experimental',
    compatibilityNote: 'Some platforms (Instagram/TikTok) strip extreme combining stacks.',
    screenReaderSafe: false,
    tags: ['zalgo', 'chaos', 'void', 'creepy', 'discord'],
    kind: 'zalgo',
    prefix: 'chaotic',
  },
  {
    id: 'glitch-serif-hybrid',
    name: 'Corrupted Serif',
    category: 'glitch',
    description: 'Bold Serif characters fractured with static slashes and framing.',
    compatibility: 'modern',
    compatibilityNote: 'Sharp cyberpunk glitch look without overflowing line height.',
    screenReaderSafe: false,
    tags: ['corrupted', 'cyberpunk', 'serif', 'glitch'],
    kind: 'map',
    map: BOLD_SERIF_MAP,
    combiningMark: '\u0337',
    prefix: '░▒▓ ',
    suffix: ' ▓▒░',
  },
  {
    id: 'static-redacted',
    name: 'Signal Static',
    category: 'glitch',
    description: 'Monospace text wrapped in retro CRT block interference.',
    compatibility: 'universal',
    compatibilityNote: 'Never clips vertically; safe even in tight comment threads.',
    screenReaderSafe: false,
    tags: ['static', 'crt', 'retro', 'mono', 'hacker'],
    kind: 'map',
    map: MONOSPACE_MAP,
    prefix: '▌│█║▌║ ',
    suffix: ' ║▌║█│▌',
  },
  // ADDITIONAL CURATED EDITORIAL & SOCIAL STYLES
  {
    id: 'medieval-crowned',
    name: 'Crowned Gothic',
    category: 'serif',
    description: 'Classic blackletter accented with subtle royal diamond crowns.',
    compatibility: 'universal',
    compatibilityNote: 'High visual distinction for clan leaders and music bios.',
    screenReaderSafe: false,
    tags: ['crown', 'gothic', 'royal', 'king', 'queen'],
    kind: 'map',
    map: FRAKTUR_MAP,
    prefix: '♛ ',
    suffix: ' ♛',
  },
  {
    id: 'double-struck-spaced',
    name: 'Architectural Outline',
    category: 'serif',
    description: 'Tracked-out double-struck capitals and numerals for minimalist banners.',
    compatibility: 'universal',
    compatibilityNote: 'Crisp breathing room between hollow geometric glyphs.',
    screenReaderSafe: false,
    tags: ['outline', 'spaced', 'architecture', 'banner'],
    kind: 'map',
    map: DOUBLE_STRUCK_MAP,
    joiner: ' ',
  },
  {
    id: 'bold-sans-spaced',
    name: 'Poster Bold Spaced',
    category: 'sans',
    description: 'Tracked bold geometric sans inspired by editorial poster headlines.',
    compatibility: 'universal',
    compatibilityNote: 'Stands out cleanly in Instagram captions and X hooks.',
    screenReaderSafe: false,
    tags: ['poster', 'bold', 'spaced', 'headline'],
    kind: 'map',
    map: BOLD_SANS_MAP,
    joiner: ' ',
  },
  {
    id: 'italic-quote-sans',
    name: 'Modern Quote Sans',
    category: 'sans',
    description: 'Clean slanted sans-serif paired with crisp editorial quotation marks.',
    compatibility: 'universal',
    compatibilityNote: 'Balanced modern quote card feel for WhatsApp and Threads.',
    screenReaderSafe: false,
    tags: ['quote', 'italic', 'sans', 'threads'],
    kind: 'map',
    map: ITALIC_SANS_MAP,
    prefix: '❝ ',
    suffix: ' ❞',
  },
  {
    id: 'mono-bracketed',
    name: 'Terminal Command',
    category: 'sans',
    description: 'Monospace lettering styled like a sleek developer status badge.',
    compatibility: 'universal',
    compatibilityNote: 'Popular on GitHub profiles, Discord, and X indie-hacker bios.',
    screenReaderSafe: false,
    tags: ['terminal', 'dev', 'github', 'mono', 'code'],
    kind: 'map',
    map: MONOSPACE_MAP,
    prefix: '[ ',
    suffix: ' ]',
  },
  {
    id: 'heart-script',
    name: 'Soft Heart Script',
    category: 'script',
    description: 'Warm calligraphic script flanked by clean outline hearts.',
    compatibility: 'universal',
    compatibilityNote: 'Ideal for lifestyle creators, weddings, and personal bios.',
    screenReaderSafe: false,
    tags: ['heart', 'love', 'cursive', 'bio'],
    kind: 'map',
    map: BOLD_SCRIPT_MAP,
    prefix: '♡ ',
    suffix: ' ♡',
  },
  {
    id: 'moon-cursive',
    name: 'Lunar Calligraphy',
    category: 'script',
    description: 'Dreamy crescent moon dividers framing flowing cursive text.',
    compatibility: 'universal',
    compatibilityNote: 'Renders uniformly across iOS, Android, and desktop web.',
    screenReaderSafe: false,
    tags: ['moon', 'lunar', 'cursive', 'aesthetic'],
    kind: 'map',
    map: SCRIPT_MAP,
    prefix: '☾⋆⁺₊⋆ ',
    suffix: ' ⋆⁺₊⋆☽',
  },
  {
    id: 'cloud-aesthetic',
    name: 'Soft Cloud Pill',
    category: 'enclosed',
    description: 'Petite small caps tucked inside dreamy winged parentheses.',
    compatibility: 'modern',
    compatibilityNote: 'Compact aesthetic header for Instagram highlights and TikTok.',
    screenReaderSafe: false,
    tags: ['soft', 'aesthetic', 'pill', 'wings'],
    kind: 'map',
    map: SMALL_CAPS_MAP,
    prefix: '༺ ',
    suffix: ' ༻',
  },
  {
    id: 'verified-badge-style',
    name: 'Creator Check Tag',
    category: 'enclosed',
    description: 'Crisp bold sans title accented with a clean checkmark seal.',
    compatibility: 'universal',
    compatibilityNote: 'Plain Unicode checkmark (not a platform blue-tick spoof).',
    screenReaderSafe: false,
    tags: ['check', 'creator', 'badge', 'clean'],
    kind: 'map',
    map: BOLD_SANS_MAP,
    prefix: '✦ ',
    suffix: ' ✓',
  },
  {
    id: 'winged-gothic',
    name: 'Winged Blackletter',
    category: 'creative',
    description: 'Heavy Gothic lettering paired with ornate angel-wing flanks.',
    compatibility: 'universal',
    compatibilityNote: 'Favorite display format for Discord server titles and gaming clans.',
    screenReaderSafe: false,
    tags: ['wings', 'gothic', 'discord', 'clan'],
    kind: 'map',
    map: BOLD_FRAKTUR_MAP,
    prefix: '꧁ ',
    suffix: ' ꧂',
  },
  {
    id: 'killfeed-gaming',
    name: 'Esports Killfeed',
    category: 'creative',
    description: 'Sharp cyber glyphs framed by tactical clan marks.',
    compatibility: 'universal',
    compatibilityNote: 'Compact enough for clan banners and competitive gaming profiles.',
    screenReaderSafe: false,
    tags: ['esports', 'gaming', 'pubg', 'valorant', 'clan'],
    kind: 'map',
    map: CYBER_SHARP_MAP,
    prefix: '乡 ',
    suffix: ' 乡',
  },
  {
    id: 'minimal-dot-frame',
    name: 'Editorial Axis',
    category: 'creative',
    description: 'Clean small caps balanced between symmetric nested diamonds.',
    compatibility: 'modern',
    compatibilityNote: 'Ultra-clean separator for portfolios, Notion pages, and LinkedIn.',
    screenReaderSafe: false,
    tags: ['minimal', 'diamond', 'portfolio', 'clean'],
    kind: 'map',
    map: ALL_SMALL_CAPS_MAP,
    prefix: '◈ ',
    suffix: ' ◈',
  },
];
