export type FontCategory =
  | 'all'
  | 'favorites'
  | 'serif'
  | 'sans'
  | 'script'
  | 'enclosed'
  | 'creative'
  | 'glitch';

export type CompatibilityTier = 'universal' | 'modern' | 'experimental';

export type TransformKind =
  | 'map'
  | 'combining'
  | 'reverse-map'
  | 'zalgo'
  | 'fullwidth'
  | 'decorator';

export interface FontStyleDefinition {
  id: string;
  name: string;
  category: Exclude<FontCategory, 'all' | 'favorites'>;
  description: string;
  compatibility: CompatibilityTier;
  compatibilityNote: string;
  screenReaderSafe: boolean;
  tags: string[];
  kind: TransformKind;
  map?: Record<string, string>;
  combiningMark?: string;
  prefix?: string;
  suffix?: string;
  joiner?: string;
  reverse?: boolean;
  baseMapId?: string;
}

export type CaseTransformMode =
  | 'original'
  | 'upper'
  | 'lower'
  | 'title'
  | 'alternating'
  | 'spaced'
  | 'reverse';

export interface PlatformLimit {
  id: string;
  name: string;
  fieldLabel: string;
  maxChars: number | null;
  note: string;
}

export interface ZalgoOptions {
  intensity: 1 | 2 | 3;
  top: boolean;
  middle: boolean;
  bottom: boolean;
  seed: number;
}

export interface DecoratorFrame {
  id: string;
  name: string;
  category: 'aesthetic' | 'gaming' | 'minimal' | 'brackets';
  left: string;
  right: string;
}

export interface SymbolCategory {
  id: 'dividers' | 'gaming' | 'minimal' | 'kaomoji';
  label: string;
  items: {
    value: string;
    label: string;
  }[];
}

export interface BioTemplate {
  id: string;
  name: string;
  niche: string;
  displayName: string;
  handle: string;
  lines: string[];
}

export type MockupPlatform = 'instagram' | 'tiktok' | 'x' | 'discord';

export interface HistoryEntry {
  id: string;
  text: string;
  styleName: string;
  copiedAt: number;
}

export type CardThemeId =
  | 'obsidian'
  | 'ivory'
  | 'emerald'
  | 'sunset'
  | 'cobalt'
  | 'slate';

export type CardAspectId = 'square' | 'landscape' | 'story';

export interface CodepointInfo {
  char: string;
  codepoint: string;
  utf16Units: number;
  categoryHint: string;
}
