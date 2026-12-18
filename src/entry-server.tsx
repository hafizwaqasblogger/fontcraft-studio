import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { SEO_FAQS } from './engine/seoContent';

export function renderAppHtml(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

export function buildStructuredDataJson(siteUrl?: string): string {
  const resolvedUrl = siteUrl?.trim() || undefined;

  const webApp: Record<string, unknown> = {
    '@type': 'WebApplication',
    name: 'FontCraft Studio — Unicode Font Generator',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript for live typing; static preview pre-rendered.',
    description:
      'Free, privacy-first online Unicode font generator with 65+ verified font styles, multi-line Instagram/TikTok/X/Discord bio mockup previewer, aesthetic symbols, and PNG typography card exporter.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      '65+ verified Unicode font transformations (Serif, Sans, Cursive Script, Gothic Fraktur, Bubble, Small Caps, Monospace, Zalgo)',
      'Multi-line Social Bio Composer with live Instagram, TikTok, X, and Discord mockups',
      'Platform character limit gauge and grapheme counter',
      'Aesthetic symbols, gaming clan tags, borders, and kaomoji drawer',
      'Client-side high-DPI PNG typography card exporter',
      'Unicode codepoint inspector and plain-text normalizer',
    ],
  };

  if (resolvedUrl) {
    webApp.url = resolvedUrl;
  }

  const faqPage = {
    '@type': 'FAQPage',
    mainEntity: SEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const howTo = {
    '@type': 'HowTo',
    name: 'How to Generate and Copy Fancy Fonts for Social Media Bios',
    description:
      'Convert plain text into copy-and-paste Unicode typography and verify platform character limits in three steps.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Type or paste your text',
        text: 'Enter your name, bio, caption, or gaming handle in the studio input bar and select a platform character limit.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Filter styles and preview in Bio Studio',
        text: 'Browse categorized fonts, filter for Universal OS compatibility, wrap with optional border frames, or combine lines inside the live social profile mockup.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Copy with one click or export PNG',
        text: 'Click any font card to copy Unicode glyphs to your clipboard, or export a clean PNG typography card for social feeds.',
      },
    ],
  };

  const graph: Record<string, unknown>[] = [webApp, faqPage, howTo];

  if (resolvedUrl) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Font Generator',
          item: resolvedUrl,
        },
      ],
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
