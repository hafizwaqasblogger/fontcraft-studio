import { ShieldCheck, Type } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950">
              <Type className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>FontCraft Studio</span>
          </div>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Professional Unicode font generator, multi-line bio previewer, symbol studio,
            and PNG card exporter. Runs 100% locally in your browser with zero ads or tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a href="#generator" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Font Generator
          </a>
          <a href="#bio-studio" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Bio Studio
          </a>
          <a href="#symbols-studio" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Symbols
          </a>
          <a href="#card-exporter" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            PNG Exporter
          </a>
          <a href="#guides" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            SEO &amp; Platform Guide
          </a>
          <a href="#security" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Security
          </a>
          <a href="#faq" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            FAQ
          </a>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>CSP Hardened • Zero Tracking</span>
        </div>
      </div>
    </footer>
  );
}
