// Profile sheet, Billing, Settings — ported from screens-profile.jsx

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Check,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  MessageCircle,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  X,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, HT } from "../theme";
import type { AppState, Nav, ProfileScreen as ProfileScreenName } from "../navigation";
import { Avatar, Btn, Card, Chip, Toggle } from "../ui";
import { NavHeader } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { useParentApp } from "../child-context";
import { useParentStore } from "../store";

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
const PAUSE_OPTIONS = ["1 December 2026", "1 January 2027", "1 February 2027"];
const ADD_PROVIDERS = ["Tigo Pesa", "Airtel Money", "Halotel"];

function BillingScreen({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const store = useParentStore();
  const insets = useSafeAreaInsets();
  const history = app.subscription.history;
  const billing = store.state.billing;
  const statusVariant = { Paid: "success", Upcoming: "secondary", Trial: "tertiary" } as const;

  const [addOpen, setAddOpen] = useState(false);
  const [pauseOpen, setPauseOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const statusLabel =
    billing.status === "paused"
      ? "Paused"
      : billing.status === "cancelled"
        ? "Cancelled"
        : "Free trial";
  const statusExplainer =
    billing.status === "paused"
      ? `Your subscription is paused until ${billing.pauseUntil}. You will not be charged until then.`
      : billing.status === "cancelled"
        ? "Your subscription is cancelled. You keep access until the trial ends, then billing stops."
        : `Your free trial runs for 30 days. On day 30 (${app.subscription.trialEnds}) your first payment of ${app.subscription.monthly} is taken from your default method. You can pause or cancel any time before then.`;

  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas }}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Billing & Subscription" onBack={nav.closeProfile} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: insets.bottom + 24 }}>
        {/* Status card */}
        <LinearGradient colors={[...GRADIENT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 20, padding: 20, marginBottom: 12 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
            <View>
              <Text style={styles.billingKicker}>HATUA SUBSCRIPTION</Text>
              <Text style={{ fontFamily: FONT.bold, fontSize: 22, color: "#fff" }}>{statusLabel}</Text>
            </View>
            <View style={styles.activePill}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: "#fff" }}>
                {billing.status === "trial" ? `${app.subscription.trialDaysLeft} days left` : statusLabel}
              </Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.2)", marginBottom: 14 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View>
              <Text style={styles.billingMetaLabel}>Next payment</Text>
              <Text style={styles.billingMetaValue}>{app.subscription.trialEnds}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.billingMetaLabel}>Amount</Text>
              <Text style={styles.billingMetaValue}>{app.subscription.monthly}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Plain-language explanation */}
        <View style={styles.billingExplain}>
          <Info size={16} color={HT.secondary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 20, flex: 1 }}>{statusExplainer}</Text>
        </View>

        {/* No-tuition disclaimer */}
        <View style={styles.disclaimer}>
          <ShieldCheck size={16} color={HT.secondary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.s700, lineHeight: 19, flex: 1 }}>
            This is your Hatua subscription only. Hatua never handles school fees.
          </Text>
        </View>

        {/* Payment methods */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <Text style={styles.subheading}>Payment methods</Text>
          {!addOpen ? (
            <Pressable onPress={() => setAddOpen(true)} style={styles.addChip}>
              <Plus size={13} color={HT.secondary} />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.secondary }}>Add</Text>
            </Pressable>
          ) : null}
        </View>
        <Card style={{ marginBottom: addOpen ? 10 : 16 }}>
          {billing.methods.map((m, i) => (
            <Pressable
              key={m.id}
              onPress={() => store.setDefaultMethod(m.id)}
              style={[
                { paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", gap: 12, alignItems: "center" },
                i < billing.methods.length - 1 ? { borderBottomWidth: 1, borderBottomColor: HT.border } : null
              ]}
            >
              <View style={styles.mpesaIcon}>
                <Wallet size={18} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{m.provider}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>Ending in {m.last4}</Text>
              </View>
              {m.isDefault ? (
                <Chip variant="success" small>Default</Chip>
              ) : (
                <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.secondary }}>Set default</Text>
              )}
            </Pressable>
          ))}
        </Card>
        {addOpen ? (
          <Card style={{ padding: 14, marginBottom: 16 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13.5, color: HT.text, marginBottom: 10 }}>Add a mobile money account</Text>
            <View style={{ gap: 8 }}>
              {ADD_PROVIDERS.map((p) => (
                <Pressable
                  key={p}
                  onPress={() => {
                    store.addMethod(p, String(100 + (p.length * 7) % 900));
                    setAddOpen(false);
                  }}
                  style={styles.providerRow}
                >
                  <Wallet size={16} color={HT.secondary} />
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text, flex: 1 }}>{p}</Text>
                  <Plus size={16} color={HT.text3} />
                </Pressable>
              ))}
            </View>
            <Pressable onPress={() => setAddOpen(false)} style={{ alignSelf: "center", paddingVertical: 8, marginTop: 4 }}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.text3 }}>Cancel</Text>
            </Pressable>
          </Card>
        ) : null}

        {/* History */}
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
              <View style={{ alignItems: "flex-end", gap: 4 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{h.amount}</Text>
                {h.status === "Paid" ? (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Download size={12} color={HT.secondary} />
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 11.5, color: HT.secondary }}>Receipt</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </Card>

        <Btn variant="outline" style={{ marginBottom: 12 }} onPress={() => setSupportOpen(true)}>
          <MessageCircle size={18} color={HT.text2} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: HT.text2 }}>Contact billing support</Text>
        </Btn>

        {billing.status === "trial" ? (
          <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            <Btn variant="ghost" style={{ flex: 1 }} onPress={() => setPauseOpen(true)}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.secondary }}>Pause subscription</Text>
            </Btn>
            <Pressable onPress={() => setCancelOpen(true)} style={{ flex: 1, alignItems: "center", paddingVertical: 12 }}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.danger }}>Cancel</Text>
            </Pressable>
          </View>
        ) : (
          <Btn variant="outline" onPress={store.resumeSubscription}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2 }}>Resume subscription</Text>
          </Btn>
        )}
      </ScrollView>

      {pauseOpen ? (
        <BillingSheet title="Pause subscription" onClose={() => setPauseOpen(false)}>
          <Text style={styles.sheetBody}>
            Pausing keeps your data safe and stops any billing until the date you choose. You can resume any time.
          </Text>
          {PAUSE_OPTIONS.map((d) => (
            <Pressable
              key={d}
              onPress={() => {
                store.pauseSubscription(d);
                setPauseOpen(false);
              }}
              style={styles.sheetOption}
            >
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>Pause until {d}</Text>
              <ChevronRight size={18} color={HT.text3} />
            </Pressable>
          ))}
        </BillingSheet>
      ) : null}

      {cancelOpen ? (
        <BillingSheet title="Cancel subscription" onClose={() => setCancelOpen(false)}>
          <Text style={styles.sheetBody}>
            If you cancel, you keep full access until your trial ends on {app.subscription.trialEnds}. After that, daily
            updates, the gallery, and messaging will pause until you resubscribe. Your child's history is never deleted.
          </Text>
          <Btn variant="danger" style={{ marginTop: 8 }} onPress={() => { store.cancelSubscription(); setCancelOpen(false); }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Confirm cancellation</Text>
          </Btn>
          <Pressable onPress={() => setCancelOpen(false)} style={{ alignSelf: "center", paddingVertical: 12 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text3 }}>Keep my subscription</Text>
          </Pressable>
        </BillingSheet>
      ) : null}

      {supportOpen ? <BillingSupportThread onClose={() => setSupportOpen(false)} /> : null}
    </View>
  );
}

function BillingSheet({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.billingOverlay}>
      <Pressable style={{ flex: 1 }} onPress={onClose} />
      <View style={[styles.billingSheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text }}>{title}</Text>
          <Pressable onPress={onClose} accessibilityLabel="Close" style={styles.sheetClose}>
            <X size={18} color={HT.text2} />
          </Pressable>
        </View>
        {children}
      </View>
    </View>
  );
}

function BillingSupportThread({ onClose }: { onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <View style={styles.supportOverlay}>
      <View style={[styles.supportHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
          <View style={styles.hatuaBadge}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: "#fff" }}>H</Text>
          </View>
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>Hatua Billing</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.secondary }}>Usually replies within a day</Text>
          </View>
        </View>
        <Pressable onPress={onClose} accessibilityLabel="Close" style={styles.sheetClose}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>
      <View style={styles.supportNote}>
        <ShieldCheck size={14} color={HT.s700} />
        <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.s700, flex: 1 }}>
          This is a private line to Hatua. Your school and director do not see billing messages.
        </Text>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 12 }}>
        <View style={styles.hatuaBubble}>
          <Text style={{ fontFamily: FONT.regular, fontSize: 14.5, color: HT.text, lineHeight: 22 }}>
            Hello, this is the Hatua billing team. How can we help with your subscription today?
          </Text>
        </View>
        {sent ? (
          <View style={[styles.parentBubble]}>
            <Text style={{ fontFamily: FONT.regular, fontSize: 14.5, color: "#fff", lineHeight: 22 }}>{msg}</Text>
          </View>
        ) : null}
      </ScrollView>
      <View style={[styles.supportComposer, { paddingBottom: insets.bottom + 10 }]}>
        <View style={styles.supportInput}>
          <TextInput
            value={sent ? "" : msg}
            onChangeText={setMsg}
            placeholder="Message Hatua Billing"
            placeholderTextColor={HT.text3}
            style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text, padding: 0 }}
          />
        </View>
        <Pressable
          onPress={() => { if (msg.trim()) setSent(true); }}
          style={styles.supportSend}
          accessibilityLabel="Send"
        >
          <Send size={17} color="#fff" />
        </Pressable>
      </View>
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
  },
  billingExplain: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: HT.surface,
    borderWidth: 1,
    borderColor: HT.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12
  },
  addChip: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: HT.s50, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  providerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: HT.canvas,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  billingOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(11,23,48,0.4)", zIndex: 90, justifyContent: "flex-end" },
  billingSheet: { backgroundColor: HT.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 18 },
  sheetClose: { width: 32, height: 32, borderRadius: 16, backgroundColor: HT.canvas, alignItems: "center", justifyContent: "center" },
  sheetBody: { fontFamily: FONT.regular, fontSize: 14, color: HT.text2, lineHeight: 21, marginBottom: 14 },
  sheetOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: HT.canvas,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 8
  },
  supportOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: HT.canvas, zIndex: 90 },
  supportHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  hatuaBadge: { width: 40, height: 40, borderRadius: 12, backgroundColor: HT.primary, alignItems: "center", justifyContent: "center" },
  supportNote: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: HT.s50,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: HT.s100
  },
  hatuaBubble: { alignSelf: "flex-start", maxWidth: "82%", backgroundColor: HT.surface, borderWidth: 1, borderColor: HT.border, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12 },
  parentBubble: { alignSelf: "flex-end", maxWidth: "82%", backgroundColor: HT.secondary, borderRadius: 16, borderBottomRightRadius: 4, padding: 12 },
  supportComposer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 8,
    backgroundColor: HT.surface,
    borderTopWidth: 1,
    borderTopColor: HT.border
  },
  supportInput: { flex: 1, backgroundColor: HT.canvas, borderRadius: 22, borderWidth: 1.5, borderColor: HT.border, paddingHorizontal: 14, paddingVertical: 10 },
  supportSend: { width: 40, height: 40, borderRadius: 20, backgroundColor: HT.secondary, alignItems: "center", justifyContent: "center" }
});
