// Profile sheet, Billing, Settings — ported from screens-profile.jsx

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ChevronRight,
  Clock,
  Download,
  FileText,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  Settings,
  Users,
  Wallet,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, HT } from "../theme";
import type { AppState, Nav, ProfileScreen as ProfileScreenName } from "../navigation";
import { Avatar, Btn, Card, Chip, Toggle } from "../ui";
import { NavHeader } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { useParentApp } from "../child-context";

// ─── Profile sheet (overlay on the main app) ─────────────────────────────────
export function ProfileSheet({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const items: { icon: LucideIcon; label: string; screen?: ProfileScreenName; danger?: boolean; close?: boolean }[] = [
    { icon: Wallet, label: "Billing & Subscription", screen: "billing" },
    { icon: Settings, label: "Settings", screen: "settings" },
    { icon: Users, label: "Switch child", close: true },
    { icon: HelpCircle, label: "Help & support" },
    { icon: LogOut, label: "Sign out", danger: true }
  ];
  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable onPress={nav.closeProfile} style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(14,30,60,0.55)" }]} />
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 8 }]}>
        <View style={{ alignItems: "center", paddingTop: 12, paddingBottom: 4 }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: HT.border }} />
        </View>
        <View style={styles.sheetProfile}>
          <View>
            <Avatar initial="S" size={58} bg={HT.secondary} fg="#fff" source={demoMedia(app.parent.avatarKey)} />
            <View style={styles.sheetOnline}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: HT.success }} />
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text }}>{app.parent.name}</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3, marginTop: 2 }}>
              {app.parent.email}
            </Text>
            <View style={{ flexDirection: "row", marginTop: 6 }}>
              <View style={styles.trialPill}>
                <Clock size={12} color={HT.primary} />
                <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: HT.primary }}>{`Trial — ${app.subscription.trialDaysLeft} days left`}</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ paddingTop: 8 }}>
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Pressable
                key={item.label}
                onPress={() => {
                  if (item.close) {
                    nav.closeProfile();
                    return;
                  }
                  if (item.screen) nav.goProfile(item.screen);
                }}
                style={[styles.sheetItem, i < items.length - 1 ? styles.sheetItemBorder : null]}
              >
                <View style={[styles.sheetItemIcon, { backgroundColor: item.danger ? HT.dangerBg : HT.p50 }]}>
                  <Icon size={18} color={item.danger ? HT.danger : HT.primary} />
                </View>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: item.danger ? HT.danger : HT.text, flex: 1 }}>
                  {item.label}
                </Text>
                {!item.danger ? <ChevronRight size={16} color={HT.p300} /> : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

// ─── Billing ──────────────────────────────────────────────────────────────────
function BillingScreen({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const history = app.subscription.history;
  const statusVariant = { Paid: "success", Upcoming: "secondary", Trial: "tertiary" } as const;
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas }}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Billing & Subscription" onBack={nav.closeProfile} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: insets.bottom + 24 }}>
        {/* Status card */}
        <LinearGradient colors={[...GRADIENT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 20, padding: 20, marginBottom: 16 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
            <View>
              <Text style={styles.billingKicker}>HATUA SUBSCRIPTION</Text>
              <Text style={{ fontFamily: FONT.bold, fontSize: 22, color: "#fff" }}>Free Trial</Text>
            </View>
            <View style={styles.activePill}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: "#fff" }}>Active</Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.2)", marginBottom: 14 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View>
              <Text style={styles.billingMetaLabel}>Trial ends</Text>
              <Text style={styles.billingMetaValue}>{app.subscription.trialEnds}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.billingMetaLabel}>Then</Text>
              <Text style={styles.billingMetaValue}>{app.subscription.monthly}</Text>
            </View>
          </View>
        </LinearGradient>
        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Info size={16} color={HT.secondary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.s700, lineHeight: 19, flex: 1 }}>
            This is your Hatua subscription, not school fees. School fees are paid directly to {app.school.name}.
          </Text>
        </View>
        <Text style={styles.subheading}>Payment method</Text>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 14, marginBottom: 16, flexDirection: "row", gap: 12, alignItems: "center" }}>
          <View style={styles.mpesaIcon}>
            <Wallet size={20} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{app.subscription.method.provider}</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>{app.subscription.method.phone}</Text>
          </View>
          <Chip variant="success" small>
            Default
          </Chip>
        </Card>
        <Text style={styles.subheading}>Payment history</Text>
        <Card style={{ marginBottom: 16 }}>
          {history.map((h, i) => (
            <View
              key={h.date}
              style={[
                { paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
                i < history.length - 1 ? { borderBottomWidth: 1, borderBottomColor: HT.border } : null
              ]}
            >
              <View>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text }}>{h.date}</Text>
                <Chip variant={statusVariant[h.status]} small style={{ marginTop: 4 }}>
                  {h.status}
                </Chip>
              </View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{h.amount}</Text>
            </View>
          ))}
        </Card>
        <Btn variant="outline" style={{ marginBottom: 12 }}>
          <HelpCircle size={18} color={HT.text2} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: HT.text2 }}>Contact billing support</Text>
        </Btn>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <Btn variant="ghost" style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.secondary }}>Pause subscription</Text>
          </Btn>
          <Pressable style={{ flex: 1, alignItems: "center", paddingVertical: 12 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.danger }}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────
function SettingsScreen({ nav }: { nav: Nav }) {
  const insets = useSafeAreaInsets();
  const [notifs, setNotifs] = useState(true);
  const [wa, setWa] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const sections = [
    {
      title: "NOTIFICATIONS",
      items: [
        { label: "Push notifications", sub: "Story and message alerts", val: notifs, set: setNotifs },
        { label: "WhatsApp alerts", sub: "Instant updates via WhatsApp", val: wa, set: setWa }
      ]
    },
    {
      title: "PRIVACY",
      items: [{ label: "Analytics", sub: "Help improve Hatua (anonymous)", val: dataSharing, set: setDataSharing }]
    }
  ];
  const links: { icon: LucideIcon; label: string; value?: string; sub?: string; danger?: boolean }[] = [
    { icon: Globe, label: "Language", value: "English", sub: "Swahili coming soon" },
    { icon: Download, label: "Export my data", sub: "Download a copy of all your data" },
    { icon: HelpCircle, label: "Help & support", sub: "FAQs, contact, feedback" },
    { icon: FileText, label: "Privacy policy", sub: "How we protect your family's data" },
    { icon: LogOut, label: "Sign out", danger: true }
  ];
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas }}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Settings" onBack={nav.closeProfile} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: insets.bottom + 24 }}>
        {sections.map((sec) => (
          <View key={sec.title} style={{ marginBottom: 20 }}>
            <Text style={styles.kicker}>{sec.title}</Text>
            <Card>
              {sec.items.map((it, i) => (
                <View
                  key={it.label}
                  style={[
                    { paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", gap: 12, alignItems: "center" },
                    i < sec.items.length - 1 ? { borderBottomWidth: 1, borderBottomColor: HT.border } : null
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{it.label}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>{it.sub}</Text>
                  </View>
                  <Toggle on={it.val} onChange={it.set} />
                </View>
              ))}
            </Card>
          </View>
        ))}
        <Text style={styles.kicker}>GENERAL</Text>
        <Card style={{ marginBottom: 24 }}>
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <Pressable
                key={l.label}
                style={[
                  { paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", gap: 12, alignItems: "center" },
                  i < links.length - 1 ? { borderBottomWidth: 1, borderBottomColor: HT.border } : null
                ]}
              >
                <View style={[styles.linkIcon, { backgroundColor: l.danger ? HT.dangerBg : HT.p50 }]}>
                  <Icon size={18} color={l.danger ? HT.danger : HT.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: l.danger ? HT.danger : HT.text }}>
                    {l.label}
                  </Text>
                  {l.sub ? (
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>{l.sub}</Text>
                  ) : null}
                </View>
                {l.value ? <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text3 }}>{l.value}</Text> : null}
                {!l.danger ? <ChevronRight size={16} color={HT.p300} /> : null}
              </Pressable>
            );
          })}
        </Card>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, textAlign: "center" }}>
          Hatua v1.0.0 · Dar es Salaam, Tanzania
        </Text>
      </ScrollView>
    </View>
  );
}

export function ProfileFullScreen({ state, nav }: { state: AppState; nav: Nav }) {
  if (state.profileScreen === "billing") return <BillingScreen nav={nav} />;
  if (state.profileScreen === "settings") return <SettingsScreen nav={nav} />;
  return null;
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: HT.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: "#15294F",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 20
  },
  sheetProfile: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  sheetOnline: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: HT.successBg,
    borderWidth: 2,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  trialPill: {
    backgroundColor: HT.t100,
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 3,
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  sheetItem: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14
  },
  sheetItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  sheetItemIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  billingKicker: {
    fontFamily: FONT.semibold,
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 4
  },
  activePill: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 5
  },
  billingMetaLabel: {
    fontFamily: FONT.regular,
    fontSize: 12,
    color: "rgba(255,255,255,0.65)"
  },
  billingMetaValue: {
    fontFamily: FONT.bold,
    fontSize: 15,
    color: "#fff"
  },
  disclaimer: {
    backgroundColor: HT.s50,
    borderWidth: 1,
    borderColor: HT.s100,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    flexDirection: "row",
    gap: 10
  },
  subheading: {
    fontFamily: FONT.bold,
    fontSize: 16,
    color: HT.text,
    marginBottom: 10
  },
  mpesaIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#E31837",
    alignItems: "center",
    justifyContent: "center"
  },
  kicker: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.7,
    marginBottom: 10
  },
  linkIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center"
  }
});
