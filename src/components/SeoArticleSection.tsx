import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import {
  PLATFORM_COMPATIBILITY_MATRIX,
  SEO_FAQS,
  TOOL_COMPARISON_TABLE,
} from '../engine/seoContent';

interface SeoArticleSectionProps {
  onTryPreset: (sampleText: string) => void;
}

export function SeoArticleSection({ onTryPreset }: SeoArticleSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-slate-200/80 bg-slate-50/60 dark:border-slate-800/80 dark:bg-slate-900/35">
      {/* How It Works + Unicode Mechanics */}
      <section id="guides" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Typography Architecture &amp; SEO Guide</span>
            </span>
            <h2 className="font-display mt-2 text-3xl text-slate-900 sm:text-4xl dark:text-white">
              How Our Unicode Font Generator Works
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Social apps like Instagram, TikTok, Discord, and WhatsApp strip HTML tags
              and disallow custom font installations inside bios and comments. FontCraft
              Studio solves this using the international <strong>Unicode Standard</strong>
              —translating everyday ASCII letters into visually styled codepoints from the{' '}
              <em>Mathematical Alphanumeric Symbols</em>, <em>Enclosed Alphanumerics</em>,
              and <em>Letterlike Symbols</em> blocks.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Unlike basic converters that produce broken characters on letters like{' '}
              <code className="font-code rounded bg-slate-200/70 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                B, C, E, F, H, I, L, M, N, P, Q, R, Z, e, g, h, o
              </code>
              , our engine accurately maps every official Unicode exception glyph so entire
              headlines render cleanly across iOS, Android, macOS, and Windows.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="font-code mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Type &amp; Format
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Enter your name, bio, or tagline once. Apply casing rules, track character
                limits for Instagram (150) or TikTok (80), and wrap lines in clean borders.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="font-code mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Preview &amp; Combine
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Filter by Universal OS safety, compose multi-font lines in the Bio Studio,
                and inspect real mobile profile mockups before copying.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="font-code mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Copy or Export PNG
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Tap any card for instant clipboard copy—or export high-DPI PNG quote cards
                directly for Instagram carousels and X posts.
              </p>
            </div>
          </div>
        </div>

        {/* Platform Compatibility Matrix */}
        <div className="mt-14">
          <h2 className="font-display text-2xl text-slate-900 sm:text-3xl dark:text-white">
            Platform-by-Platform Font Compatibility &amp; Character Limits
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Not every social app treats Unicode identically. Use this compatibility reference
            to avoid clipped bios, missing character boxes (□□□), or rejected gaming names.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Platform</th>
                  <th className="px-4 py-3.5 font-bold">Bio Limit</th>
                  <th className="px-4 py-3.5 font-bold">Name Limit</th>
                  <th className="px-4 py-3.5 font-bold">Support</th>
                  <th className="px-4 py-3.5 font-bold">Best Performing Styles</th>
                  <th className="px-4 py-3.5 font-bold">Important Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs leading-relaxed dark:divide-slate-800">
                {PLATFORM_COMPATIBILITY_MATRIX.map((row) => (
                  <tr key={row.platform} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                      {row.platform}
                    </td>
                    <td className="font-code px-4 py-3.5 text-slate-600 dark:text-slate-300">
                      {row.bioLimit}
                    </td>
                    <td className="font-code px-4 py-3.5 text-slate-600 dark:text-slate-300">
                      {row.nameLimit}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                      {row.renderingScore}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 dark:text-slate-200">
                      {row.recommendedStyles}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400">
                      {row.caveat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Unicode vs TTF vs PNG Comparison */}
        <div className="mt-14">
          <h2 className="font-display text-2xl text-slate-900 sm:text-3xl dark:text-white">
            Unicode Copy-Paste Fonts vs. Downloadable .TTF/.OTF vs. PNG Cards
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Understanding which typography format fits your workflow saves hours of wasted
            downloads and ensures your brand looks sharp everywhere.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Factor</th>
                  <th className="px-4 py-3.5 font-bold text-emerald-700 dark:text-emerald-400">
                    Unicode Font Generator
                  </th>
                  <th className="px-4 py-3.5 font-bold">Downloadable Font (.TTF/.OTF)</th>
                  <th className="px-4 py-3.5 font-bold">PNG Typography Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs leading-relaxed dark:divide-slate-800">
                {TOOL_COMPARISON_TABLE.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                      {row.criterion}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 dark:text-slate-200">
                      {row.unicodeGenerator}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                      {row.downloadableTtf}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                      {row.pngCardExport}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SEO, Accessibility & Security Best Practices */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>SEO &amp; WCAG Accessibility Guidelines</span>
            </div>
            <h2 className="font-display mt-2 text-2xl text-slate-900 dark:text-white">
              When to Use (and Avoid) Fancy Unicode Fonts
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>Ideal for micro-copy:</strong> Social media bios, profile titles,
                  Instagram story highlights, WhatsApp About lines, Discord channel names,
                  and gaming clan badges.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>Keep core searchable keywords plain:</strong> Search engines and
                  social discovery algorithms match plain ASCII words much better than math
                  symbols—keep your city, profession, or brand name readable.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>Respect screen readers:</strong> Screen readers pronounce
                  mathematical symbols letter-by-letter, so avoid placing entire multi-sentence
                  paragraphs or website <code className="font-code">&lt;h1&gt;</code> tags in Unicode fonts.
                </span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onTryPreset('Brand Designer • Lahore');
                  window.location.hash = 'generator';
                }}
                className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:text-slate-950"
              >
                Test Balanced Creator Bio
              </button>
            </div>
          </article>

          <article
            id="security"
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Security &amp; Zero-Telemetry Architecture</span>
            </div>
            <h2 className="font-display mt-2 text-2xl text-slate-900 dark:text-white">
              Hardened Static Privacy by Design
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              <li className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>100% Client-Side Execution:</strong> Zero server API calls, zero
                  third-party analytics pings, and zero external font CDN leaks.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>Strict Content Security Policy (CSP):</strong> Configured with{' '}
                  <code className="font-code text-xs">default-src &apos;self&apos;</code>,{' '}
                  <code className="font-code text-xs">object-src &apos;none&apos;</code>, and zero{' '}
                  <code className="font-code text-xs">innerHTML</code> injection paths.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong>Resource Exhaustion Guards:</strong> Input length caps and Zalgo
                  diacritic limits (max 8 combining marks/glyph) keep every device smooth.
                </span>
              </li>
            </ul>
          </article>
        </div>

        {/* Interactive FAQ Accordion */}
        <div id="faq" className="mt-14">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Frequently Asked Questions
            </span>
            <h2 className="font-display mt-1 text-3xl text-slate-900 sm:text-4xl dark:text-white">
              Everything You Need to Know About Unicode Fonts
            </h2>
          </div>

          <div className="mt-6 space-y-3">
            {SEO_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-emerald-500' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
