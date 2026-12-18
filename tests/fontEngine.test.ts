import assert from 'node:assert/strict';
import test from 'node:test';
import { BIO_TEMPLATES, DECORATOR_FRAMES, PLATFORM_LIMITS } from '../src/engine/decoratorsData';
import { SEO_FAQS } from '../src/engine/seoContent';
import {
  DEFAULT_ZALGO_OPTIONS,
  MAX_INPUT_LENGTH,
  MAX_ZALGO_MARKS_PER_CHAR,
  applyCaseTransform,
  countGraphemes,
  inspectUnicode,
  normalizeFancyToPlain,
  sanitizeInputLength,
  transformText,
} from '../src/engine/textTransforms';
import { FONT_STYLES } from '../src/engine/unicodeMaps';
import { isHistoryArray, isStringArray } from '../src/utils/security';

test('FONT_STYLES contains 60+ unique styles without duplicate IDs', () => {
  assert.ok(FONT_STYLES.length >= 60, `Expected >= 60 styles, got ${FONT_STYLES.length}`);
  const ids = new Set(FONT_STYLES.map((s) => s.id));
  assert.equal(ids.size, FONT_STYLES.length, 'Duplicate font style ID found');
});

test('Official Unicode Letterlike Symbols exceptions are mapped accurately', () => {
  const byId = (id: string) => {
    const found = FONT_STYLES.find((s) => s.id === id);
    assert.ok(found, `Missing style ${id}`);
    return found;
  };

  // Italic Serif h -> U+210E
  const italicOut = transformText('h', byId('italic-serif'));
  assert.equal(italicOut, '\u210e');

  // Cursive Script exceptions B, E, F, H, I, L, M, R, e, g, o
  const scriptOut = transformText('BEFHILMRego', byId('cursive-script'));
  assert.equal(
    scriptOut,
    '\u212c\u2130\u2131\u210b\u2110\u2112\u2133\u211b\u212f\u210a\u2134'
  );

  // Fraktur exceptions C, H, I, R, Z
  const frakturOut = transformText('CHIRZ', byId('fraktur-gothic'));
  assert.equal(frakturOut, '\u212d\u210c\u2111\u211c\u2128');

  // Double-Struck exceptions C, H, N, P, Q, R, Z
  const dsOut = transformText('CHNPQRZ', byId('double-struck'));
  assert.equal(dsOut, '\u2102\u210d\u2115\u2119\u211a\u211d\u2124');
});

test('All font styles transform sample text safely and non-empty', () => {
  for (const style of FONT_STYLES) {
    const output = transformText('Hello 2026!', style, DEFAULT_ZALGO_OPTIONS);
    assert.ok(output.length > 0, `Style ${style.id} returned empty string`);
  }
});

test('Reverse-map styles preserve line breaks while reversing each line', () => {
  const upsideDown = FONT_STYLES.find((s) => s.id === 'upside-down');
  assert.ok(upsideDown);
  const out = transformText('ab\ncd', upsideDown);
  const lines = out.split('\n');
  assert.equal(lines.length, 2);
  assert.equal(lines[0], 'qɐ');
  assert.equal(lines[1], 'pɔ');
});

test('Case transformations behave accurately', () => {
  assert.equal(applyCaseTransform('hello world', 'upper'), 'HELLO WORLD');
  assert.equal(applyCaseTransform('HELLO WORLD', 'lower'), 'hello world');
  assert.equal(applyCaseTransform('hello WORLD', 'title'), 'Hello World');
  assert.equal(applyCaseTransform('abcd', 'alternating'), 'AbCd');
  assert.equal(applyCaseTransform('abc', 'spaced'), 'a b c');
  assert.equal(applyCaseTransform('abc', 'reverse'), 'cba');
});

test('Zalgo generator enforces MAX_ZALGO_MARKS_PER_CHAR and determinism', () => {
  const zalgoStyle = FONT_STYLES.find((s) => s.id === 'zalgo-custom');
  assert.ok(zalgoStyle);

  const opts = { intensity: 3 as const, top: true, middle: true, bottom: true, seed: 42 };
  const out1 = transformText('ABC', zalgoStyle, opts);
  const out2 = transformText('ABC', zalgoStyle, opts);
  assert.equal(out1, out2, 'Deterministic Zalgo output should match for same seed');

  // Ensure total combining marks per glyph stays strictly bounded
  const maxAllowedLen = 3 * (1 + MAX_ZALGO_MARKS_PER_CHAR);
  assert.ok(
    Array.from(out1).length <= maxAllowedLen,
    `Zalgo exceeded safe mark bound: ${Array.from(out1).length} > ${maxAllowedLen}`
  );
});

test('sanitizeInputLength caps by Unicode codepoints without splitting surrogate pairs', () => {
  const boldStyle = FONT_STYLES.find((s) => s.id === 'bold-serif');
  assert.ok(boldStyle);
  const fancy = transformText('A'.repeat(2500), boldStyle);
  const capped = sanitizeInputLength(fancy, MAX_INPUT_LENGTH);
  assert.equal(Array.from(capped).length, MAX_INPUT_LENGTH);
  // Check no lone UTF-16 surrogates remain
  assert.ok(!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(capped));
});

test('normalizeFancyToPlain reverts stylized Unicode back to ASCII', () => {
  const boldSans = FONT_STYLES.find((s) => s.id === 'bold-sans');
  const fullwidth = FONT_STYLES.find((s) => s.id === 'vaporwave-fullwidth');
  assert.ok(boldSans && fullwidth);

  const stylized = transformText('FontCraft 2026', boldSans);
  assert.equal(normalizeFancyToPlain(stylized), 'FontCraft 2026');

  const wide = transformText('Hello', fullwidth);
  assert.equal(normalizeFancyToPlain(wide), 'Hello');
});

test('Decorator frames, templates, limits, and FAQs are valid and non-empty', () => {
  assert.ok(DECORATOR_FRAMES.length >= 15);
  assert.ok(BIO_TEMPLATES.length >= 4);
  assert.ok(PLATFORM_LIMITS.length >= 6);
  assert.ok(SEO_FAQS.length >= 10);
});

test('inspectUnicode and countGraphemes handle astral-plane math characters properly', () => {
  const boldSans = FONT_STYLES.find((s) => s.id === 'bold-sans');
  assert.ok(boldSans);
  const styled = transformText('Hi', boldSans);
  assert.equal(countGraphemes(styled), 2);
  const info = inspectUnicode(styled);
  assert.equal(info.length, 2);
  assert.equal(info[0].utf16Units, 2);
  assert.equal(info[0].categoryHint, 'Mathematical Alphanumeric Symbols');
});

test('Security validators reject malformed or oversized storage payloads', () => {
  const strValidator = isStringArray(3, 10);
  assert.equal(strValidator(['ok', 'fine']), true);
  assert.equal(strValidator(['too-long-string-exceeds-ten']), false);
  assert.equal(strValidator(['a', 'b', 'c', 'd']), false);
  assert.equal(strValidator([123]), false);

  assert.equal(
    isHistoryArray([{ id: '1', text: 'abc', styleName: 'Bold', copiedAt: 123 }]),
    true
  );
  assert.equal(isHistoryArray([{ id: '1', text: 42 }]), false);
});
