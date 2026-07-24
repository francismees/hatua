# Glass recipes (React Native / Expo)

Copy-paste patterns using the `@hatua/mobile-ui` primitives. All content colours come from `glassOnColor(tint)`; never hard-code white and hope.

## Setup (already done)

`expo-blur` is installed in both apps and declared as a `@hatua/mobile-ui` peer. The primitives set `experimentalBlurMethod="dimezisBlurView"` so Android blurs. On Expo web the `BlurView` compiles to `backdrop-filter`. Nothing else to configure.

```tsx
import { GlassSurface, GlassPanel, GlassChip, glassOnColor, FONT } from "@hatua/mobile-ui";
```

## Chip on the gradient hero

```tsx
<GlassChip tint="light">
  <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: glassOnColor("light") }}>Now</Text>
</GlassChip>
```

## Panel over the gradient (accent card)

```tsx
<GlassPanel tint="light" style={{ marginTop: 14 }}>
  <Text style={{ fontFamily: FONT.semibold, fontSize: 13.5, color: glassOnColor("light") }}>
    One short line only. If it needs a paragraph, use a solid Card.
  </Text>
</GlassPanel>
```

## Camera controls (over the live camera)

Use `dark` tint. The control row sits at the bottom of the camera surface.

```tsx
<GlassSurface tint="dark" radius={28} style={{ position: "absolute", left: 16, right: 16, bottom: 24 }}>
  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-around", padding: 16 }}>
    {/* library button, shutter, flip: white icons via glassOnColor("dark") */}
  </View>
</GlassSurface>
```

## Gallery full-screen caption bar (over the photo)

```tsx
<GlassSurface tint="dark" radius={0} style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
  <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 }}>
    <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: glassOnColor("dark") }}>{caption}</Text>
    <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>
      {date} · {teacher}
    </Text>
  </View>
</GlassSurface>
```

## Floating glass tab bar (over scrolling content)

Wrap the bottom nav in a `GlassSurface`. Give the scroll view bottom padding equal to the bar height plus the safe-area inset so content is never hidden. Use `light` or `navy`, and keep icon and label contrast high (the active tint stays a solid colour on top of the glass, not a translucent one).

```tsx
<GlassSurface tint="light" radius={24} bordered style={{ position: "absolute", left: 12, right: 12, bottom: insets.bottom + 8 }}>
  {/* the existing BottomNav content, on top of the frost */}
</GlassSurface>
```

## Floating action button (inbox FAB)

```tsx
<GlassChip tint="navy" style={{ position: "absolute", right: 16, top: insets.top + 8 }}>
  <InboxIcon size={18} color={glassOnColor("navy")} />
</GlassChip>
```

Keep the unread badge a solid `HT.danger` circle so it stays above the 3:1 non-text contrast floor.

## Modal / sheet scrim

A gentle glass dim behind a sheet, softer than a hard black overlay.

```tsx
<GlassSurface tint="dark" intensity={20} radius={0} style={StyleSheet.absoluteFill}>
  {/* the sheet renders above this */}
</GlassSurface>
```

## Do not

- Do not nest a `GlassSurface` inside another `GlassSurface`.
- Do not animate `intensity`; animate opacity or transform instead.
- Do not place a `GlassPanel` on the `#F8FAFC` canvas; it will look like a faint grey box.
- Do not put more than one line of prose, or any sensitive content, on glass.
