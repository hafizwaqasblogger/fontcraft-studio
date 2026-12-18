import { Copy, History, Plus, Trash2, X } from 'lucide-react';
import type { HistoryEntry } from '../types/font';

interface HistoryDrawerProps {
  isOpen: boolean;
  entries: HistoryEntry[];
  onClose: () => void;
  onCopyItem: (text: string, styleName: string) => void;
  onAddToBio: (text: string) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryDrawer({
  isOpen,
  entries,
  onClose,
  onCopyItem,
  onAddToBio,
  onDeleteItem,
  onClearAll,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <h2
              id="history-drawer-title"
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Local Clipboard History
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close history drawer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {entries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                No copied fonts yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Whenever you copy a styled font, symbol, or bio, it is saved safely in
                your browser’s local storage for quick reuse.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {entry.styleName}
                  </span>
                  <span>
                    {new Date(entry.copiedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <div className="mt-1.5 break-words text-sm text-slate-900 dark:text-white">
                  {entry.text}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCopyItem(entry.text, entry.styleName)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-600 dark:bg-slate-100 dark:text-slate-950"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToBio(entry.text)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Plus className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      <span>+ Bio</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteItem(entry.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                    aria-label="Remove history entry"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
