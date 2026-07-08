// Base UI components ported from the design prototype (icons-base.jsx)

import type { ReactNode } from "react";
import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  BookOpen,
  Heart,
  Palette,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, HT, SHADOW_CARD } from "./theme";

// ─── Avatar ───────────────────────────────────────────────────────────────────
export function Avatar({
  initial = "A",
  size = 40,
  bg = HT.p100,
  fg = HT.primary,
  source
}: {
  initial?: string;
  size?: number;
  bg?: string;
  fg?: string;
  source?: ImageSourcePropType;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        overflow: "hidden"
      }}
    >
      {source ? (
        <Image source={source} style={{ width: size, height: size }} resizeMode="cover" />
      ) : (
        <Text style={{ fontFamily: FONT.bold, fontSize: size * 0.4, color: fg, lineHeight: size * 0.5 }}>{initial}</Text>
      )}
    </View>
  );
}

// ─── Chip (category pill — Tertiary fill + navy text) ─────────────────────────
export type ChipVariant = "tertiary" | "secondary" | "primary" | "success" | "warning" | "danger";

const CHIP_VARIANTS: Record<ChipVariant, { bg: string; color: string }> = {
  tertiary: { bg: HT.tertiary, color: HT.onTertiary },
  secondary: { bg: HT.s50, color: HT.secondary },
  primary: { bg: HT.p50, color: HT.primary },
  success: { bg: HT.successBg, color: HT.success },
  warning: { bg: HT.warningBg, color: HT.warning },
  danger: { bg: HT.dangerBg, color: HT.danger }
};

export function Chip({
  children,
  variant = "tertiary",
  small = false,
  style
}: {
  children: ReactNode;
  variant?: ChipVariant;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const v = CHIP_VARIANTS[variant];
  return (
    <View
      style={[
        {
          alignSelf: "flex-start",
          backgroundColor: v.bg,
          borderRadius: 999,
          paddingHorizontal: small ? 8 : 11,
          paddingVertical: small ? 2 : 4
        },
        style
      ]}
    >
      <Text style={{ fontFamily: FONT.semibold, fontSize: small ? 11 : 12, color: v.color }}>{children}</Text>
    </View>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({
  children,
  style,
  onPress
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}) {
  const base: StyleProp<ViewStyle> = [
    { backgroundColor: HT.surface, borderRadius: 20, overflow: "hidden" },
    SHADOW_CARD,
    style
  ];
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={base}>
        {children}
      </Pressable>
    );
  }
  return <View style={base}>{children}</View>;
}

// ─── Toggle (iOS-style) ───────────────────────────────────────────────────────
export function Toggle({ on = false, onChange }: { on?: boolean; onChange?: (next: boolean) => void }) {
  return (
    <Pressable
      onPress={() => onChange && onChange(!on)}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      style={{
        width: 51,
        height: 31,
        borderRadius: 999,
        backgroundColor: on ? HT.secondary : "#E5E5EA",
        flexShrink: 0
      }}
    >
      <View
        style={{
          position: "absolute",
          top: 2,
          left: on ? 22 : 2,
          width: 27,
          height: 27,
          borderRadius: 14,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 6,
          elevation: 3
        }}
      />
    </Pressable>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────
export type BtnVariant = "primary" | "secondary" | "white" | "ghost" | "gradient" | "outline" | "danger";

export function Btn({
  children,
  variant = "primary",
  onPress,
  style,
  height = 52
}: {
  children: ReactNode;
  variant?: BtnVariant;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  height?: number;
}) {
  const inner = (
    <View style={[styles.btnInner, { height }]}>
      {children}
    </View>
  );
  if (variant === "gradient") {
    return (
      <Pressable onPress={onPress} style={[{ borderRadius: 999, overflow: "hidden" }, style]}>
        <LinearGradient colors={[...GRADIENT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          {inner}
        </LinearGradient>
      </Pressable>
    );
  }
  const variantStyle: ViewStyle =
    variant === "primary"
      ? { backgroundColor: HT.primary }
      : variant === "secondary"
        ? { backgroundColor: HT.secondary }
        : variant === "white"
          ? { backgroundColor: "#fff" }
          : variant === "ghost"
            ? { backgroundColor: "transparent", borderWidth: 1.5, borderColor: HT.s100 }
            : variant === "outline"
              ? { backgroundColor: "transparent", borderWidth: 1.5, borderColor: HT.border }
              : { backgroundColor: HT.danger };
  return (
    <Pressable onPress={onPress} style={[{ borderRadius: 999 }, variantStyle, style]}>
      {inner}
    </Pressable>
  );
}

export function btnTextColor(variant: BtnVariant): string {
  if (variant === "white") return HT.primary;
  if (variant === "ghost") return HT.secondary;
  if (variant === "outline") return HT.text2;
  return "#fff";
}

export function BtnText({ variant = "primary", children }: { variant?: BtnVariant; children: ReactNode }) {
  return <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: btnTextColor(variant) }}>{children}</Text>;
}

// ─── Glass card (for gradient backgrounds) ────────────────────────────────────
export function GlassCard({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[
        {
          backgroundColor: "rgba(255,255,255,0.13)",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.2)",
          borderRadius: 20
        },
        style
      ]}
    >
      {children}
    </View>
  );
}

// ─── Nursery photo placeholder ────────────────────────────────────────────────
export type SceneType = "outdoor" | "art" | "blocks" | "circle" | "lunch" | "garden";

const SCENES: Record<SceneType, { colors: [string, string, string]; icon: LucideIcon; label: string }> = {
  outdoor: { colors: ["#B8D4DF", "#E5F3F8", "#9ACBDA"], icon: Sun, label: "Outdoor play" },
  art: { colors: ["#F7DBBC", "#FEF6EE", "#F2CBA1"], icon: Palette, label: "Art time" },
  blocks: { colors: ["#C2CFE3", "#EFF7F9", "#DCEDF2"], icon: Sparkles, label: "Building" },
  circle: { colors: ["#DCEDF2", "#F2F5FA", "#B8D4DF"], icon: BookOpen, label: "Circle time" },
  lunch: { colors: ["#FBEAD7", "#FEF6EE", "#F7DBBC"], icon: Heart, label: "Lunch" },
  garden: { colors: ["#C2D5C3", "#EFF7F9", "#B8D4DF"], icon: Sprout, label: "Garden" }
};

export function NurseryPhoto({
  type = "outdoor",
  height = 200,
  label,
  showLabel = true,
  style,
  source
}: {
  type?: SceneType;
  height?: number | "100%";
  label?: string;
  showLabel?: boolean;
  style?: StyleProp<ViewStyle>;
  source?: ImageSourcePropType;
}) {
  const s = SCENES[type];
  const Icon = s.icon;
  if (source) {
    return (
      <View style={[{ height, overflow: "hidden" }, style]}>
        <Image source={source} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
        {showLabel && label ? (
          <View style={styles.photoLabel}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: "#fff" }}>{label}</Text>
          </View>
        ) : null}
      </View>
    );
  }
  return (
    <LinearGradient
      colors={s.colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ height, alignItems: "center", justifyContent: "center", overflow: "hidden" }, style]}
    >
      <View style={styles.photoBubbleTop} />
      <View style={styles.photoBubbleBottom} />
      <Icon size={44} color="rgba(30,60,114,0.16)" strokeWidth={1.4} />
      {showLabel ? (
        <View style={styles.photoLabel}>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: "#fff" }}>{label || s.label}</Text>
        </View>
      ) : null}
    </LinearGradient>
  );
}

// ─── Safeguard note ───────────────────────────────────────────────────────────
export function SafeguardNote({ center = false }: { center?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, justifyContent: center ? "center" : "flex-start" }}>
      <ShieldCheck size={14} color={HT.text3} />
      <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>
        Visible to school director for safeguarding
      </Text>
    </View>
  );
}

// ─── Attribution line ─────────────────────────────────────────────────────────
export function Attribution({
  initial,
  teacher,
  time,
  activity,
  source
}: {
  initial: string;
  teacher: string;
  time?: string;
  activity?: string;
  source?: ImageSourcePropType;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
      <Avatar initial={initial} size={30} bg={HT.primary} fg="#fff" source={source} />
      <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, flexShrink: 1 }}>
        <Text style={{ fontFamily: FONT.semibold, color: HT.text }}>{teacher}</Text>
        {time ? ` · ${time}` : ""}
        {activity ? ` · ${activity}` : ""}
      </Text>
    </View>
  );
}

// ─── Story circle ─────────────────────────────────────────────────────────────
export function StoryCircle({
  label,
  state = "new",
  type = "outdoor",
  onPress,
  source
}: {
  label: string;
  state?: "new" | "seen";
  type?: SceneType;
  onPress?: () => void;
  source?: ImageSourcePropType;
}) {
  const s = SCENES[type];
  const Icon = s.icon;
  return (
    <Pressable onPress={onPress} style={{ alignItems: "center", gap: 6 }}>
      <View
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          borderWidth: state === "new" ? 2.5 : 1.5,
          borderColor: state === "new" ? HT.secondary : HT.border,
          padding: 3,
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {source ? (
          <View style={{ width: 54, height: 54, borderRadius: 27, overflow: "hidden" }}>
            <Image source={source} style={{ width: 54, height: 54 }} resizeMode="cover" />
          </View>
        ) : (
          <LinearGradient
            colors={s.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: 54, height: 54, borderRadius: 27, alignItems: "center", justifyContent: "center" }}
          >
            <Icon size={22} color="rgba(30,60,114,0.4)" strokeWidth={1.5} />
          </LinearGradient>
        )}
      </View>
      <Text
        numberOfLines={1}
        style={{
          fontFamily: state === "new" ? FONT.semibold : FONT.medium,
          fontSize: 12,
          color: state === "new" ? HT.text : HT.text3,
          maxWidth: 68
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

// ─── Skeleton placeholder ─────────────────────────────────────────────────────
export function Skel({
  w = "100%",
  h = 14,
  r = 8,
  style
}: {
  w?: number | `${number}%`;
  h?: number;
  r?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[{ width: w, height: h, borderRadius: r, backgroundColor: "#E3E9F1" }, style]} />;
}

// ─── Progress bar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, height = 4, track = HT.s100 }: { value: number; height?: number; track?: string }) {
  return (
    <View style={{ height, backgroundColor: track, borderRadius: 999, overflow: "hidden" }}>
      <View style={{ height: "100%", width: `${value}%`, backgroundColor: HT.secondary, borderRadius: 999 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  btnInner: {
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  photoBubbleTop: {
    position: "absolute",
    top: -24,
    right: -24,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.18)"
  },
  photoBubbleBottom: {
    position: "absolute",
    bottom: -12,
    left: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.14)"
  },
  photoLabel: {
    position: "absolute",
    left: 12,
    bottom: 10,
    backgroundColor: "rgba(21,41,79,0.48)",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999
  }
});
