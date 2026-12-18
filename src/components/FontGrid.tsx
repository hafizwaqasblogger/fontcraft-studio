import { Dices, Filter, Search, ShieldAlert, SlidersHorizontal, Sparkles } from 'lucide-react';
import { DECORATOR_FRAMES } from '../engine/decoratorsData';
import { transformText } from '../engine/textTransforms';
import type {
  DecoratorFrame,
  FontCategory,
  FontStyleDefinition,
  ZalgoOptions,
} from '../types/font';
import { FontCard } from './FontCard';

interface FontGridProps {
  styles: FontStyleDefinition[];
  effectiveText: string;
  activeCategory: FontCategory;
  onSelectCategory: (cat: FontCategory) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  universalOnly: boolean;
  onToggleUniversalOnly: () => void;
  previewScale: 1 | 2 | 3 | 4 | 5;
  onChangePreviewScale: (scale: 1 | 2 | 3 | 4 | 5) => void;
  activeFrameId: string;
  onChangeFrameId: (id: string) => void;
  zalgoOpts: ZalgoOptions;
  onChangeZalgoOpts: (opts: ZalgoOptions) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  copiedStyleId: string | null;
  onCopy: (text: string, styleName: string, styleId: string) => void;
  onAddToBio: (text: string) => void;
  onInspect: (styleDef: FontStyleDefinition, renderedText: string) => void;
  onSendToCard: (text: string) => void;
}

const CATEGORIES: { id: FontCategory; label: string }[] = [
  { id: 'all', label: 'All Fonts' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'serif', label: 'Serif & Classic' },
  { id: 'sans', label: 'Sans & Modern' },
  { id: 'script', label: 'Script & Cursive' },
  { id: 'enclosed', label: 'Bubble & Badges' },
  { id: 'creative', label: 'Creative & Gaming' },
  { id: 'glitch', label: 'Glitch / Zalgo' },
];

export function FontGrid({
  styles,
  effectiveText,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onChangeSearch,
  universalOnly,
  onToggleUniversalOnly,
  previewScale,
  onChangePreviewScale,
  activeFrameId,
  onChangeFrameId,
  zalgoOpts,
  onChangeZalgoOpts,
  favorites,
  onToggleFavorite,
  copiedStyleId,
  onCopy,
  onAddToBio,
  onInspect,
  onSendToCard,
}: FontGridProps) {
  const activeFrame: DecoratorFrame | null =
    activeFrameId === 'none'
      ? null
      : (DECORATOR_FRAMES.find((f) => f.id === activeFrameId) ?? null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryCounts: Record<FontCategory, number> = {
    all: styles.length,
    favorites: favorites.length,
    serif: styles.filter((s) => s.category === 'serif').length,
    sans: styles.filter((s) => s.category === 'sans').length,
    script: styles.filter((s) => s.category === 'script').length,
    enclosed: styles.filter((s) => s.category === 'enclosed').length,
    creative: styles.filter((s) => s.category === 'creative').length,
    glitch: styles.filter((s) => s.category === 'glitch').length,
  };

  const filtered = styles.filter((style) => {
    if (activeCategory === 'favorites' && !favorites.includes(style.id)) {
      return false;
    }
    if (
      activeCategory !== 'all' &&
      activeCategory !== 'favorites' &&
      style.category !== activeCategory
    ) {
      return false;
    }
    if (universalOnly && style.compatibility !== 'universal') {
      return false;
    }
    if (normalizedQuery) {
      const hay = `${style.name} ${style.description} ${style.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const showZalgoControls =
    activeCategory === 'glitch' ||
    normalizedQuery.includes('zalgo') ||
    normalizedQuery.includes('glitch');

  return (
    <section className="py-8 sm:py-10" aria-label="Generated Font Styles">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-4">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? 'bg-black/15 text-current'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter & Studio Toolbar */}
        <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 lg:grid-cols-12 lg:items-center dark:border-slate-800 dark:bg-slate-900/80">
          <div className="relative lg:col-span-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="font-style-search" className="sr-only">
              Search font styles
            </label>
            <input
              id="font-style-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Filter styles (e.g. cursive, gothic, bubble, gaming)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-4">
            <Sparkles className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <label
              htmlFor="frame-wrapper-select"
              className="text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Wrap Frame:
            </label>
            <select
              id="frame-wrapper-select"
              value={activeFrameId}
              onChange={(e) => onChangeFrameId(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              {DECORATOR_FRAMES.map((frame) => (
                <option key={frame.id} value={frame.id}>
                  {frame.id === 'none'
                    ? 'No Border Frame'
                    : `${frame.name} (${frame.left.trim()}…${frame.right.trim()})`}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-4 lg:justify-end">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={universalOnly}
                onChange={onToggleUniversalOnly}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <Filter className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              <span>Universal Safe Only</span>
            </label>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <label
                htmlFor="preview-scale-range"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Size
              </label>
              <input
                id="preview-scale-range"
                type="range"
                min={1}
                max={5}
                step={1}
                value={previewScale}
                onChange={(e) =>
                  onChangePreviewScale(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
                }
                className="w-20 accent-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Interactive Zalgo Glitch Controls */}
        {showZalgoControls && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Zalgo Chaos Controller (Safely capped at max 8 combining marks/glyph to prevent browser lag)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Intensity:
                </span>
                {([1, 2, 3] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => onChangeZalgoOpts({ ...zalgoOpts, intensity: lvl })}
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      zalgoOpts.intensity === lvl
                        ? 'bg-amber-600 text-white'
                        : 'bg-white text-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {lvl === 1 ? 'Mild' : lvl === 2 ? 'Medium' : 'Chaotic'}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={zalgoOpts.top}
                  onChange={(e) =>
                    onChangeZalgoOpts({ ...zalgoOpts, top: e.target.checked })
                  }
                  className="rounded accent-amber-600"
                />
                Top
              </label>

              <label className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={zalgoOpts.middle}
                  onChange={(e) =>
                    onChangeZalgoOpts({ ...zalgoOpts, middle: e.target.checked })
                  }
                  className="rounded accent-amber-600"
                />
                Middle
              </label>

              <label className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={zalgoOpts.bottom}
                  onChange={(e) =>
                    onChangeZalgoOpts({ ...zalgoOpts, bottom: e.target.checked })
                  }
                  className="rounded accent-amber-600"
                />
                Bottom
              </label>

              <button
                type="button"
                onClick={() =>
                  onChangeZalgoOpts({ ...zalgoOpts, seed: zalgoOpts.seed + 7 })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-950"
              >
                <Dices className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-roll Glitch</span>
              </button>
            </div>
          </div>
        )}

        {/* Font Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
              {activeCategory === 'favorites'
                ? 'No favorite styles starred yet.'
                : 'No font styles match your current filters.'}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {activeCategory === 'favorites'
                ? 'Click the star icon on any font card to pin your go-to styles here.'
                : 'Try clearing your search keyword or turning off the Universal Safe filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onChangeSearch('');
                if (universalOnly) onToggleUniversalOnly();
              }}
              className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Show All {styles.length} Fonts
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((styleDef) => {
              const sourceText = effectiveText || 'FontCraft Studio';
              const rendered = transformText(
                sourceText,
                styleDef,
                zalgoOpts,
                activeFrame
              );
              return (
                <FontCard
                  key={styleDef.id}
                  styleDef={styleDef}
                  renderedText={rendered}
                  previewScale={previewScale}
                  isFavorite={favorites.includes(styleDef.id)}
                  isCopied={copiedStyleId === styleDef.id}
                  onCopy={onCopy}
                  onToggleFavorite={onToggleFavorite}
                  onAddToBio={onAddToBio}
                  onInspect={onInspect}
                  onSendToCard={onSendToCard}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
