import { Check, Copy, Eraser, LayoutTemplate, Smartphone, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BIO_TEMPLATES } from '../engine/decoratorsData';
import { MAX_INPUT_LENGTH, countGraphemes, sanitizeInputLength } from '../engine/textTransforms';
import type { MockupPlatform } from '../types/font';

interface BioComposerProps {
  displayName: string;
  onChangeDisplayName: (name: string) => void;
  handle: string;
  onChangeHandle: (handle: string) => void;
  bioText: string;
  onChangeBioText: (bio: string) => void;
  onCopyBio: (text: string, label: string) => void;
}

const MOCKUP_PLATFORMS: {
  id: MockupPlatform;
  label: string;
  bioMax: number;
}[] = [
  { id: 'instagram', label: 'Instagram', bioMax: 150 },
  { id: 'tiktok', label: 'TikTok', bioMax: 80 },
  { id: 'x', label: 'X / Twitter', bioMax: 160 },
  { id: 'discord', label: 'Discord', bioMax: 190 },
];

const QUICK_DIVIDERS = [
  '─── ⋆⋅☆⋅⋆ ───',
  '✦ ',
  '↳ ',
  '📍 ',
  '✉ ',
  '【 ',
];

export function BioComposer({
  displayName,
  onChangeDisplayName,
  handle,
  onChangeHandle,
  bioText,
  onChangeBioText,
  onCopyBio,
}: BioComposerProps) {
  const [platform, setPlatform] = useState<MockupPlatform>('instagram');
  const [previewDark, setPreviewDark] = useState<boolean>(true);
  const [copiedType, setCopiedType] = useState<'bio' | 'name' | null>(null);

  const activePlatform =
    MOCKUP_PLATFORMS.find((p) => p.id === platform) ?? MOCKUP_PLATFORMS[0];
  const bioCount = countGraphemes(bioText);
  const isOver = bioCount > activePlatform.bioMax;

  const handleLoadTemplate = (templateId: string) => {
    const tpl = BIO_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    onChangeDisplayName(tpl.displayName);
    onChangeHandle(tpl.handle);
    onChangeBioText(tpl.lines.join('\n'));
  };

  const handleInsertSnippet = (snippet: string) => {
    const next = bioText ? `${bioText}\n${snippet}` : snippet;
    onChangeBioText(sanitizeInputLength(next, MAX_INPUT_LENGTH));
  };

  const triggerCopy = (text: string, label: string, kind: 'bio' | 'name') => {
    onCopyBio(text, label);
    setCopiedType(kind);
    window.setTimeout(() => setCopiedType(null), 1600);
  };

  return (
    <section
      id="bio-studio"
      className="border-t border-slate-200/80 bg-white py-12 sm:py-16 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Multi-Line Profile Studio</span>
            </span>
            <h2 className="font-display mt-1 text-3xl text-slate-900 sm:text-4xl dark:text-white">
              Social Bio Composer &amp; Live Profile Previewer
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Combine multiple Unicode font styles on separate lines, check real character
              limits, and preview your exact layout inside Instagram, TikTok, X, or Discord
              before pasting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <LayoutTemplate className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Templates:</span>
            </span>
            {BIO_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleLoadTemplate(tpl.id)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10"
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Composer Editor */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="bio-display-name"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Styled Display Name
                  </label>
                  <button
                    type="button"
                    onClick={() => triggerCopy(displayName, 'Bio Display Name', 'name')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    {copiedType === 'name' ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy Name</span>
                      </>
                    )}
                  </button>
                </div>
                <input
                  id="bio-display-name"
                  type="text"
                  maxLength={100}
                  value={displayName}
                  onChange={(e) => onChangeDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bio-handle"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  @Username Handle (ASCII Only on Platforms)
                </label>
                <input
                  id="bio-handle"
                  type="text"
                  maxLength={50}
                  value={handle}
                  onChange={(e) => onChangeHandle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="bio-multiline-textarea"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Multi-Line Bio Content (Tip: click &ldquo;+ Bio&rdquo; on any font card above)
                </label>
                <span
                  className={`font-code text-xs font-semibold ${
                    isOver
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {bioCount} / {activePlatform.bioMax} chars ({activePlatform.label})
                </span>
              </div>

              <textarea
                id="bio-multiline-textarea"
                rows={6}
                maxLength={MAX_INPUT_LENGTH}
                value={bioText}
                onChange={(e) => onChangeBioText(e.target.value)}
                placeholder="Build your multi-line bio here..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-relaxed text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />

              <progress
                className={`fc-progress mt-2 ${isOver ? 'fc-progress-over' : ''}`}
                value={Math.min(bioCount, activePlatform.bioMax)}
                max={activePlatform.bioMax}
                aria-label="Bio character limit progress"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  <span>Quick Add:</span>
                </span>
                {QUICK_DIVIDERS.map((snip) => (
                  <button
                    key={snip}
                    type="button"
                    onClick={() => handleInsertSnippet(snip)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {snip.trim() || snip}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeBioText('')}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-rose-500/10"
                >
                  <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerCopy(bioText, `${activePlatform.label} Bio`, 'bio')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950"
                >
                  {copiedType === 'bio' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied Full Bio!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Full Bio</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Live Social Mockup Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1" role="tablist" aria-label="Profile mockup platform">
                {MOCKUP_PLATFORMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={platform === item.id}
                    onClick={() => setPlatform(item.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      platform === item.id
                        ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPreviewDark((prev) => !prev)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {previewDark ? 'Shell: Dark' : 'Shell: Light'}
              </button>
            </div>

            <div
              className={`rounded-2xl border p-5 shadow-md transition-colors ${
                previewDark
                  ? 'border-slate-800 bg-slate-950 text-slate-50'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              {platform === 'discord' && (
                <div className="mb-4 h-16 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700" />
              )}

              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 text-lg font-bold ${
                    previewDark
                      ? 'border-emerald-500/60 bg-slate-800 text-emerald-400'
                      : 'border-emerald-600/50 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {(Array.from(displayName.trim())[0] ?? 'F').toUpperCase()}
                </div>

                {platform === 'instagram' ? (
                  <div className="grid flex-1 grid-cols-3 text-center text-xs">
                    <div>
                      <div className="text-sm font-bold">142</div>
                      <div className="opacity-65">Posts</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold">18.4K</div>
                      <div className="opacity-65">Followers</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold">310</div>
                      <div className="opacity-65">Following</div>
                    </div>
                  </div>
                ) : (
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-bold">
                      {displayName || 'Your Name'}
                    </div>
                    <div className="truncate text-xs opacity-65">
                      {handle || '@username'}
                    </div>
                  </div>
                )}
              </div>

              {platform === 'instagram' && (
                <div className="mt-3">
                  <div className="text-sm font-bold">{displayName || 'Your Name'}</div>
                  <div className="text-xs opacity-65">{handle || '@username'}</div>
                </div>
              )}

              <div
                className={`mt-3 whitespace-pre-wrap break-words rounded-xl p-3 text-sm leading-relaxed ${
                  previewDark ? 'bg-slate-900/90' : 'bg-slate-50'
                }`}
              >
                {bioText || 'Your multi-line styled bio appears here...'}
              </div>

              {platform === 'discord' ? (
                <div className="mt-3 flex items-center justify-between text-[11px] opacity-70">
                  <span>ABOUT ME PREVIEW</span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-semibold text-emerald-400">
                    Online
                  </span>
                </div>
              ) : (
                <div className="mt-4 flex gap-2">
                  <span className="flex-1 rounded-lg bg-emerald-600 py-1.5 text-center text-xs font-semibold text-white">
                    Follow
                  </span>
                  <span
                    className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold ${
                      previewDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    Message
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
