---
name: hatua-glassmorphism
description: Build cohesive glassmorphism (frosted glass) surfaces in the Hatua mobile apps (parent and teacher, React Native / Expo) that blend with the existing warm, solid, light design instead of fighting it. Use when adding glass panels, chips, tab bars, camera or gallery overlays, or any translucent surface to a mobile screen, or when reviewing whether a proposed glass treatment is on-brand and accessible. Pairs with typeui-fundamentals for the underlying accessibility and depth principles.
license: MIT
metadata:
  author: Hatua
  surface: mobile (React Native / Expo)
---

# Hatua Glassmorphism, Agent Instructions

How to add frosted-glass surfaces to the Hatua mobile apps so they feel like part of the product, not a reskin. The reusable primitives already exist in `@hatua/mobile-ui`; this skill tells you **when** to reach for them, **how** to use them, and **what** to check before shipping.

Read `typeui-fundamentals` alongside this skill: it owns the universal accessibility and depth rules (contrast ratios, elevation meaning). This skill owns the Hatua-specific glass decisions. When they conflict, accessibility wins, always.

## The one rule

**Glass is an accent layer on top of colour, never a replacement for the content cards that carry body text on the plain canvas.**

Hatua's design is deliberately warm, solid, and light, for stressed parents and teachers on mid-range phones in bright sunlight. Frosted glass only reads as glass when there is something vivid behind it to blur, and it only stays legible when the content on it has real contrast. So glass belongs over the Arctic gradient, over photos, and over the live camera. It does not belong over the flat `#F8FAFC` canvas, and it never carries the Feed's body-text cards. Break this rule and you get grey mush that is both ugly and unreadable.

## The primitives (already built)

Import from `@hatua/mobile-ui`. Source: `packages/mobile-ui/src/glass.tsx`.

| Export | What it is |
|---|---|
| `GlassSurface` | The base frosted surface: `expo-blur` `BlurView` + a tuned tint fill + a hairline light edge. Props: `tint`, `intensity`, `radius`, `bordered`, `style`. |
| `GlassPanel` | `GlassSurface` with padding and a soft drop shadow, for cards over the gradient or imagery. Props add `padding`. |
| `GlassChip` | A pill-shaped `GlassSurface` for chips and badges on colour. |
| `GLASS` | The token map: per-tint `{ blur, fill, border, onColor }`. |
| `glassOnColor(tint)` | Returns the correct content colour for a tint. Never guess text colour on glass, call this. |

Never hand-roll a translucent `View` and call it glass. The legacy `GlassCard` in `ui.tsx` is exactly that (a no-blur tint card used in onboarding); treat it as fake glass to migrate, not a model to copy.

## The three tints

Choose by what is behind the surface:

- **`light`** (default): over the **Arctic gradient** or **bright photos**. White frost, content is white (`glassOnColor("light")`). This is the workhorse.
- **`dark`**: over the **live camera** or **dark photography**. Dark frost, content is white.
- **`navy`**: brand-tinted glass for **mixed or lighter** backdrops, used sparingly. Content is white.

The blur strength defaults to a moderate 36 (chips 24). Do not push intensity high on large surfaces; it costs frames on Android and buries the backdrop the glass depends on.

## Golden rules for cohesion

1. **Match the existing shape language.** Use the same radii the app already uses (cards 20, inputs 14, pills 999) and the same spacing rhythm. Glass should look like the existing components, just frosted.
2. **Keep one glass layer per stack.** Glass on glass turns to soup. One frosted surface over the backdrop, solid content on top.
3. **Content on glass is always high-contrast and simple.** Short labels, chips, icons, a single line of white text. If it needs a paragraph, it needs a solid card, not glass.
4. **Never tint the brand away.** The turquoise and navy identity lives in the solid UI. Glass borrows the gradient behind it; it does not introduce new colours.
5. **Respect the safeguarding and clarity promises.** Do not put sensitive content, incident text, or Feed body copy on glass. Legibility is a feature here, not a nice-to-have.

## Where glass fits, and where it must not

See `reference/placements.md` for the full per-surface map. In short:

- **Yes:** floating tab bar over scrolling content, chips and badges on the gradient hero (Today, Growth highlight, feed hero overlay), camera capture controls, the gallery full-screen caption bar, the floating inbox button, modal and sheet scrims.
- **No:** the parent Feed content cards, anything carrying body or paragraph text on the light canvas, sensitive or incident content, and any surface whose backdrop is plain white (the frost is invisible, so it is pointless).

## How to build it

Recipes (tab bar, header chip, camera controls, gallery caption, FAB, modal scrim), the `expo-blur` setup, and the web-versus-native notes are in `reference/recipes.md`. Key facts:

- React Native has no CSS `backdrop-filter`. Real frost comes from `expo-blur`'s `BlurView`. On Expo web it compiles to `backdrop-filter`; on native it is a true `BlurView`. Android needs `experimentalBlurMethod="dimezisBlurView"` (already set in the primitives).
- The tint fill in each primitive guarantees a visible, on-brand surface even where a platform cannot blur, so the surface degrades gracefully rather than vanishing.

## Quality gate (run before shipping any glass)

Glass fails quietly by becoming unreadable, so the check is not optional. Full checklist in `reference/quality-checks.md`. The non-negotiables:

1. **Contrast, computed not eyeballed.** Content on glass meets WCAG AA: 4.5:1 for normal text, 3:1 for large text and for meaningful icons and borders, measured against the *effective* surface (the tint fill over the darkest part of the backdrop). If you cannot compute it, flag it.
2. **Render it over a real backdrop and look.** Put it over the actual gradient or photo it will ship on, screenshot it, and confirm it reads as frosted glass and the content is crisp. Glass over the wrong backdrop is the most common failure.
3. **No glass on glass, no glass on white, no body text on glass.**
4. **Typecheck both apps** (`npx tsc --noEmit -p apps/parent-mobile` and `-p apps/teacher-mobile`).
5. **Motion and performance:** keep intensity moderate, avoid animating blur intensity, and prefer one large glass surface over many small ones on a scrolling screen.

If a glass idea cannot pass the contrast check or has no vivid backdrop, it is the wrong tool. Use a solid `Card` instead and move on.
