import { History, Moon, ShieldCheck, Sun, Type } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  historyCount: number;
  onOpenHistory: () => void;
  favoritesCount: number;
}

export function Header({
  theme,
  onToggleTheme,
  historyCount,
  onOpenHistory,
  favoritesCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90 dark:text-slate-50"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white shadow-sm ring-1 ring-slate-700/40 dark:bg-emerald-500 dark:text-slate-950">
            <Type className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight">
              FontCraft<span className="text-emerald-600 dark:text-emerald-400">Studio</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Unicode Typography Suite
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300"
        >
          <a
            href="#generator"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            Fonts
          </a>
          <a
            href="#bio-studio"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            Bio Studio
          </a>
          <a
            href="#symbols-studio"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            Symbols &amp; Frames
          </a>
          <a
            href="#card-exporter"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            PNG Card
          </a>
          <a
            href="#guides"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            Platform Guides
          </a>
          <a
            href="#faq"
            className="rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <span
            className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 sm:inline-flex dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
            title="Zero server calls, strict CSP, and no user tracking"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>100% Client-Side</span>
          </span>

          {favoritesCount > 0 && (
            <span className="hidden rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 md:inline-flex dark:bg-amber-500/15 dark:text-amber-300">
              {favoritesCount} Starred
            </span>
          )}

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={`Open copy history (${historyCount} items)`}
          >
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            <span>History</span>
            {historyCount > 0 && (
              <span className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                {historyCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
