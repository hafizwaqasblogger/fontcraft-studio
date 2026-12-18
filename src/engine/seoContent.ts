export interface PlatformGuideRow {
  platform: string;
  bioLimit: string;
  nameLimit: string;
  renderingScore: string;
  recommendedStyles: string;
  caveat: string;
}

export const PLATFORM_COMPATIBILITY_MATRIX: PlatformGuideRow[] = [
  {
    platform: 'Instagram',
    bioLimit: '150 chars',
    nameLimit: '30 chars',
    renderingScore: 'Excellent (98%)',
    recommendedStyles: 'Bold Sans, Small Caps, Cursive Script, Bold Serif',
    caveat: 'Works in Bio, Display Name, Captions, and Comments; @username handles accept only ASCII letters, numbers, periods, and underscores.',
  },
  {
    platform: 'TikTok',
    bioLimit: '80 chars',
    nameLimit: '30 chars',
    renderingScore: 'High (95%)',
    recommendedStyles: 'Bold Sans, Kawaii Rounded, Minimal Small Caps, Sparkle Frames',
    caveat: 'Strict 80-character bio cap. Avoid heavy multi-stack Zalgo as vertical diacritics get clipped in compact mobile profiles.',
  },
  {
    platform: 'Discord',
    bioLimit: '190 chars',
    nameLimit: '32 chars',
    renderingScore: 'Near-Total (99%)',
    recommendedStyles: 'Gothic Fraktur, Monospace, Bracketed Pills, Regional Tiles, Zalgo',
    caveat: 'Server nicknames and channel category headers support nearly all Unicode blocks; avoid extreme Zalgo in moderation-protected servers.',
  },
  {
    platform: 'WhatsApp & Telegram',
    bioLimit: '139 chars (WA) / 70–140 (TG)',
    nameLimit: '25–64 chars',
    renderingScore: 'Excellent (97%)',
    recommendedStyles: 'Bold Serif, Quote Script, Underline/Strikethrough, Small Caps',
    caveat: 'WhatsApp About status and group titles do not support Markdown, so Unicode styles are the only way to bold or italicize profile metadata.',
  },
  {
    platform: 'X (Twitter) & Threads',
    bioLimit: '160 chars',
    nameLimit: '50 chars',
    renderingScore: 'High (96%)',
    recommendedStyles: 'Bold Sans, Italic Serif, Monospace, Strikethrough',
    caveat: 'Great for visual hooks in posts, but keep primary searchable keywords in standard ASCII so X search indexing finds your tweets.',
  },
  {
    platform: 'PUBG / Free Fire / Valorant',
    bioLimit: 'Signature varies',
    nameLimit: '12–16 chars',
    renderingScore: 'Selective (82%)',
    recommendedStyles: 'VIP Clan Wing, Cyber Sharp, Circled, Nordic Slashed, Clean Symbols',
    caveat: 'Anti-cheat and IGN validators frequently block combining diacritics and astral-plane math glyphs; test Universal-tagged styles first.',
  },
];

export interface ComparisonRow {
  criterion: string;
  unicodeGenerator: string;
  downloadableTtf: string;
  pngCardExport: string;
}

export const TOOL_COMPARISON_TABLE: ComparisonRow[] = [
  {
    criterion: 'Where it works',
    unicodeGenerator: 'Instagram, TikTok, Discord, WhatsApp, X, Gaming IGNs (paste anywhere)',
    downloadableTtf: 'Figma, Photoshop, Premiere, websites via @font-face',
    pngCardExport: 'Instagram carousels, WhatsApp status images, X media cards',
  },
  {
    criterion: 'Installation required?',
    unicodeGenerator: 'None — instant copy & paste',
    downloadableTtf: 'Yes — must download & install .TTF/.OTF',
    pngCardExport: 'None — download crisp PNG directly',
  },
  {
    criterion: 'Commercial licensing',
    unicodeGenerator: '100% Free (open Unicode standard)',
    downloadableTtf: 'Varies per designer (personal vs commercial)',
    pngCardExport: '100% Free (open-licensed bundled typography)',
  },
  {
    criterion: 'Screen-reader & SEO impact',
    unicodeGenerator: 'Use for bios/accents only; avoid in main HTML headings',
    downloadableTtf: 'Full SEO & screen-reader native support',
    pngCardExport: 'Add descriptive alt text when publishing online',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const SEO_FAQS: FaqItem[] = [
  {
    question: 'How does an online font generator work without downloading font files?',
    answer:
      'Instead of creating TrueType (.ttf) or OpenType (.otf) files, a copy-and-paste font generator maps standard ASCII letters (A–Z, a–z, 0–9) to visually distinct characters inside the international Unicode standard—such as Mathematical Alphanumeric Symbols, Enclosed Alphanumerics, Phonetic Small Caps, and Letterlike Symbols. Because social networks store plain Unicode text, these characters stay styled wherever you paste them.',
  },
  {
    question: 'Why do some fancy fonts show up as empty boxes (□□□) on older phones?',
    answer:
      'Empty rectangles—known as "tofu" characters—appear when a device’s operating system lacks a glyph in its fallback font set for newer or obscure Unicode blocks. FontCraft Studio marks every style with a compatibility badge (Universal, Modern OS, or Experimental) so you can choose Universal styles for maximum reliability across iOS, Android, Windows, and macOS.',
  },
  {
    question: 'Can I use generated fancy fonts in my Instagram or TikTok username (@handle)?',
    answer:
      'No. Instagram, TikTok, X, and YouTube restrict @usernames (handles) strictly to standard ASCII letters, numbers, underscores, and periods for URL routing and security. However, you can freely paste fancy Unicode fonts into your Display Name, Bio, Highlights, Story text, Captions, and Comments.',
  },
  {
    question: 'Do Unicode fancy fonts hurt SEO or screen-reader accessibility?',
    answer:
      'Yes, if misused on websites. Search engines index plain ASCII words far more reliably than Mathematical Alphanumeric Symbols, and assistive screen readers either announce every stylized letter as "Mathematical Bold Capital A" or skip it completely. Best practice: use fancy Unicode fonts strictly for short social bios, micro-labels, and gaming tags—never for website <title> tags, primary <h1> headings, or full paragraphs.',
  },
  {
    question: 'Are the fonts generated here free for commercial branding and business bios?',
    answer:
      'Yes. Unicode character mappings belong to the public Unicode Consortium standard and carry zero font-file licensing fees. Likewise, PNG typography cards exported from our Card Studio use open-licensed bundled typefaces with zero watermarks or attribution requirements.',
  },
  {
    question: 'Why do certain cursive or Gothic letters look different from adjacent letters in other tools?',
    answer:
      'Many basic generators naively add a constant numeric offset to ASCII codepoints, causing broken symbols where Unicode historically reserved slots in the Letterlike Symbols block—such as Script B, E, F, H, I, L, M, R, e, g, o, Italic h, Fraktur C, H, I, R, Z, and Double-Struck C, H, N, P, Q, R, Z. FontCraft explicitly maps every official Unicode exception so entire words render cleanly.',
  },
  {
    question: 'Is FontCraft Studio private and safe to use for drafts, brand slogans, or passwords?',
    answer:
      'Every character conversion, bio preview, Zalgo distortion, and PNG export runs 100% locally inside your browser using zero backend servers, zero tracking scripts, and strict Content Security Policy (CSP) isolation. Nothing you type ever leaves your device. (That said, never put passwords into any font converter anyway, since social sites normalize or reject stylized glyphs.)',
  },
  {
    question: 'How do I mix multiple font styles into one Instagram or Discord bio?',
    answer:
      'Click "+ Bio" on any generated font card to send that styled line straight into the Multi-Line Bio Composer, add aesthetic dividers or symbols from the Symbol Studio, test your layout inside our live Instagram, TikTok, X, or Discord profile preview card, and click "Copy Full Bio" once it fits inside the platform character limit.',
  },
  {
    question: 'Why does Zalgo glitch text sometimes get blocked or cut off?',
    answer:
      'Zalgo text stacks vertical combining diacritical marks above and below letters. Extreme stacks can exceed chat filters or overflow strict CSS line-heights on Instagram and TikTok. FontCraft caps combining marks safely (maximum 8 per character) and gives you Mild, Medium, and Chaotic controls so your glitch text stays readable without crashing mobile browsers.',
  },
  {
    question: 'Can I revert fancy Unicode text back into normal plain text?',
    answer:
      'Yes! Paste any stylized bio or username into the FontCraft input box and click the "Normalize to Plain" button in the toolbar. Our engine strips combining diacritics and reverses stylized Unicode codepoints back into clean, searchable ASCII text.',
  },
];
