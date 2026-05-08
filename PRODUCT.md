# Product

## Register

product

## Users

Two roles share the same app:

- **Hosts** (bride, groom, immediate family) — primary account holders. Use the app during and after the wedding to see what was given, by whom, and to remember it later. Often older relatives present; reading and tap targets must work for them.
- **Munshi** (trusted family member or hired ledger-keeper) — the high-volume operator. Logs dozens of envelopes per hour at the venue, often standing, often distracted, often offline-on-the-edge. Speed and single-hand operation matter most for this role.

Job-to-be-done: **capture every gift accurately, fast, without disrupting the ceremony**, and let hosts revisit the record calmly afterward. Context is a chaotic live event for entry, and a quiet evening at home for review.

## Product Purpose

Lifafa replaces the paper notebook traditionally passed around at Indian weddings to record cash gifts (lifafas) and other contributions. It is a high-speed, private digital ledger — not a payments tool, not a social feed, not a registry. Success looks like: every gift captured the night it arrives, zero mis-attributions, and a record the family is glad to have ten years later.

## Brand Personality

Considered. Quiet. Dignified.

Voice: direct, warm, unhurried. Uses Hindi/Urdu domain words (lifafa, munshi) without over-explaining. Never effusive, never salesy. Never speaks to the user as a "user" — speaks to a host, or to a munshi, in their role.

Emotional goal: the user feels the app is **on their side during a stressful day**. After the wedding, the app feels like a leather-bound book they're glad to keep.

## Anti-references

- **Cream-and-blue SaaS dashboards** (the Stripe / Notion / Linear-knockoff template — pure-white surfaces, sparkline cards, hero-metric tiles, a single saturated blue accent, sans-everything typography). Not what this is. Lifafa is not a productivity tool aimed at knowledge workers. (Note: this rules out the *dashboard template*, not the editorial-eggshell aesthetic family — see Visual Register below.)
- **Indian-wedding-cliché design** — marigold orange, gold-on-maroon, henna patterns, mehndi swirls, Devanagari display fonts used decoratively. The product is for an Indian audience; it does not need to perform Indianness.
- **Fintech / payments apps** (Cred, PhonePe, Paytm). Lifafa records gifts; it does not move money. Borrowing fintech tropes (transaction tickers, balance cards, sparkline charts) misframes the product.
- **Consumer social / feed UIs**. No likes, no shares, no public feeds. Photo grids and engagement metrics are not the language here.

## Visual Register

The chosen visual register is **editorial-eggshell with a single mono typeface**, in the family of ElevenLabs and Anthropic. Specifically:

- A warm `#fdfcfc` eggshell ground (never pure `#ffffff`).
- Pure obsidian (`#000000`) ink for type and primary CTA — read as ledger ink on vellum, not as void on screen. The previous "no `#000`/`#fff`" guidance was a dark-canvas-era guard; on a warm eggshell ground this rule is intentionally relaxed.
- Geist Mono as the only typeface, light weight 300 for headings and regular 400 for body. No second typeface, no decorative serif.
- Hairline `#e5e5e5` borders define every contained surface; no shadow vocabulary except the primary CTA's three-layer hairline shadow.
- Achromatic — no chromatic accent. Status, role, and category differentiation come from outline-vs-fill, weight, and position.

This register is editorial, not dashboard. Cards exist but are restrained, not the ubiquitous container; sparklines and hero-metric tiles are explicitly rejected. See `DESIGN.md` for the full system.

## Design Principles

1. **Speed is dignity.** The munshi entering the 80th envelope deserves zero friction. Latency, taps, and decisions are all design-budgets we spend carefully.
2. **Quiet by default, expressive when it matters.** Most screens stay calm and out of the way. Reserve weight, color, and motion for the moments that genuinely warrant ceremony — first wedding created, totals revealed, a gift remembered.
3. **The record is the product.** Every UI choice serves the integrity and longevity of the data. Confirmations are real, edits are reversible, history is preserved.
4. **Two roles, one surface.** Host and munshi share the app without role-switching menus or separate apps. Layout adapts; identity does not fracture.
5. **Cultural fluency, not cultural costume.** Use the right words (lifafa, munshi, shagun) in the right places. Skip the visual tropes.

## Accessibility & Inclusion

- **WCAG AA** baseline across all screens — contrast ≥ 4.5:1 for body, 3:1 for large text and meaningful UI components; touch targets ≥ 44pt.
- **Older-relative usable.** Hosts include parents and aunts. Body type ≥ 14pt, generous line-height (≥1.43 for body, ≥1.69 for caption), and maximum-contrast obsidian-on-eggshell ink (20.5:1) compensate for matching the ElevenLabs scale on mobile. Thin weights are reserved for display sizes ≥18pt; body and caption stay at weight 400.
- **Reduced motion respected** — `prefers-reduced-motion` (or RN equivalent via `AccessibilityInfo`) gates non-essential transitions; splash and decorative animation degrade to static states.
- **Bilingual-ready.** Copy is written so future Hindi / Hinglish strings can drop in without layout breakage. No baked-in English idioms in critical paths.
- **Single-hand reachable.** Primary munshi actions live in the lower half of the screen.
