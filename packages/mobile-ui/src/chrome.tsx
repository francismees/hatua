// App chrome — bottom nav and headers shared by the Hatua mobile apps.
// Tab configuration is supplied by each app; visual language is identical.

import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { Bell, ChevronDown, ChevronLeft, type LucideIcon } from "lucide-react-native";
import { FONT, GRADIENT, HT } from "./theme";
import { Avatar } from "./ui";

// The Hatua "H" — a butterfly in flight (glyph from the brand logo).
const BUTTERFLY_PATH =
  "M189.3,186.57c-.31,20.72,2.49,52.49,11.99,71.34,2.34,4.67,5.14,8.88,8.26,12.62,11.06,13.55,27.41,21.81,52.02,26.95l8.72,1.87,4.67-7.63c21.65-36.45,16.35-63.39-1.4-84.73-11.21-13.39-27.1-23.83-43.92-33.02,16.82-9.03,32.71-19.63,43.92-33.02,17.76-21.34,23.05-48.28,1.4-84.57l-4.67-7.79-8.72,1.87c-24.61,5.14-40.96,13.39-52.02,26.95-3.12,3.74-5.92,7.94-8.26,12.62-9.5,19-12.3,50.78-11.99,71.34h-30.68c.31-20.56-2.49-52.33-11.99-71.34-2.34-4.67-5.14-8.88-8.26-12.62-11.06-13.55-27.41-21.81-52.02-26.95l-8.72-1.87-4.67,7.79c-21.65,36.29-16.35,63.24,1.4,84.57,11.21,13.39,27.1,23.99,43.92,33.02-16.82,9.19-32.71,19.63-43.92,33.02-17.76,21.34-23.05,48.28-1.4,84.73l4.67,7.63,8.72-1.87c24.61-5.14,40.96-13.39,52.02-26.95,3.12-3.74,5.92-7.94,8.26-12.62,9.5-18.85,12.3-50.62,11.99-71.34h30.68ZM214.69,173.96c0-7.32,0-14.17.16-20.56.78-23.36,2.96-40.34,9.03-52.18,5.76-11.53,16.2-19,33.8-23.99,9.66,20.72,6.23,35.82-3.58,47.66-23.36,28.19-26.79,4.98-26.79,49.06s3.43,21.03,26.79,49.06c9.81,11.84,13.24,27.1,3.58,47.66-17.6-4.98-28.04-12.3-33.8-23.99-6.07-11.84-8.26-28.81-9.03-52.18-.16-6.39-.16-13.24-.16-20.56ZM133.07,153.4c.16,6.39.16,13.24.16,20.56s0,14.17-.16,20.56c-.78,23.36-2.96,40.34-9.03,52.18-5.76,11.68-16.2,19-33.8,23.99-9.66-20.56-6.23-35.82,3.58-47.66,23.36-28.04,26.79-4.98,26.79-49.06s-3.43-20.87-26.79-49.06c-9.81-11.84-13.24-26.95-3.58-47.66,17.6,4.98,28.04,12.46,33.8,23.99,6.07,11.84,8.26,28.81,9.03,52.18Z";

export function HatuaButterfly({ size = 72, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="60 40 240 270">
      <Path d={BUTTERFLY_PATH} fill={color} />
    </Svg>
  );
}

// ─── Hatua logo mark ──────────────────────────────────────────────────────────
export function HatuaMark({ size = 32, radius = 8 }: { size?: number; radius?: number }) {
  return (
    <LinearGradient
      colors={[...GRADIENT]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ width: size, height: size, borderRadius: radius, alignItems: "center", justifyContent: "center" }}
    >
      <HatuaButterfly size={size * 0.66} />
    </LinearGradient>
  );
}

export function HatuaLockup() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <HatuaMark size={28} radius={7} />
      <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.primary, letterSpacing: -0.2 }}>hatua</Text>
    </View>
  );
}

// ─── Notification bell button ────────────────────────────────────────────────
export function BellButton({ onPress, badge = false }: { onPress?: () => void; badge?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel="Notifications" style={styles.bellBtn}>
      <Bell size={20} color={HT.primary} />
      {badge ? <View style={styles.bellBadge} /> : null}
    </Pressable>
  );
}

// ─── Bottom tab navigation (tabs supplied per app) ───────────────────────────
export interface TabDef<K extends string = string> {
  key: K;
  label: string;
  icon: LucideIcon;
}

export function BottomNav<K extends string>({
  tabs,
  active,
  onChange,
  badges
}: {
  tabs: TabDef<K>[];
  active: K;
  onChange: (tab: K) => void;
  badges?: Partial<Record<K, boolean>>;
}) {
  return (
    <View style={styles.bottomNav}>
      {tabs.map((t) => {
        const on = t.key === active;
        const Icon = t.icon;
        return (
          <Pressable
            key={t.key}
            onPress={() => onChange(t.key)}
            style={styles.tabBtn}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
          >
            <View style={[styles.tabIconWrap, on ? { backgroundColor: HT.s50 } : null]}>
              <Icon size={24} color={on ? HT.secondary : HT.p300} strokeWidth={on ? 2.5 : 2} />
              {badges?.[t.key] && !on ? <View style={styles.tabDot} /> : null}
            </View>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: on ? HT.secondary : HT.p300 }}>
              {t.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ─── Home header (logo + context switcher + bell) ────────────────────────────
export function FeedHeader({
  childName = "Leo",
  childAvatarSource,
  onBell,
  onChild,
  badge = true
}: {
  childName?: string;
  childAvatarSource?: import("react-native").ImageSourcePropType;
  onBell?: () => void;
  onChild?: () => void;
  badge?: boolean;
}) {
  return (
    <View style={styles.feedHeader}>
      <HatuaLockup />
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Pressable onPress={onChild} style={styles.childSwitcher} accessibilityLabel={`Switch child, currently ${childName}`}>
          <Avatar initial={childName[0]} size={28} bg={HT.primary} fg="#fff" source={childAvatarSource} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.primary }}>{childName}</Text>
          <ChevronDown size={14} color={HT.primary} />
        </Pressable>
        <BellButton onPress={onBell} badge={badge} />
      </View>
    </View>
  );
}

// ─── Simple title header (back button + title + optional right) ───────────────
export function NavHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: ReactNode }) {
  return (
    <View style={styles.navHeader}>
      <Pressable onPress={onBack} style={styles.backBtn} accessibilityLabel="Back">
        <ChevronLeft size={20} color={HT.primary} />
      </Pressable>
      <Text style={styles.navTitle}>{title}</Text>
      <View style={{ width: 40, height: 40, alignItems: "center", justifyContent: "center" }}>{right}</View>
    </View>
  );
}

// ─── Tab header (title or avatar-context + bell) ─────────────────────────────
export function TabHeader({
  title,
  childName,
  childAvatarSource,
  subtitle,
  onBell,
  onChild,
  badge = false
}: {
  title?: string;
  childName?: string;
  childAvatarSource?: import("react-native").ImageSourcePropType;
  subtitle?: string;
  onBell?: () => void;
  onChild?: () => void;
  badge?: boolean;
}) {
  return (
    <View style={styles.tabHeader}>
      <View style={{ flex: 1 }}>
        {childName ? (
          <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>{subtitle || "Viewing growth for"}</Text>
        ) : null}
        <Pressable
          onPress={onChild}
          disabled={!onChild}
          accessibilityLabel={childName ? `Switch child, currently ${childName}` : undefined}
          style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: childName ? 2 : 0, alignSelf: "flex-start" }}
        >
          {childName ? <Avatar initial={childName[0]} size={24} bg={HT.primary} fg="#fff" source={childAvatarSource} /> : null}
          <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.text, letterSpacing: -0.3 }}>
            {childName || title}
          </Text>
          {childName ? <ChevronDown size={16} color={HT.primary} /> : null}
        </Pressable>
      </View>
      <BellButton onPress={onBell} badge={badge} />
    </View>
  );
}

// ─── Screen scaffold with bottom nav ─────────────────────────────────────────
export function TabScaffold<K extends string>({
  children,
  tabs,
  active,
  onChange,
  badges
}: {
  children: ReactNode;
  tabs: TabDef<K>[];
  active: K;
  onChange: (tab: K) => void;
  badges?: Partial<Record<K, boolean>>;
}) {
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas }}>
      <View style={{ flex: 1 }}>{children}</View>
      <BottomNav tabs={tabs} active={active} onChange={onChange} badges={badges} />
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexShrink: 0,
    backgroundColor: "rgba(255,255,255,0.97)",
    borderTopWidth: 1,
    borderTopColor: HT.border,
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingTop: 8
  },
  tabBtn: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    paddingTop: 6,
    paddingBottom: 10
  },
  tabIconWrap: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 999
  },
  tabDot: {
    position: "absolute",
    top: -2,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: HT.danger,
    borderWidth: 1.5,
    borderColor: "#fff"
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  bellBadge: {
    position: "absolute",
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: HT.danger,
    borderWidth: 1.5,
    borderColor: "#F2F5FA"
  },
  feedHeader: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  childSwitcher: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: HT.p50,
    borderRadius: 999,
    paddingVertical: 7,
    paddingLeft: 8,
    paddingRight: 12
  },
  navHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
    backgroundColor: HT.surface
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(30,60,114,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  navTitle: {
    fontFamily: FONT.bold,
    fontSize: 17,
    color: HT.text,
    flex: 1,
    textAlign: "center",
    letterSpacing: -0.2
  },
  tabHeader: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: HT.surface,
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  }
});
