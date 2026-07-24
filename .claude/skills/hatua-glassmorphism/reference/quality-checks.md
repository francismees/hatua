# Glass quality checks

Frosted glass fails quietly: it becomes unreadable rather than throwing an error. So every glass surface passes this gate before it ships. Thresholds come from `typeui-fundamentals/accessibility.md` (WCAG 2.1/2.2 AA).

## 1. Contrast, computed not eyeballed

The risk with glass is that the translucent fill lets a busy or dark backdrop bleed through and drag content contrast below the readable floor.

- Measure content against the **effective surface**: the tint fill composited over the **darkest region of the backdrop** the surface can sit on (the navy end of the Arctic gradient, the shadows in a photo). That worst case is what must pass.
- **Text:** normal text (< 18pt regular) needs **4.5:1**; large text (>= 18pt regular or >= 14pt bold) needs **3:1**.
- **Non-text:** meaningful icons, the glass edge, and any control outline need **3:1** against the adjacent surface.
- White content (`glassOnColor`) over `light` glass on the Arctic gradient passes comfortably because both the navy and turquoise ends of the gradient are dark. Verify anyway if the backdrop is a light photo, that is the case that fails.
- If you cannot compute a pairing, flag it for manual verification. "It looks fine" is not a measurement.

## 2. Render over a real backdrop and look

Contrast maths is necessary but not sufficient; frost also has to *read* as glass.

- Put the surface over the **actual gradient, photo, or camera** it will ship on, on a mobile-width viewport.
- Screenshot it. Confirm: it reads as frosted glass (you can sense the backdrop through it), the edge is visible, and the content is crisp.
- The most common failure is glass over the wrong backdrop (plain canvas, or a light photo that kills contrast). If the screenshot looks like a faint box, the placement is wrong, not the code.

## 3. Structural rules

- **No glass on glass.** One frosted layer per stack.
- **No glass on white / canvas.** No blur target means it is not glass.
- **No body text or sensitive content on glass.** Short labels, chips, icons, one line only.
- **Shape cohesion.** Radii and spacing match the surrounding solid components.

## 4. Performance and motion

- Keep `intensity` moderate (the primitives default to 36, chips 24). High intensity on large surfaces drops frames on mid-range Android.
- Prefer one large glass surface over many small ones on a scrolling screen.
- Never animate blur `intensity`. Animate `opacity` or `transform` instead.
- On a long scroll, a fixed glass tab bar is fine; a glass surface per list row is not.

## 5. Build health

- `npx tsc --noEmit -p apps/parent-mobile` and `npx tsc --noEmit -p apps/teacher-mobile` both clean.
- No new console errors in the Expo web preview.
- If the surface must work in the deployed web demo, confirm the frost renders there too (Expo web maps `BlurView` to `backdrop-filter`, which all current target browsers support).

## Quick pass/fail

Ship the glass only if every line is true:

- [ ] Content contrast computed against the worst-case backdrop and meets AA (4.5:1 / 3:1).
- [ ] Rendered over the real backdrop and screenshotted; reads as frost, content crisp.
- [ ] Not on glass, not on white, no prose, no sensitive content.
- [ ] Radii and spacing match the solid components around it.
- [ ] Intensity moderate; no animated blur.
- [ ] Both apps typecheck; no new console errors.

If any box is unchecked, use a solid `Card` instead.
