import { Check, Code2, Copy, Image as ImageIcon, Plus, Star } from 'lucide-react';
import type { FontStyleDefinition } from '../types/font';

interface FontCardProps {
  styleDef: FontStyleDefinition;
  renderedText: string;
  previewScale: 1 | 2 | 3 | 4 | 5;
  isFavorite: boolean;
  isCopied: boolean;
  onCopy: (text: string, styleName: string, styleId: string) => void;
  onToggleFavorite: (styleId: string) => void;
  onAddToBio: (text: string) => void;
  onInspect: (styleDef: FontStyleDefinition, renderedText: string) => void;
  onSendToCard: (text: string) => void;
}

const COMPATIBILITY_STYLES: Record<
  FontStyleDefinition['compatibility'],
  { label: string; badgeClass: string }
> = {
  universal: {
    label: 'Universal',
    badgeClass:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  },
  modern: {
    label: 'Modern OS',
    badgeClass:
      'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300',
  },
  experimental: {
    label: 'Experimental',
    badgeClass:
      'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  },
};

export function FontCard({
  styleDef,
  renderedText,
  previewScale,
  isFavorite,
  isCopied,
  onCopy,
  onToggleFavorite,
  onAddToBio,
  onInspect,
  onSendToCard,
}: FontCardProps) {
  const compat = COMPATIBILITY_STYLES[styleDef.compatibility];
  const sizeClass = `preview-size-${previewScale}`;
  const displayOutput = renderedText || 'FontCraft Studio';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-emerald-400/70 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-emerald-500/50">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {styleDef.name}
            </h3>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${compat.badgeClass}`}
              title={styleDef.compatibilityNote}
            >
              {compat.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(styleDef.id)}
            className={`rounded-lg p-1.5 transition-colors ${
              isFavorite
                ? 'text-amber-500 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-500/10'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
            aria-label={
              isFavorite
                ? `Remove ${styleDef.name} from favorites`
                : `Save ${styleDef.name} to favorites`
            }
            aria-pressed={isFavorite}
          >
            <Star
              className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onCopy(displayOutput, styleDef.name, styleDef.id)}
          className={`mt-3 block w-full cursor-pointer break-words rounded-xl bg-slate-50/80 px-3.5 py-3 text-left text-slate-900 transition-colors hover:bg-emerald-50/60 dark:bg-slate-950/70 dark:text-slate-50 dark:hover:bg-emerald-950/30 ${sizeClass}`}
          title="Click anywhere on preview to copy"
        >
          {displayOutput}
        </button>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {styleDef.description}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onAddToBio(displayOutput)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            title="Append this line into the Multi-Line Bio Studio"
          >
            <Plus className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>Bio</span>
          </button>

          <button
            type="button"
            onClick={() => onSendToCard(displayOutput)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            title="Export this styled text as a PNG typography card"
          >
            <ImageIcon className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
            <span>PNG</span>
          </button>

          <button
            type="button"
            onClick={() => onInspect(styleDef, displayOutput)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            title="Inspect exact Unicode codepoints and compare styles"
          >
            <Code2 className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span>Inspect</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onCopy(displayOutput, styleDef.name, styleDef.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
            isCopied
              ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
              : 'bg-slate-900 text-white hover:bg-emerald-600 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-emerald-400'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
