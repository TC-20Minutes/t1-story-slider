# Product

## Register

product

## Users

Mobile readers of 20 Minuten (Swiss news outlet) scrolling their news feed on a
phone, in short bursts (commute, breaks). They expect the fast, punchy,
tabloid-style 20 Minuten reading experience they already know from the native
app — not a redesigned or "premium agency" look.

## Product Purpose

Prototype for a new home-feed feature: the first teaser (T1) becomes a
horizontally swipeable multi-image/video story (Instagram-Stories style)
instead of just linking into the article. Success = the swipe interaction
feels native, fast, and unmistakably 20 Minuten — not like a different app.

## Brand Personality

Frisch, direkt, schnell (fresh, direct, fast) — tabloid energy, not corporate
calm. Bold color blocks (20min blue/pink/purple), high-contrast type, no
subtlety for its own sake.

## Anti-references

- Generic "premium SaaS/agency" aesthetics (glassmorphism, soft pastel
  gradients, oversized macro-whitespace, serif display type, squircle
  double-bezel cards) — these read as a different brand, not 20 Minuten.
- Desktop-first layouts, hover-driven interactions, or anything that stops
  looking/feeling like a native mobile app.
- Changing the existing 20 Minuten typography (font family/sizes) or the
  `20min` / `content` / `surface` / `buttons` color tokens in
  `tailwind.config.js`.

## Design Principles

- Preserve brand identity: existing typography and color tokens are fixed
  constraints, not starting points to iterate from.
- Motion should feel like a well-tuned native mobile carousel (physical,
  responsive to touch, quick) — smoother and cleaner than the current
  default, never flashy or agency-style.
- Stay mobile-app-shaped: no layout or interaction pattern that only makes
  sense on desktop/web.
- Prototype-grade craft is fine, but visible seams (jank, inconsistent
  spacing/shadows, abrupt transitions) should be cleaned up.

## Accessibility & Inclusion

No explicit requirements given; default to reasonable mobile a11y (touch
targets ≥ 40px, respect reduced-motion where the platform exposes it).
