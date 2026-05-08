---
name: Lifafa
description: Architect's blueprint on warm vellum — Geist Mono Light inscriptions on a #fdfcfc eggshell ground, pure obsidian ink, hairline borders, single black-pill CTA. Editorial-mobile, ledger-first, achromatic.
colors:
  eggshell: "#fdfcfc"
  powder: "#f5f3f1"
  chalk: "#e5e5e5"
  fog: "#b1b0b0"
  slate: "#a59f97"
  gravel: "#777169"
  obsidian: "#000000"
  white: "#ffffff"
  ink-shadow-1: "rgba(0,0,0,0.06)"
  ink-shadow-2: "rgba(0,0,0,0.04)"
  inset-hairline: "rgba(0,0,0,0.075)"
typography:
  display:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "48px"
    fontWeight: 300
    lineHeight: "52px"
    letterSpacing: "-0.96px"
  heading-lg:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "36px"
    fontWeight: 300
    lineHeight: "41px"
    letterSpacing: "-0.72px"
  heading:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "32px"
    fontWeight: 300
    lineHeight: "38px"
    letterSpacing: "-0.64px"
  heading-sm:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "20px"
    fontWeight: 300
    lineHeight: "28px"
    letterSpacing: "-0.4px"
  subheading:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "26px"
    letterSpacing: "-0.36px"
  body-lg:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0px"
  body:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0px"
  caption:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "0px"
  product-label:
    fontFamily: "GeistMono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: "20px"
    letterSpacing: "0.7px"
rounded:
  none: "0px"
  card: "16px"
  panel: "20px"
  modal: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  xl: "32px"
  section-min: "80px"
  section-max: "120px"
components:
  button-primary:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.eggshell}"
    typography: "{typography.product-label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.obsidian}"
    typography: "{typography.product-label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
    border: "1px solid {colors.chalk}"
  input-contained:
    backgroundColor: "{colors.white}"
    textColor: "{colors.obsidian}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.none}"
    padding: "14px 16px"
    border: "1px solid {colors.chalk}"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.card}"
    padding: "16px 18px"
    border: "1px solid {colors.chalk}"
  tab-bar:
    backgroundColor: "{colors.eggshell}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
    border-top: "1px solid {colors.chalk}"
  empty-state-heading:
    textColor: "{colors.obsidian}"
    typography: "{typography.heading-sm}"
---

# Design System: Lifafa

## 1. Overview

**Creative North Star: "An architect's blueprint on warm vellum."**

Lifafa is a ledger. The new system honors that — the surface is paper, not screen; the ink is absolute; the typography is the entire visual register. A single light-weight monospace (Geist Mono 300) sets every heading and reads as an inscription. Body and caption land in the same family at weight 400 — one typeface, one voice, calibrated by size and tracking.

The reference family: **ElevenLabs.** Eggshell ground, hairline borders, black pill CTA, zero gradient, zero chromatic accent. Editorial restraint applied to a mobile gift-ledger.

Lifafa is explicitly **not** a SaaS dashboard with sparkline cards and a single blue accent (the cream-and-blue dashboard family is anti-referenced in PRODUCT.md). It is also **not** an Indian-wedding cliché — no marigold, gold-on-maroon, henna swirls, or Devanagari display. The product is for an Indian audience; it does not perform Indianness. And it is not fintech.

The aesthetic family the system commits to: **the editorial restraint of ElevenLabs and Anthropic, the hairline craft of Linear, the warmth of Things 3 — translated to a near-white eggshell ground with a single mono typeface.** Density is moderate. Motion is rare. Color is absent.

**Key Characteristics:**

- Eggshell ground (`#fdfcfc`) as the universal surface. No gradient, no canvas variants.
- Geist Mono Light 300 for every display size with negative tracking (-0.02em).
- Geist Mono Regular 400 for body and caption. **One typeface, top to bottom.**
- Pure obsidian (`#000000`) for ink and primary CTA fill. The single contrast in the system.
- Hairline 1px `#e5e5e5` (Chalk) borders define every contained surface.
- One shadow vocabulary: a three-layer hairline shadow on the primary CTA. Cards float by border, not depth.
- A 1.5–2% paper grain over the eggshell preserves a tactile warmth (Lifafa's only divergence from strict ElevenLabs).
- Pill buttons (`9999px`), card panels (`16px`), modals (`24px`), and **bare 0px inputs**. The radius contrast between rounded-interactive and bare-data is the system's structural signal.

## 2. Colors: The Lifafa Palette

A **Restrained** color strategy: tinted neutrals, no chromatic accent. The strategic axis sits at the most disciplined point — every status, role, or category signal lives in outline-vs-fill, weight, or position. Hue carries no information.

### Surfaces

- **Eggshell** (`#fdfcfc`): Page ground. The 0.4% off-white is intentional warmth — it lands ink with extra weight versus pure `#ffffff`. Every screen sits on this color.
- **Powder** (`#f5f3f1`): Secondary surface, hover/pressed state, active row highlight.
- **White** (`#ffffff`): The lifted card surface. Used for white cards, white ghost-pill backgrounds, contained inputs. Pops 0.4% off the eggshell.

### Borders & dividers

- **Chalk** (`#e5e5e5`): The single border value. Cards, inputs, ghost-pill outlines, tab-bar separator. One hairline weight, used universally.

### Type

- **Obsidian** (`#000000`): Primary text. Headings, body, captions on eggshell or white. Reads as ink.
- **Gravel** (`#777169`): Secondary text — captions, sub-headings, navigation labels. Warm stone undertone separates it from a cold gray.
- **Slate** (`#a59f97`): Tertiary text — placeholder, disabled labels, deemphasized metadata.
- **Fog** (`#b1b0b0`): Disabled controls, third-party logos in social-proof grids, the lowest visible tier.

### Tab bar

The tab bar is the eggshell ground itself — separated from content by a 1px Chalk top border. No fill, no floating pill, no chrome.

### Named Rules

**The Eggshell Rule.** Page ground is `#fdfcfc`, never `#ffffff`. The 0.4% off-white reads as paper, not screen, and is the warmth that lets pure obsidian land as ink instead of as void.

**The Achromatic Rule.** No chromatic accent. No lavender, no rose, no indigo, no emerald, no orange dot. Status, role, and category differentiation come from outline-vs-fill, weight, position, or icon — never from hue. (The previous system reserved `#D4CCF0` lavender; that token is gone.)

**The Single-Contrast Rule.** Obsidian on Eggshell is the system's contrast. 20.5:1, well above WCAG AA. Every typographic emphasis is achievable with weight (300/400/700) and size; do not reach for color to communicate priority.

## 3. Typography

**Display & Body Font:** Geist Mono (with `ui-monospace, monospace` fallback). The entire system is one typeface, switched only by weight and size.

**Character:** A light-weight monospace as the entire visual register inverts every default for an Indian-wedding gift app. Mono reads as ledger inscription — measured, slightly archaic, unhurried. Light weight 300 at large sizes carries a classical-serif air without any actual serif. Regular weight 400 at small sizes lands as voice. The tracking is negative on every display size (-0.02em / -0.4 to -0.96 px) and zero on body — that compression is the system's other axis of emphasis.

### Hierarchy (verbatim ElevenLabs scale)

- **Display** (Geist Mono Light 300, 48px, line-height 52px / 1.08, letter-spacing -0.96px): The rare, ceremonial hero — first wedding created, totals revealed, welcome message. One per screen, never twice.
- **Heading-Lg** (Geist Mono Light 300, 36px, line-height 41px / 1.13, -0.72px): Onboarding screens, major section heads.
- **Heading** (Geist Mono Light 300, 32px, line-height 38px / 1.17, -0.64px): Standard screen titles, primary section heads.
- **Heading-Sm** (Geist Mono Light 300, 20px, line-height 28px / 1.4, -0.4px): Sub-section titles, empty-state headlines, card-group labels.
- **Subheading** (Geist Mono Regular 400, 18px, line-height 26px / 1.44, -0.36px): Card titles, hierarchical sub-heads.
- **Body-Lg** (Geist Mono Regular 400, 16px, line-height 24px / 1.5): Primary copy on calm screens — onboarding paragraphs, welcome prose. The most generous body size; reserved for screens where reading is the action.
- **Body** (Geist Mono Regular 400, 14px, line-height 20px / 1.43): Default body. Card text, descriptions, list rows.
- **Caption** (Geist Mono Regular 400, 13px, line-height 22px / 1.69): Metadata, dates, small annotations. The 1.69 line-height keeps captions breathable so 13px stays legible.
- **Product-Label** (Geist Mono Bold 700, 14px, +0.05em tracking / +0.7px letter-spacing): Reserved exclusively for primary-CTA pill labels. Until `GeistMono-Bold.ttf` is added to `assets/fonts/`, this falls back to Geist Mono Regular 400 with the same +0.7px tracking — the tracking carries the emphasis.

### Named Rules

**The Mono-Only Rule.** Geist Mono is the entire typographic system. Do not introduce a second typeface. Headings use Light 300; body and caption use Regular 400; product-label CTAs use Bold 700 (or Regular as a temporary substitute) at +0.05em.

**The Tight-Display Rule.** Display sizes carry negative letter-spacing (-0.4 to -0.96 px). Body and caption sit at zero tracking. Product-label CTA buttons sit at +0.05em (+0.7px) — the only positive tracking in the system. Do not loosen display tracking; do not tighten body tracking.

**The Body-Floor Rule.** Body type does not drop below 14px. Caption does not drop below 13px. Older relatives are part of the audience; line-height is generous (1.43+ for body, 1.69 for caption) and contrast is maximum (20.5:1) to compensate for the size cap matching ElevenLabs.

## 4. Elevation

The system is **flat with hairline definition**. Every contained surface is communicated by a 1px Chalk (`#e5e5e5`) border, not by shadow. White cards sit on the eggshell ground with the same hairline; the 0.4% chromatic gap between eggshell and pure white is enough to register as a lifted plane.

**Exactly one component carries a real shadow:** the primary CTA pill. It uses a three-layer ElevenLabs-style stack:

```
shadowColor: rgba(0,0,0,0.06), offset 0/0, radius 0  (1px outline)
shadowColor: rgba(0,0,0,0.04), offset 0/1, radius 2  (proximity)
shadowColor: rgba(0,0,0,0.04), offset 0/2, radius 4  (settled depth)
```

In React Native we approximate via a single shadow tuned to the visual midpoint of that stack (offset 0/2, opacity 0.08, radius 4) plus the 1px hairline. No other element carries shadow. Cards do not lift. Inputs do not lift. The tab bar does not float — it's a structural strip of eggshell with a top hairline.

The previous lavender CTA glow is gone.

### Inset hairline

White surfaces on the eggshell ground may use an inset shadow `rgba(0,0,0,0.075) 0 0 0 0.5px` instead of (or in addition to) a Chalk border. The inset reads as "the surface is debossed into the page" — useful for inputs where a visible 1px border feels too heavy.

### Named Rules

**The Hairline-Not-Shadow Rule.** Depth is communicated through Chalk borders and inset hairlines, not box-shadows. Cards float by border-against-eggshell, not by elevation.

**The Single-Shadow Rule.** Only the primary CTA pill carries the shadow stack. If a new component appears to need a shadow, the answer is no — find another structural signal.

**The Grain-Stays-Rule.** A barely-perceptible (1.5–2%) paper grain sits over the eggshell ground. Without it, the surface reads as digital. The grain is the difference between "white" and "vellum." This is Lifafa's one divergence from strict ElevenLabs.

## 5. Components

### Buttons

**Character:** Soft-edged pills, generous height, calm feedback. Two variants — primary (black on eggshell) and ghost (white on eggshell). Never more than one primary on a screen.

- **Shape:** Fully rounded (`borderRadius: 9999`), 52pt height. Touch target meets WCAG AA (≥44pt) with margin.
- **Primary:** Obsidian fill (`#000000`), eggshell text (`#fdfcfc`), Geist Mono Bold 14px label (Regular 400 as temporary fallback) at +0.7px letter-spacing. Carries the system's only shadow (ElevenLabs hairline stack). Used for the principal call-to-action on a screen, never twice. Single use of `#000` per screen.
- **Ghost:** White fill (`#ffffff`), 1px Chalk border (`#e5e5e5`), obsidian text. Same Geist Mono Bold 14px label. Used for secondary actions next to a primary, or as the standalone action on calm screens. The white-on-eggshell pop is the visual signal.
- **Disabled:** White fill, 1px Chalk border, Slate text (`#a59f97`). No shadow. Reads as withheld — present, not absent.
- **Press:** `activeOpacity: 0.82` on primary, `0.7` on ghost. No transform, no scale, no color shift.

### Inputs

**Character:** Bare, contained, editorial. The 0px radius distinguishes data-entry from interactive elements (pills, tags, cards) which all round.

- **Shape:** `borderRadius: 0` (editorial-bare). Single uniform shape across phone, OTP, amount, search, free-text.
- **Default:** White fill (`#ffffff`), 1px Chalk border, Geist Mono Regular 16px text in obsidian. Placeholder in Slate.
- **Prefix slot:** A right-divided 1px Chalk vertical line for `+91`, `$`, `₹`. Type inside is Geist Mono Regular 14px obsidian.
- **Active / Focus:** Border shifts to obsidian (`#000000`). No glow, no fill change, no color flash. The border *is* the focus signal.
- **Inset hairline:** Optional `rgba(0,0,0,0.075) 0 0 0 0.5px` inset shadow for the lifted-from-eggshell read.
- **Internal padding:** 14px vertical, 16px horizontal.

### Cards

**Character:** White panels on the eggshell ground. Each one a name-card laid flat — slightly off-page, defined by hairline.

- **Shape:** 16px radius (`rounded.card`).
- **Background:** White (`#ffffff`) — the 0.4% pop off the eggshell ground reads as "this is a tablet, not the ground."
- **Border:** 1px Chalk hairline.
- **Shadow:** None. See Elevation.
- **Internal padding:** 16px vertical, 18px horizontal.
- **Content layout:** Two-column. Left = title (Geist Mono Regular 18px subheading or 14px body) + sub (Geist Mono Regular 13px caption in Gravel). Right = a 56pt thumbnail (16px radius, 1px Chalk border, white background) holding an icon, image, or initial.
- **Press:** `activeOpacity: 0.85`. No lift, no scale.

### Tab bar (the structural strip)

**Character:** No floating pill. The tab bar is the eggshell ground itself — separated from content by a hairline.

- **Shape:** No radius. Full-width strip across the bottom, sitting on the eggshell.
- **Background:** Eggshell (`#fdfcfc`).
- **Top border:** 1px Chalk.
- **Items:** Equal-flex slots. Each carries an icon glyph above an 11px Geist Mono Regular label at +0.05em tracking. Icons stroke in obsidian when focused, Slate when dim. Labels in obsidian when focused, Gravel when dim. **Color, not opacity, carries state.**
- **State:** No bar fills, no underlines, no pills behind the active icon. The only signal is ink-vs-slate.

### Empty states

**Character:** Quiet rooms. A single emoji as motif, then a heading and a soft sub.

- **Composition:** Centered column. 44px emoji, 8px gap to a 20px Geist Mono Light heading-sm (`-0.4px` letter-spacing) in obsidian, 4px to a 14px Geist Mono Regular sub in Gravel.
- **No CTA in the empty body.** If an action is needed, it lives elsewhere on the screen (the tab bar, a header button). The empty state stays still.

### Screen surface (the canvas)

**Character:** Every screen sits on the eggshell ground. There is no canvas variant.

- **Composition:** A flat `#fdfcfc` background under a `Grain` SVG (1.5–2% opacity, fractal turbulence, desaturated) under the safe-area content layer. The previously-named gradient variants (`gradDeep`, `gradWarm`, `gradPrimary`, `gradLogin`) are token aliases that all resolve to flat eggshell — they remain only to keep existing screens compiling without per-file edits.
- **Variants:** none. Every screen is the same surface.

### Signature: the obsidian pill on the eggshell

This is the visual signature of the new system. A black pill in the lower portion of an eggshell screen, eggshell type inside, 1px hairline shadow underneath. It is the "place a card on the table" gesture, repeated across auth, the create-wedding flow, and any irreversible action. Treat it as singular; do not multiply it on a single screen.

## 6. Do's and Don'ts

### Do:

- **Do** anchor every screen on the flat `#fdfcfc` eggshell ground. The previous dusk gradient is gone; the current `gradDeep`/`gradWarm`/`gradPrimary`/`gradLogin` token aliases all resolve to flat eggshell.
- **Do** use the obsidian pill (`#000000` fill / `#fdfcfc` text) for the principal action on a screen — once per screen.
- **Do** use Geist Mono Light 300 for headings 18px and above. Drop to Geist Mono Regular 400 for body 16px and below.
- **Do** keep negative letter-spacing on display sizes (-0.4 to -0.96 px). Body and caption stay at zero tracking. The product-label CTA button is the only positive-tracking type (+0.7px).
- **Do** use 1px Chalk (`#e5e5e5`) borders to define every contained surface. White cards on eggshell read as lifted because of the hairline + 0.4% chroma gap.
- **Do** keep a 1.5–2% paper grain over the eggshell. Removing it makes the surface look digital.
- **Do** keep primary munshi actions in the lower half of the screen (single-hand reach, per PRODUCT.md).
- **Do** keep body type at 14px or larger and caption at 13px or larger; line-height stays generous (1.43+ for body, 1.69 for caption).

### Don't:

- **Don't** reintroduce gradient as a canvas. The four-stop dusk and its variants are retired.
- **Don't** introduce **any chromatic accent**. No lavender, no rose, no indigo dot, no emerald, no orange. Status and role differentiation come from outline-vs-fill, weight, and position — never from hue.
- **Don't** introduce **gold, marigold, maroon, or any wedding-cliché ornament** (henna swirls, Devanagari display fonts used decoratively, pattern fills). PRODUCT.md anti-references this; the visual system enforces the same line.
- **Don't** style this app like a **generic SaaS dashboard** (cream/white surfaces with a single blue accent, sparkline cards, hero-metric template, identical card grids). The new register is editorial-eggshell, not dashboard-cream.
- **Don't** import **fintech / payments tropes** (transaction tickers, balance cards with sparklines, navy-and-gold "trust" gradients). Lifafa records gifts; it does not move money.
- **Don't** import **consumer-social patterns** (photo grids, like buttons, large rounded image cards in feeds). There is no feed.
- **Don't** add new shadow tokens. The CTA hairline stack is the entire shadow vocabulary.
- **Don't** use **gradient text** (`background-clip: text`). Emphasis comes from weight and size.
- **Don't** use **side-stripe borders** (a 3-4px colored `border-left` on cards or alerts). Use full hairlines or background tints.
- **Don't** introduce a second typeface. DM Sans is dropped. Geist Mono is the entire system.
- **Don't** add radius to inputs. Inputs stay at `0px`. Pills stay at `9999px`. Cards at `16px`. The radius contrast is the structural signal.
- **Don't** reach for a modal as the first answer. Use inline progressive disclosure first; modals are reserved for irreversible confirmations.
- **Don't** stack two surface levels (a card inside a card). Pick one container.
- **Don't** animate layout properties (width, height, padding, margin). Animate `opacity`, `transform`, `translateY`. Ease out with quart/quint/expo curves.
