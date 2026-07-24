# Glass placements, per Hatua surface

The map of where frosted glass belongs in the Hatua mobile apps and where it must not go. A placement qualifies only if it has a vivid backdrop (gradient, photo, or camera) and carries short, high-contrast content.

## Parent app

| Placement | Verdict | Tint | Notes |
|---|---|---|---|
| Bottom tab bar (floating over scrolling content) | Yes | light | Classic, safe, iOS-native feel. Content scrolls behind it. Keep icons and labels high contrast. |
| Feed hero image overlay (chip, title scrim) | Yes | dark or light | The hero already has a photo. A glass chip for the category, or a glass scrim behind the title, reads well. |
| Gallery full-screen viewer (caption bar, love/save controls) | Yes | dark | The viewer background is the photo. Glass footer with white caption is ideal. |
| Growth highlight card (the gradient card) | Yes, accents only | light | Glass chips or a small glass stat pill on the gradient. Do not move the highlight body text onto glass. |
| Today's schedule strip, homework card, story cards | No | - | These carry body text on the light canvas. Solid `Card` only. |
| School pinned items, billing, permissions, forms | No | - | Content-dense, text-heavy, on canvas. Solid surfaces. |
| Onboarding (over the gradient/photo intro screens) | Yes | light | Onboarding already uses a tint card; migrating it to real `GlassPanel` is a good first adoption. |

## Teacher app

| Placement | Verdict | Tint | Notes |
|---|---|---|---|
| Camera capture controls (shutter, mode, close, hint strip) | Yes | dark | The backdrop is the live camera. Glass controls are the canonical use and look excellent. |
| Today "Happening now" gradient hero (chips, small pills) | Yes, accents only | light | Proven placement. Chips and one-line labels on the gradient. Keep the capture CTA solid for tap clarity. |
| Floating inbox button | Yes | light or navy | A glass pill FAB over content. Ensure the unread badge stays high contrast. |
| Queue, Class, Day, composers | No | - | Text-dense working surfaces on canvas. Solid. |

## Shared / chrome

| Placement | Verdict | Tint | Notes |
|---|---|---|---|
| Modal and bottom-sheet scrims (the dimmed backdrop) | Yes | dark | A subtle glass scrim behind a sheet adds depth without a hard black overlay. Keep it light on intensity. |
| Toasts and transient banners over content | Situational | light | Only if they sit over colour and carry a short line. Otherwise solid. |

## The four disqualifiers

A placement is wrong if any of these is true:

1. **The backdrop is the plain `#F8FAFC` canvas or a white surface.** No blur target means no glass; it just looks like a weak card.
2. **It carries body or paragraph text.** Legibility drops; use a solid card.
3. **It carries sensitive or incident content.** Never dress safeguarding content as decoration.
4. **There is already glass beneath it.** One frosted layer per stack.
