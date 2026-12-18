import { AlignCenter, AlignLeft, Download, Image as ImageIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CardAspectId, CardThemeId } from '../types/font';
import {
  CARD_ASPECTS,
  CARD_THEMES,
  downloadCanvasAsPng,
  renderTypographyCard,
  type CanvasFontFamily,
} from '../utils/canvasExport';

interface CardExporterProps {
  cardText: string;
  onChangeCardText: (text: string) => void;
}

export function CardExporter({ cardText, onChangeCardText }: CardExporterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [caption, setCaption] = useState('@fontcraft.studio');
  const [themeId, setThemeId] = useState<CardThemeId>('obsidian');
  const [aspectId, setAspectId] = useState<CardAspectId>('landscape');
  const [fontFamily, setFontFamily] = useState<CanvasFontFamily>('serif');
  const [fontSizePx, setFontSizePx] = useState<number>(72);
  const [align, setAlign] = useState<'left' | 'center'>('center');

  useEffect(() => {
    if (!canvasRef.current) return;
    renderTypographyCard(canvasRef.current, {
      text: cardText,
      caption,
      themeId,
      aspectId,
      fontFamily,
      fontSizePx,
      align,
    });
  }, [cardText, caption, themeId, aspectId, fontFamily, fontSizePx, align]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    renderTypographyCard(canvasRef.current, {
      text: cardText,
      caption,
      themeId,
      aspectId,
      fontFamily,
      fontSizePx,
      align,
    });
    downloadCanvasAsPng(canvasRef.current, `fontcraft-${aspectId}-card.png`);
  };

  return (
    <section
      id="card-exporter"
      className="border-t border-slate-200/80 bg-white py-12 sm:py-16 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>High-Res Typography Card Studio</span>
          </span>
          <h2 className="font-display mt-1 text-3xl text-slate-900 sm:text-4xl dark:text-white">
            Export Clean PNG Quote &amp; Banner Cards
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Need a visual graphic for an Instagram carousel, WhatsApp status, or X header?
            Render your styled Unicode text or editorial quote straight onto a crisp,
            watermark-free PNG card locally in your browser.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <label
                htmlFor="card-main-text"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Headline / Quote Text
              </label>
              <textarea
                id="card-main-text"
                rows={3}
                maxLength={400}
                value={cardText}
                onChange={(e) => onChangeCardText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="card-caption-input"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Optional Attribution / Handle
              </label>
              <input
                id="card-caption-input"
                type="text"
                maxLength={80}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g. @yourhandle or Brand Tagline"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Studio Palette
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CARD_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-all ${
                      themeId === t.id
                        ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900 ring-1 ring-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    <span className={`h-4 w-4 shrink-0 rounded-full border ${t.swatchClass}`} />
                    <span className="truncate">{t.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="card-aspect-select"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Aspect Ratio
                </label>
                <select
                  id="card-aspect-select"
                  value={aspectId}
                  onChange={(e) => setAspectId(e.target.value as CardAspectId)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  {(Object.keys(CARD_ASPECTS) as CardAspectId[]).map((key) => (
                    <option key={key} value={key}>
                      {CARD_ASPECTS[key].label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="card-font-select"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Base Typeface
                </label>
                <select
                  id="card-font-select"
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value as CanvasFontFamily)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value="serif">Instrument Serif</option>
                  <option value="sans">Plus Jakarta Sans</option>
                  <option value="mono">JetBrains Mono</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex-1">
                <label
                  htmlFor="card-size-range"
                  className="mb-1 flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <span>Text Size</span>
                  <span className="font-code">{fontSizePx}px</span>
                </label>
                <input
                  id="card-size-range"
                  type="range"
                  min={40}
                  max={116}
                  step={4}
                  value={fontSizePx}
                  onChange={(e) => setFontSizePx(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => setAlign('left')}
                  className={`rounded-lg p-1.5 ${
                    align === 'left'
                      ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-500'
                  }`}
                  aria-label="Align text left"
                >
                  <AlignLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setAlign('center')}
                  className={`rounded-lg p-1.5 ${
                    align === 'center'
                      ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-500'
                  }`}
                  aria-label="Align text center"
                >
                  <AlignCenter className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Crisp PNG ({CARD_ASPECTS[aspectId].width}×{CARD_ASPECTS[aspectId].height})</span>
            </button>
          </div>

          {/* Live Canvas Preview */}
          <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-100/80 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
            <canvas
              ref={canvasRef}
              aria-label="Live typography card export preview"
              className="max-h-[460px] w-auto max-w-full rounded-xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
