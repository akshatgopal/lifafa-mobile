// Lifafa visual system — editorial-eggshell register.
// See DESIGN.md for the full system. Color names below are kept stable so
// every existing consumer compiles; the values map onto the new palette.

const EGGSHELL = '#fdfcfc';
const POWDER = '#f5f3f1';
const CHALK = '#e5e5e5';
const FOG = '#b1b0b0';
const SLATE = '#a59f97';
const GRAVEL = '#777169';
const OBSIDIAN = '#000000';
const PURE_WHITE = '#ffffff';

export const TOKENS = {
  // Gradient arrays — flattened to a uniform eggshell stop so existing
  // <LinearGradient colors={TOKENS.gradDeep}> calls render as flat surface.
  gradDeep:    [EGGSHELL, EGGSHELL, EGGSHELL, EGGSHELL] as const,
  gradDeepLoc: [0, 0.4, 0.75, 1] as const,

  gradWarm:    [EGGSHELL, EGGSHELL, EGGSHELL, EGGSHELL] as const,
  gradWarmLoc: [0, 0.5, 0.8, 1] as const,

  gradPrimary:    [EGGSHELL, EGGSHELL, EGGSHELL] as const,
  gradPrimaryLoc: [0, 0.45, 1] as const,

  gradLogin:    [EGGSHELL, EGGSHELL, EGGSHELL] as const,
  gradLoginLoc: [0, 0.4, 1] as const,

  // Achromatic system. The "accent" alias collapses to ink; no chromatic dot.
  accent:      OBSIDIAN,
  accentLight: POWDER,

  // Type colors. Names retained from the dark-canvas era; values inverted.
  // `white` no longer means "warm white text on dark" — it now means the
  // primary ink color on the eggshell ground.
  white:    OBSIDIAN,
  offWhite: OBSIDIAN,
  dim:      GRAVEL,
  dimmer:   SLATE,

  // Surfaces / borders
  border:       CHALK,
  borderMid:    CHALK,
  borderActive: OBSIDIAN,
  glass:        PURE_WHITE,
  glassActive:  POWDER,

  // CTA — primary pill is black ink with eggshell type
  ctaBg:   OBSIDIAN,
  ctaText: EGGSHELL,

  // Page ground
  pageBg: EGGSHELL,

  // Named raw values for components that need the palette directly
  eggshell: EGGSHELL,
  powder:   POWDER,
  chalk:    CHALK,
  fog:      FOG,
  slate:    SLATE,
  gravel:   GRAVEL,
  obsidian: OBSIDIAN,
} as const;

export const TYPE = {
  // Verbatim ElevenLabs scale.
  caption:   { fontSize: 13, lineHeight: 22 },
  body:      { fontSize: 14, lineHeight: 20 },
  bodyLg:    { fontSize: 16, lineHeight: 24 },
  headingSm: { fontSize: 20, lineHeight: 28, letterSpacing: -0.4 },
  heading:   { fontSize: 32, lineHeight: 38, letterSpacing: -0.64 },
  display:   { fontSize: 48, lineHeight: 52, letterSpacing: -0.96 },
} as const;

// Geist Mono is the entire typographic system. DM Sans dropped.
// `bodySemi` aliases to Regular until GeistMono-Bold.ttf is added (follow-up).
export const FONTS = {
  heading:  'GeistMono-Light',
  mono:     'GeistMono-Regular',
  body:     'GeistMono-Regular',
  bodyMed:  'GeistMono-Regular',
  bodySemi: 'GeistMono-Regular',
} as const;
