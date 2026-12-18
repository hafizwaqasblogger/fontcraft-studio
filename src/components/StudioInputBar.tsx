import { Check, Copy, Eraser, Sparkles, Wand2 } from 'lucide-react';
import { PLATFORM_LIMITS, SAMPLE_PRESETS } from '../engine/decoratorsData';
import { MAX_INPUT_LENGTH, countGraphemes } from '../engine/textTransforms';
import type { CaseTransformMode } from '../types/font';

interface StudioInputBarProps {
  rawInput: string;
  onChangeInput: (value: string) => void;
  caseMode: CaseTransformMode;
  onChangeCaseMode: (mode: CaseTransformMode) => void;
  selectedPlatformId: string;
  onChangePlatformId: (id: string) => void;
  onNormalizePlain: () => void;
  onCopyPlain: () => void;
  plainCopied: boolean;
  effectiveText: string;
}

const CASE_MODES: { id: CaseTransformMode; label: string }[] = [
  { id: 'original', label: 'Original' },
  { id: 'upper', label: 'UPPER' },
  { id: 'lower', label: 'lower' },
  { id: 'title', label: 'Title Case' },
  { id: 'alternating', label: 'aLtErNaTe' },
  { id: 'spaced', label: 'W i d e' },
  { id: 'reverse', label: 'esreveR' },
];

export function StudioInputBar({
  rawInput,
  onChangeInput,
  caseMode,
  onChangeCaseMode,
  selectedPlatformId,
  onChangePlatformId,
  onNormalizePlain,
  onCopyPlain,
  plainCopied,
  effectiveText,
}: StudioInputBarProps) {
  const activeLimit =
    PLATFORM_LIMITS.find((p) => p.id === selectedPlatformId) ?? PLATFORM_LIMITS[0];
  const graphemeCount = countGraphemes(effectiveText);
  const maxLimit = activeLimit.maxChars;
  const isOver = maxLimit !== null && graphemeCount > maxLimit;
  const isNear =
    maxLimit !== null && !isOver && graphemeCount >= Math.floor(maxLimit * 0.85);

  const progressClass = isOver
    ? 'fc-progress fc-progress-over'
    : isNear
      ? 'fc-progress fc-progress-warn'
      : 'fc-progress';

  return (
    <section
      id="top"
      className="border-b border-slate-200/80 bg-gradient-to-b from-slate-100/70 via-white to-white py-8 sm:py-10 dark:border-slate-800/80 dark:from-slate-900/50 dark:via-slate-950 dark:to-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>65+ Verified Unicode Styles • Live Social Bio Mockups • PNG Export</span>
          </div>
          <h1 className="font-display text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            Font Generator &amp; Bio Typography Studio
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Convert plain words into crisp Unicode fonts for Instagram, TikTok, Discord,
            WhatsApp, and gaming nicknames. Zero ads, zero tracking, 100% private.
          </p>
        </div>

        <div
          id="generator"
          className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/5 sm:p-5 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/40"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Try sample:
              </span>
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangeInput(preset.text)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-emerald-500/60 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onNormalizePlain}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                title="Convert fancy Unicode characters pasted into the box back to normal plain text"
              >
                <Wand2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                <span>Normalize to Plain</span>
              </button>

              <button
                type="button"
                onClick={onCopyPlain}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {plainCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Input</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onChangeInput('')}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                aria-label="Clear input text"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <label htmlFor="studio-text-input" className="sr-only">
            Enter your text to convert into fancy Unicode fonts
          </label>
          <textarea
            id="studio-text-input"
            value={rawInput}
            onChange={(e) => onChangeInput(e.target.value)}
            maxLength={MAX_INPUT_LENGTH}
            rows={2}
            placeholder="Type or paste your name, bio, caption, or gaming tag here..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 sm:text-lg dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400 dark:focus:bg-slate-950"
          />

          <div className="mt-3 flex flex-col justify-between gap-3 border-t border-slate-100 pt-3 lg:flex-row lg:items-center dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Case transformation">
              <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Case:
              </span>
              {CASE_MODES.map((mode) => {
                const active = caseMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChangeCaseMode(mode.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="platform-limit-select"
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Target Limit:
                </label>
                <select
                  id="platform-limit-select"
                  value={selectedPlatformId}
                  onChange={(e) => onChangePlatformId(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {PLATFORM_LIMITS.map((limit) => (
                    <option key={limit.id} value={limit.id}>
                      {limit.fieldLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex min-w-[200px] flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-code font-medium ${
                      isOver
                        ? 'text-rose-600 dark:text-rose-400'
                        : isNear
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {graphemeCount}
                    {maxLimit !== null ? ` / ${maxLimit} chars` : ' chars'}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {effectiveText.length} UTF-16 units
                  </span>
                </div>
                {maxLimit !== null && (
                  <progress
                    className={progressClass}
                    value={Math.min(graphemeCount, maxLimit)}
                    max={maxLimit}
                    aria-label={`${activeLimit.name} character usage`}
                  />
                )}
              </div>
            </div>
          </div>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {isOver
              ? `Warning: Text exceeds ${activeLimit.name}'s ${maxLimit}-character limit by ${graphemeCount - (maxLimit ?? 0)} characters.`
              : activeLimit.note}
          </p>
        </div>
      </div>
    </section>
  );
}
