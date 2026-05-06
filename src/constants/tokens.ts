export const TOKENS = {
  // Gradient color arrays for expo-linear-gradient
  gradDeep:    ['#4A52D8', '#7B55C8', '#C47AB8', '#E8A0B0'] as const,
  gradDeepLoc: [0, 0.4, 0.75, 1] as const,

  gradWarm:    ['#6B6FE6', '#A56EE8', '#D4A8E8', '#E8C5D8'] as const,
  gradWarmLoc: [0, 0.5, 0.8, 1] as const,

  gradPrimary:    ['#4A52D8', '#7B55C8', '#C47AB8'] as const,
  gradPrimaryLoc: [0, 0.45, 1] as const,

  gradLogin:    ['#9B6FE0', '#7B5BC8', '#5B50B8'] as const,
  gradLoginLoc: [0, 0.4, 1] as const,

  // Accent (soft lavender — replaces gold from prototype)
  accent:      '#D4CCF0',
  accentLight: '#EDE8FF',

  // Text
  white:    '#FDFCFC',
  offWhite: 'rgba(253,252,252,0.92)',
  dim:      'rgba(253,252,252,0.6)',
  dimmer:   'rgba(253,252,252,0.35)',

  // Surfaces / borders
  border:       'rgba(253,252,252,0.15)',
  borderMid:    'rgba(253,252,252,0.25)',
  borderActive: 'rgba(180,160,240,0.7)',
  glass:        'rgba(255,255,255,0.08)',
  glassActive:  'rgba(255,255,255,0.18)',

  // CTA button
  ctaBg:   'rgba(255,255,255,0.92)',
  ctaText: '#2A1F6E',

  // Page bg (behind device frame)
  pageBg: '#0c0c0f',
} as const;

export const TYPE = {
  display:   { fontSize: 28, letterSpacing: -0.56, lineHeight: 34 },
  heading:   { fontSize: 22, letterSpacing: -0.44, lineHeight: 28 },
  headingSm: { fontSize: 18, letterSpacing: -0.36, lineHeight: 24 },
  body:      { fontSize: 15, lineHeight: 22 },
  bodyLg:    { fontSize: 16, lineHeight: 24 },
  caption:   { fontSize: 11, letterSpacing: 1.1, lineHeight: 16 },
} as const;

export const FONTS = {
  heading:  'GeistMono-Light',    // weight 300
  mono:     'GeistMono-Regular',  // weight 400
  body:     'DMSans_400Regular',
  bodyMed:  'DMSans_500Medium',
  bodySemi: 'DMSans_600SemiBold',
} as const;
