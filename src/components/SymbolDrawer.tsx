import { Check, Copy, Frame, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { DECORATOR_FRAMES, SYMBOL_CATEGORIES } from '../engine/decoratorsData';
import type { SymbolCategory } from '../types/font';

interface SymbolDrawerProps {
  effectiveText: string;
  onCopyText: (text: string, label: string) => void;
  onInsertIntoInput: (symbol: string) => void;
  onInsertIntoBio: (symbol: string) => void;
}

export function SymbolDrawer({
  effectiveText,
  onCopyText,
  onInsertIntoInput,
  onInsertIntoBio,
}: SymbolDrawerProps) {
  const [activeTab, setActiveTab] = useState<SymbolCategory['id']>('dividers');
  const [clickAction, setClickAction] = useState<'copy' | 'input' | 'bio'>('copy');
  const [lastPicked, setLastPicked] = useState<string | null>(null);

  const currentCategory =
    SYMBOL_CATEGORIES.find((c) => c.id === activeTab) ?? SYMBOL_CATEGORIES[0];

  const handleSymbolClick = (value: string, label: string) => {
    if (clickAction === 'copy') {
      onCopyText(value, `Symbol: ${label}`);
    } else if (clickAction === 'input') {
      onInsertIntoInput(value);
    } else {
      onInsertIntoBio(value);
    }
    setLastPicked(value);
    window.setTimeout(() => setLastPicked(null), 1200);
  };

  const sampleText = (effectiveText || 'FontCraft').slice(0, 40);

  return (
    <section
      id="symbols-studio"
      className="border-t border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Symbol, Kaomoji &amp; Frame Studio</span>
            </span>
            <h2 className="font-display mt-1 text-3xl text-slate-900 sm:text-4xl dark:text-white">
              Aesthetic Symbols, Gaming Tags &amp; Border Wrappers
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Click any symbol, divider, clan tag, or kaomoji to copy immediately—or switch
              click mode to inject directly into your input box or Bio Composer.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
            role="group"
            aria-label="Symbol click behavior"
          >
            <button
              type="button"
              onClick={() => setClickAction('copy')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                clickAction === 'copy'
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Click to Copy</span>
            </button>
            <button
              type="button"
              onClick={() => setClickAction('input')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                clickAction === 'input'
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Insert to Input</span>
            </button>
            <button
              type="button"
              onClick={() => setClickAction('bio')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                clickAction === 'bio'
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send to Bio</span>
            </button>
          </div>
        </div>

        {/* Symbol Tabs */}
        <div className="mb-5 flex flex-wrap gap-2">
          {SYMBOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === cat.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {currentCategory.items.map((item) => {
            const isPicked = lastPicked === item.value;
            return (
              <button
                key={`${item.label}-${item.value}`}
                type="button"
                onClick={() => handleSymbolClick(item.value, item.label)}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-all hover:border-emerald-400 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-slate-900 dark:text-white">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                </div>
                {isPicked ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Live Frame Wrapper Gallery */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="mb-4 flex items-center gap-2">
            <Frame className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              One-Click Border &amp; Wing Wrappers (Live Preview)
            </h3>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {DECORATOR_FRAMES.filter((f) => f.id !== 'none').map((frame) => {
              const wrapped = `${frame.left}${sampleText}${frame.right}`;
              const isPicked = lastPicked === wrapped;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => {
                    onCopyText(wrapped, `Frame: ${frame.name}`);
                    setLastPicked(wrapped);
                    window.setTimeout(() => setLastPicked(null), 1200);
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-emerald-500/50"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {wrapped}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {frame.name} • {frame.category}
                    </div>
                  </div>
                  {isPicked ? (
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
