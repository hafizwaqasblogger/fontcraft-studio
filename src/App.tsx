import { useCallback, useEffect, useMemo, useState } from 'react';
import { BioComposer } from './components/BioComposer';
import { CardExporter } from './components/CardExporter';
import { FontGrid } from './components/FontGrid';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SeoArticleSection } from './components/SeoArticleSection';
import { StudioInputBar } from './components/StudioInputBar';
import { SymbolDrawer } from './components/SymbolDrawer';
import { UnicodeInspectorModal } from './components/UnicodeInspectorModal';
import { BIO_TEMPLATES } from './engine/decoratorsData';
import {
  DEFAULT_ZALGO_OPTIONS,
  MAX_INPUT_LENGTH,
  applyCaseTransform,
  normalizeFancyToPlain,
  sanitizeInputLength,
} from './engine/textTransforms';
import { FONT_STYLES } from './engine/unicodeMaps';
import type {
  CaseTransformMode,
  FontCategory,
  FontStyleDefinition,
  HistoryEntry,
  ZalgoOptions,
} from './types/font';
import {
  copyToClipboard,
  isHistoryArray,
  isStringArray,
  safeStorageGet,
  safeStorageSet,
} from './utils/security';

const DEFAULT_BIO_TEMPLATE = BIO_TEMPLATES[0];

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [rawInput, setRawInput] = useState<string>('FontCraft Studio 2026');
  const [caseMode, setCaseMode] = useState<CaseTransformMode>('original');
  const [selectedPlatformId, setSelectedPlatformId] = useState<string>('instagram');
  const [activeCategory, setActiveCategory] = useState<FontCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [universalOnly, setUniversalOnly] = useState<boolean>(false);
  const [previewScale, setPreviewScale] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [activeFrameId, setActiveFrameId] = useState<string>('none');
  const [zalgoOpts, setZalgoOpts] = useState<ZalgoOptions>(DEFAULT_ZALGO_OPTIONS);

  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);
  const [copiedStyleId, setCopiedStyleId] = useState<string | null>(null);
  const [plainCopied, setPlainCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Bio Composer state
  const [bioDisplayName, setBioDisplayName] = useState<string>(
    DEFAULT_BIO_TEMPLATE.displayName
  );
  const [bioHandle, setBioHandle] = useState<string>(DEFAULT_BIO_TEMPLATE.handle);
  const [bioText, setBioText] = useState<string>(
    DEFAULT_BIO_TEMPLATE.lines.join('\n')
  );

  // Card PNG exporter text
  const [cardText, setCardText] = useState<string>('Create with intention.');

  // Unicode Inspector modal state
  const [inspectedItem, setInspectedItem] = useState<{
    styleDef: FontStyleDefinition;
    renderedText: string;
  } | null>(null);

  // Hydrate persisted user preferences safely after mount
  useEffect(() => {
    const savedTheme = safeStorageGet<'dark' | 'light'>(
      'theme',
      (v): v is 'dark' | 'light' => v === 'dark' || v === 'light',
      'dark'
    );
    setTheme(savedTheme);

    const savedFavs = safeStorageGet<string[]>(
      'favorites',
      isStringArray(80, 64),
      ['bold-sans', 'cursive-script', 'fraktur-gothic']
    );
    setFavorites(savedFavs);

    const savedHistory = safeStorageGet<HistoryEntry[]>(
      'history',
      isHistoryArray,
      []
    );
    setHistory(savedHistory);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeStorageSet('theme', theme);
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const recordHistory = useCallback((text: string, styleName: string) => {
    const trimmed = sanitizeInputLength(text, 2000);
    if (!trimmed) return;
    setHistory((prev) => {
      const filtered = prev.filter(
        (item) => !(item.text === trimmed && item.styleName === styleName)
      );
      const next: HistoryEntry[] = [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          text: trimmed,
          styleName,
          copiedAt: Date.now(),
        },
        ...filtered,
      ].slice(0, 20);
      safeStorageSet('history', next);
      return next;
    });
  }, []);

  const effectiveText = useMemo(() => {
    const bounded = sanitizeInputLength(rawInput, MAX_INPUT_LENGTH);
    return applyCaseTransform(bounded, caseMode);
  }, [rawInput, caseMode]);

  const handleCopyFont = useCallback(
    async (text: string, styleName: string, styleId?: string) => {
      const ok = await copyToClipboard(text);
      if (ok) {
        if (styleId) {
          setCopiedStyleId(styleId);
          window.setTimeout(() => {
            setCopiedStyleId((prev) => (prev === styleId ? null : prev));
          }, 1600);
        }
        recordHistory(text, styleName);
        showToast(`Copied ${styleName} to clipboard`);
      } else {
        showToast('Clipboard blocked by browser — please select and copy manually');
      }
    },
    [recordHistory, showToast]
  );

  const handleCopyPlain = useCallback(async () => {
    const target = effectiveText || 'FontCraft Studio';
    const ok = await copyToClipboard(target);
    if (ok) {
      setPlainCopied(true);
      window.setTimeout(() => setPlainCopied(false), 1600);
      showToast('Copied plain text to clipboard');
    }
  }, [effectiveText, showToast]);

  const handleNormalizePlain = useCallback(() => {
    setRawInput((prev) => normalizeFancyToPlain(prev));
    setCaseMode('original');
    showToast('Normalized stylized Unicode back to plain text');
  }, [showToast]);

  const handleToggleFavorite = useCallback((styleId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(styleId)
        ? prev.filter((id) => id !== styleId)
        : [...prev, styleId];
      safeStorageSet('favorites', next);
      return next;
    });
  }, []);

  const handleAddToBio = useCallback(
    (line: string) => {
      setBioText((prev) => {
        const next = prev.trim() ? `${prev}\n${line}` : line;
        return sanitizeInputLength(next, MAX_INPUT_LENGTH);
      });
      showToast('Added line to Bio Studio');
    },
    [showToast]
  );

  const handleSendToCard = useCallback((text: string) => {
    setCardText(sanitizeInputLength(text, 400));
    const el = document.getElementById('card-exporter');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleInsertIntoInput = useCallback(
    (symbol: string) => {
      setRawInput((prev) => sanitizeInputLength(`${prev}${symbol}`, MAX_INPUT_LENGTH));
      showToast('Inserted symbol into generator input');
    },
    [showToast]
  );

  const handleDeleteHistoryItem = useCallback((id: string) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      safeStorageSet('history', next);
      return next;
    });
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    safeStorageSet('history', []);
    showToast('Cleared clipboard history');
  }, [showToast]);

  return (
    <div className="fc-studio-grid min-h-screen bg-[var(--fc-bg)] text-[var(--fc-ink)]">
      <a
        href="#generator"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to Font Generator
      </a>

      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        historyCount={history.length}
        onOpenHistory={() => setHistoryOpen(true)}
        favoritesCount={favorites.length}
      />

      <main>
        <StudioInputBar
          rawInput={rawInput}
          onChangeInput={(val) => setRawInput(sanitizeInputLength(val, MAX_INPUT_LENGTH))}
          caseMode={caseMode}
          onChangeCaseMode={setCaseMode}
          selectedPlatformId={selectedPlatformId}
          onChangePlatformId={setSelectedPlatformId}
          onNormalizePlain={handleNormalizePlain}
          onCopyPlain={handleCopyPlain}
          plainCopied={plainCopied}
          effectiveText={effectiveText}
        />

        <FontGrid
          styles={FONT_STYLES}
          effectiveText={effectiveText}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          universalOnly={universalOnly}
          onToggleUniversalOnly={() => setUniversalOnly((prev) => !prev)}
          previewScale={previewScale}
          onChangePreviewScale={setPreviewScale}
          activeFrameId={activeFrameId}
          onChangeFrameId={setActiveFrameId}
          zalgoOpts={zalgoOpts}
          onChangeZalgoOpts={setZalgoOpts}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          copiedStyleId={copiedStyleId}
          onCopy={(text, styleName, styleId) =>
            void handleCopyFont(text, styleName, styleId)
          }
          onAddToBio={handleAddToBio}
          onInspect={(styleDef, renderedText) =>
            setInspectedItem({ styleDef, renderedText })
          }
          onSendToCard={handleSendToCard}
        />

        <BioComposer
          displayName={bioDisplayName}
          onChangeDisplayName={setBioDisplayName}
          handle={bioHandle}
          onChangeHandle={setBioHandle}
          bioText={bioText}
          onChangeBioText={(val) => setBioText(sanitizeInputLength(val, MAX_INPUT_LENGTH))}
          onCopyBio={(text, label) => void handleCopyFont(text, label)}
        />

        <SymbolDrawer
          effectiveText={effectiveText}
          onCopyText={(text, label) => void handleCopyFont(text, label)}
          onInsertIntoInput={handleInsertIntoInput}
          onInsertIntoBio={handleAddToBio}
        />

        <CardExporter cardText={cardText} onChangeCardText={setCardText} />

        <SeoArticleSection
          onTryPreset={(sample) => {
            setRawInput(sample);
            setCaseMode('original');
          }}
        />
      </main>

      <Footer />

      <HistoryDrawer
        isOpen={historyOpen}
        entries={history}
        onClose={() => setHistoryOpen(false)}
        onCopyItem={(text, styleName) => void handleCopyFont(text, styleName)}
        onAddToBio={handleAddToBio}
        onDeleteItem={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />

      <UnicodeInspectorModal
        styleDef={inspectedItem?.styleDef ?? null}
        renderedText={inspectedItem?.renderedText ?? ''}
        sourceText={effectiveText}
        zalgoOpts={zalgoOpts}
        onClose={() => setInspectedItem(null)}
        onCopy={(text, label) => void handleCopyFont(text, label)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 rounded-xl border border-emerald-500/40 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:bg-emerald-500 dark:text-slate-950"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
