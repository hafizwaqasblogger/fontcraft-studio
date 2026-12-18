import type { CardAspectId, CardThemeId } from '../types/font';
import { sanitizeInputLength } from '../engine/textTransforms';

export interface CardThemeConfig {
  id: CardThemeId;
  name: string;
  swatchClass: string;
  bgStart: string;
  bgEnd: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  borderColor: string;
}

export const CARD_THEMES: CardThemeConfig[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Ink',
    swatchClass: 'bg-slate-950 border-slate-700',
    bgStart: '#090D16',
    bgEnd: '#0F172A',
    textColor: '#F8FAFC',
    mutedColor: '#94A3B8',
    accentColor: '#10B981',
    borderColor: 'rgba(148, 163, 184, 0.22)',
  },
  {
    id: 'ivory',
    name: 'Editorial Ivory',
    swatchClass: 'bg-stone-100 border-stone-300',
    bgStart: '#FAF8F5',
    bgEnd: '#F1ECE1',
    textColor: '#18181B',
    mutedColor: '#52525B',
    accentColor: '#047857',
    borderColor: 'rgba(24, 24, 27, 0.14)',
  },
  {
    id: 'emerald',
    name: 'Deep Forest',
    swatchClass: 'bg-emerald-950 border-emerald-700',
    bgStart: '#022C22',
    bgEnd: '#064E3B',
    textColor: '#ECFDF5',
    mutedColor: '#A7F3D0',
    accentColor: '#34D399',
    borderColor: 'rgba(167, 243, 208, 0.22)',
  },
  {
    id: 'sunset',
    name: 'Warm Terracotta',
    swatchClass: 'bg-rose-950 border-amber-700',
    bgStart: '#2A1215',
    bgEnd: '#431407',
    textColor: '#FFF7ED',
    mutedColor: '#FDBA74',
    accentColor: '#FB923C',
    borderColor: 'rgba(253, 186, 116, 0.24)',
  },
  {
    id: 'cobalt',
    name: 'Midnight Cobalt',
    swatchClass: 'bg-indigo-950 border-sky-700',
    bgStart: '#0F172A',
    bgEnd: '#1E1B4B',
    textColor: '#F0F9FF',
    mutedColor: '#93C5FD',
    accentColor: '#38BDF8',
    borderColor: 'rgba(147, 197, 253, 0.24)',
  },
  {
    id: 'slate',
    name: 'Graphite Mono',
    swatchClass: 'bg-zinc-900 border-zinc-600',
    bgStart: '#18181B',
    bgEnd: '#27272A',
    textColor: '#FAFAFA',
    mutedColor: '#A1A1AA',
    accentColor: '#E4E4E7',
    borderColor: 'rgba(228, 228, 231, 0.2)',
  },
];

export const CARD_ASPECTS: Record<
  CardAspectId,
  { label: string; width: number; height: number }
> = {
  square: { label: 'Square (1:1 • IG Post)', width: 1080, height: 1080 },
  landscape: { label: 'Wide (16:9 • X / Banner)', width: 1200, height: 675 },
  story: { label: 'Story (9:16 • Reel / Status)', width: 1080, height: 1920 },
};

export type CanvasFontFamily = 'sans' | 'serif' | 'mono';

const FONT_FAMILY_STACKS: Record<CanvasFontFamily, string> = {
  sans: '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  serif: '"Instrument Serif", Georgia, "Times New Roman", serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }

    const words = para.split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        if (ctx.measureText(word).width <= maxWidth) {
          current = word;
        } else {
          // Break oversized single token safely by codepoint
          let chunk = '';
          for (const ch of Array.from(word)) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines.slice(0, 14);
}

export interface RenderCardOptions {
  text: string;
  caption?: string;
  themeId: CardThemeId;
  aspectId: CardAspectId;
  fontFamily: CanvasFontFamily;
  fontSizePx: number;
  align: 'left' | 'center';
}

export function renderTypographyCard(
  canvas: HTMLCanvasElement,
  options: RenderCardOptions
): void {
  const aspect = CARD_ASPECTS[options.aspectId];
  const theme =
    CARD_THEMES.find((t) => t.id === options.themeId) ?? CARD_THEMES[0];

  canvas.width = aspect.width;
  canvas.height = aspect.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, aspect.width, aspect.height);
  grad.addColorStop(0, theme.bgStart);
  grad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, aspect.width, aspect.height);

  // Subtle decorative border frame
  const inset = Math.round(Math.min(aspect.width, aspect.height) * 0.045);
  ctx.strokeStyle = theme.borderColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(
    inset,
    inset,
    aspect.width - inset * 2,
    aspect.height - inset * 2,
    24
  );
  ctx.stroke();

  // Subtle accent bar top-left
  const padX = Math.round(aspect.width * 0.1);
  ctx.fillStyle = theme.accentColor;
  const barX =
    options.align === 'center' ? aspect.width / 2 - 28 : padX;
  const maxTextWidth = aspect.width - padX * 2;

  const safeText = sanitizeInputLength(options.text.trim() || 'FontCraft Studio', 400);
  const fontStack = FONT_FAMILY_STACKS[options.fontFamily];
  const scaledSize = Math.round(options.fontSizePx * (aspect.width / 1080));

  ctx.font = `600 ${scaledSize}px ${fontStack}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = options.align;

  const lines = wrapCanvasLines(ctx, safeText, maxTextWidth);
  const lineHeight = Math.round(scaledSize * 1.38);
  const blockHeight = lines.length * lineHeight;
  const startY = aspect.height / 2 - blockHeight / 2 + lineHeight / 2;

  // Accent bar positioned above text block
  ctx.fillRect(barX, Math.max(inset + 48, startY - lineHeight * 0.85), 56, 4);

  // Main text
  ctx.fillStyle = theme.textColor;
  const textX = options.align === 'center' ? aspect.width / 2 : padX;
  lines.forEach((line, i) => {
    ctx.fillText(line, textX, startY + i * lineHeight);
  });

  // Optional clean subtitle caption
  const cleanCaption = sanitizeInputLength((options.caption ?? '').trim(), 80);
  if (cleanCaption) {
    ctx.fillStyle = theme.mutedColor;
    ctx.font = `500 ${Math.round(scaledSize * 0.36)}px ${FONT_FAMILY_STACKS.sans}`;
    ctx.fillText(
      cleanCaption,
      textX,
      Math.min(aspect.height - inset - 44, startY + blockHeight + 24)
    );
  }
}

export function downloadCanvasAsPng(
  canvas: HTMLCanvasElement,
  filename = 'fontcraft-typography-card.png'
): void {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
