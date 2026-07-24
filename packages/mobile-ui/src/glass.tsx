// Hatua glass surfaces. Frosted, translucent layers that sit on top of vivid backdrops (the
// Arctic gradient, photos, the live camera) without fighting the warm, solid, light design of
// the content itself. True frost uses expo-blur (native BlurView, and backdrop-filter on web);
// a tuned tint overlay plus a hairline light edge guarantee a visible, legible surface even
// where the platform cannot blur.
//
// Rule of thumb, enforced by the hatua-glassmorphism skill: glass is an ACCENT over colour,
// never a replacement for the content cards that carry body text on the plain canvas.

import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";
import { HT } from "./theme";

export type GlassTint = "light" | "dark" | "navy";

// Per-tint recipe: the BlurView tint, the translucent fill painted over the blur (this is what
// makes the surface visible and controls how much backdrop shows through), and the hairline edge.
export const GLASS: Record<
  GlassTint,
  { blur: "light" | "dark" | "default"; fill: string; border: string; onColor: string }
> = {
  // Over the Arctic gradient or bright photos. Content on it is white.
  light: { blur: "light", fill: "rgba(255,255,255,0.16)", border: "rgba(255,255,255,0.38)", onColor: HT.onDark },
  // Over the live camera or dark photography. Content on it is white.
  dark: { blur: "dark", fill: "rgba(13,26,51,0.28)", border: "rgba(255,255,255,0.20)", onColor: HT.onDark },
  // Brand-tinted glass for mixed or lighter backdrops, used sparingly. Content on it is white.
  navy: { blur: "light", fill: "rgba(30,60,114,0.20)", border: "rgba(255,255,255,0.30)", onColor: HT.onDark }
};

// Default blur strength. Kept moderate: enough frost to separate layers, not so much it costs
// frames on mid-range Android. Android needs the experimental method to blur at all.
const DEFAULT_INTENSITY = 36;

export function GlassSurface({
  children,
  tint = "light",
  intensity = DEFAULT_INTENSITY,
  radius = 20,
  bordered = true,
  style
}: {
  children?: ReactNode;
  tint?: GlassTint;
  intensity?: number;
  radius?: number;
  bordered?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const g = GLASS[tint];
  return (
    <BlurView
      intensity={intensity}
      tint={g.blur}
      experimentalBlurMethod="dimezisBlurView"
      style={[
        {
          borderRadius: radius,
          overflow: "hidden",
          borderWidth: bordered ? StyleSheet.hairlineWidth * 2 : 0,
          borderColor: g.border
        },
        style
      ]}
    >
      {/* Tint fill: guarantees a visible, on-brand surface and floors the contrast for content. */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: g.fill }]} />
      {children}
    </BlurView>
  );
}

// A glass panel: GlassSurface with comfortable padding and a soft lift, for use on the gradient
// hero or over imagery. Not for body-text content on the plain canvas. (Named GlassPanel to
// avoid clashing with the legacy no-blur GlassCard tint surface in ui.tsx, which the
// hatua-glassmorphism skill flags as fake glass to migrate.)
export function GlassPanel({
  children,
  tint = "light",
  intensity,
  radius = 20,
  padding = 16,
  style
}: {
  children?: ReactNode;
  tint?: GlassTint;
  intensity?: number;
  radius?: number;
  padding?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <GlassSurface tint={tint} intensity={intensity} radius={radius} style={[styles.cardShadow, style]}>
      <View style={{ padding }}>{children}</View>
    </GlassSurface>
  );
}

// A glass pill for chips and badges sitting on colour (gradient headers, photo overlays).
export function GlassChip({
  children,
  tint = "light",
  intensity = 24,
  style
}: {
  children?: ReactNode;
  tint?: GlassTint;
  intensity?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <GlassSurface tint={tint} intensity={intensity} radius={999} style={style}>
      <View style={styles.chipInner}>{children}</View>
    </GlassSurface>
  );
}

// Convenience: the correct content colour for a given glass tint, so callers never guess.
export function glassOnColor(tint: GlassTint = "light"): string {
  return GLASS[tint].onColor;
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#0B1730",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6
  },
  chipInner: { paddingHorizontal: 12, paddingVertical: 6, flexDirection: "row", alignItems: "center", gap: 6 }
});
