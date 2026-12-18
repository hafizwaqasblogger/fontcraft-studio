import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.ssr-tmp');

function normalizeSiteUrl(raw) {
  if (!raw || !raw.trim()) return undefined;
  let url = raw.trim();
  if (!/^https?:\/\//i.test(url)) return undefined;
  if (!url.endsWith('/')) url += '/';
  return url;
}

async function runPrerender() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  await build({
    configFile: false,
    root: rootDir,
    logLevel: 'silent',
    plugins: [react()],
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: '.ssr-tmp',
      emptyOutDir: true,
      minify: false,
    },
  });

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { renderAppHtml, buildStructuredDataJson } = await import(
    pathToFileURL(serverEntryPath).href
  );

  const siteUrl = normalizeSiteUrl(process.env.SITE_URL);
  const appHtml = renderAppHtml();
  const structuredJson = buildStructuredDataJson(siteUrl).replace(
    /</g,
    '\\u003c'
  );

  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  html = html.replace('<!--app-html-->', appHtml);
  html = html.replace(
    '<!--structured-data-->',
    `<script type="application/ld+json">${structuredJson}</script>`
  );

  if (siteUrl) {
    const seoLinks = [
      `<link rel="canonical" href="${siteUrl}" />`,
      `<meta property="og:url" content="${siteUrl}" />`,
    ].join('\n    ');
    html = html.replace('<!--seo-links-->', seoLinks);
    html = html.replace(
      'content="./og-image.svg"',
      `content="${siteUrl}og-image.svg"`
    );
    html = html.replace(
      'name="twitter:image" content="./og-image.svg"',
      `name="twitter:image" content="${siteUrl}og-image.svg"`
    );

    const today = new Date().toISOString().slice(0, 10);
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

    const robotsPath = path.join(distDir, 'robots.txt');
    const robotsBase = fs.existsSync(robotsPath)
      ? fs.readFileSync(robotsPath, 'utf8').trimEnd()
      : 'User-agent: *\nAllow: /';
    fs.writeFileSync(
      robotsPath,
      `${robotsBase}\nSitemap: ${siteUrl}sitemap.xml\n`,
      'utf8'
    );
  } else {
    html = html.replace('<!--seo-links-->', '');
  }

  fs.writeFileSync(indexHtmlPath, html, 'utf8');
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `Prerendered dist/index.html (${Buffer.byteLength(html, 'utf8')} bytes)${
      siteUrl ? ` with canonical ${siteUrl}` : ''
    }.`
  );
}

runPrerender().catch((err) => {
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
