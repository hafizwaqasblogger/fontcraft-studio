import { Check, Code2, Copy, Info, X } from 'lucide-react';
import { useState } from 'react';
import { inspectUnicode, transformText } from '../engine/textTransforms';
import { FONT_STYLES } from '../engine/unicodeMaps';
import type { FontStyleDefinition, ZalgoOptions } from '../types/font';

interface UnicodeInspectorModalProps {
  styleDef: FontStyleDefinition | null;
  renderedText: string;
  sourceText: string;
  zalgoOpts: ZalgoOptions;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

export function UnicodeInspectorModal({
  styleDef,
  renderedText,
  sourceText,
  zalgoOpts,
  onClose,
  onCopy,
}: UnicodeInspectorModalProps) {
  const [compareId, setCompareId] = useState<string>('bold-sans');
  const [copiedInspect, setCopiedInspect] = useState(false);

  if (!styleDef) return null;

  const codepoints = inspectUnicode(renderedText, 48);
  const compareStyle =
    FONT_STYLES.find((s) => s.id === compareId) ?? FONT_STYLES[0];
  const compareOutput = transformText(
    sourceText || 'FontCraft Studio',
    compareStyle,
    zalgoOpts
  );

  const handleCopy = () => {
    onCopy(renderedText, styleDef.name);
    setCopiedInspect(true);
    window.setTimeout(() => setCopiedInspect(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unicode &amp; Style Inspector</span>
            </span>
            <h2
              id="inspector-modal-title"
              className="mt-1 text-xl font-bold text-slate-900 dark:text-white"
            >
              {styleDef.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close inspector modal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Selected Style ({styleDef.name})
            </div>
            <div className="break-words text-lg font-medium text-slate-900 dark:text-white">
              {renderedText}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              {copiedInspect ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Output</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="compare-style-select"
                className="text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                Compare With
              </label>
              <select
                id="compare-style-select"
                value={compareId}
                onChange={(e) => setCompareId(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {FONT_STYLES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="break-words text-lg font-medium text-slate-900 dark:text-white">
              {compareOutput}
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {compareStyle.compatibilityNote}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <strong>Compatibility &amp; Accessibility Note:</strong>{' '}
            {styleDef.compatibilityNote} Use stylized Unicode glyphs for visual bio
            accents, not primary website SEO headings or body text.
          </div>
        </div>

        <div className="mt-5">
          <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Codepoint Breakdown (First {codepoints.length} Glyphs)
          </h3>
          <div className="max-h-60 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 font-semibold">Glyph</th>
                  <th className="px-3 py-2 font-semibold">Codepoint</th>
                  <th className="px-3 py-2 font-semibold">UTF-16 Units</th>
                  <th className="px-3 py-2 font-semibold">Unicode Block</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {codepoints.map((cp, idx) => (
                  <tr
                    key={`${cp.codepoint}-${idx}`}
                    className="bg-white dark:bg-slate-900"
                  >
                    <td className="px-3 py-1.5 text-base font-medium text-slate-900 dark:text-white">
                      {cp.char === ' ' ? '␣' : cp.char}
                    </td>
                    <td className="font-code px-3 py-1.5 text-emerald-700 dark:text-emerald-400">
                      {cp.codepoint}
                    </td>
                    <td className="font-code px-3 py-1.5 text-slate-600 dark:text-slate-300">
                      {cp.utf16Units}
                    </td>
                    <td className="px-3 py-1.5 text-slate-500 dark:text-slate-400">
                      {cp.categoryHint}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
