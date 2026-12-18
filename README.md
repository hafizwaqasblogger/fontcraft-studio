# FontCraft Studio — Unicode Font Generator & Bio Typography Suite

A fast, privacy-first, ad-free Unicode font generator, multi-line social bio mockup previewer, aesthetic symbol library, and PNG typography card studio.

## Key Capabilities

- **65+ Verified Unicode Font Styles**: Serif, Sans, Cursive Script, Gothic Fraktur, Double-Struck, Small Caps, Bubble/Squared Badges, Superscript/Subscript, Upside Down, Mirror, Gaming/Clan frames, Combining Overlays, and safely capped Zalgo Glitch.
- **Official Unicode Exception Coverage**: Properly maps reserved Letterlike Symbols exceptions (`ℬ, ℰ, ℋ, ℐ, ℒ, ℳ, ℛ, ℯ, ℊ, ℴ, ℭ, ℌ, ℑ, ℜ, ℨ, ℂ, ℍ, ℕ, ℙ, ℚ, ℝ, ℤ, ℎ`).
- **Multi-Line Bio Studio & Live Profile Preview**: Compose multi-font bios with real character-limit gauges and live Instagram, TikTok, X, and Discord mockups.
- **Symbol, Border, Gaming Tag & Kaomoji Drawer**: Click to copy or inject directly into the generator or bio composer.
- **Client-Side PNG Card Exporter**: Render crisp watermark-free typography cards in 1:1, 16:9, or 9:16 ratios using bundled open-licensed fonts.
- **Unicode Codepoint Inspector & Plain Normalizer**: Inspect exact `U+` codepoints or strip stylized Unicode text back to plain ASCII.
- **SEO & Prerendering**: Build-time SSR prerendering populates `dist/index.html` with full semantic HTML and JSON-LD (`WebApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`).

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks & Production Build

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

To generate canonical URLs, `sitemap.xml`, and `Sitemap:` entries in `robots.txt` for a live domain or GitHub Pages URL:

```bash
# PowerShell
$env:SITE_URL="https://<username>.github.io/<repo-name>/"
npm run build
```

## Deploying Live on GitHub Pages

Because `vite.config.ts` uses `base: './'` and `public/.nojekyll`, the `dist/` output works on any GitHub Pages subpath (`https://<user>.github.io/<repo>/`) or custom domain.

### Option A: Deploy `dist/` to the `gh-pages` Branch
1. Build with your live `SITE_URL`:
   `SITE_URL="https://<username>.github.io/<repo>/" npm run build`
2. Push the `dist/` folder to the `gh-pages` branch.
3. In your GitHub repository go to **Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**.
