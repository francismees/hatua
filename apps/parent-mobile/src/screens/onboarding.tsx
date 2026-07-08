// Onboarding — all 8 screens, ported from the design prototype (onboarding.jsx)

import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  Check,
  CheckCircle,
  Heart,
  Info,
  Lock,
  MessageCircle,
  Shield,
  ShieldCheck,
  Sliders,
  Sprout,
  Wallet
} from "lucide-react-native";
import { getParentApp } from "@hatua/demo-data";
import { FONT, GRADIENT, HT, SHADOW_CARD } from "../theme";
import type { Nav } from "../navigation";
import { Btn, BtnText, GlassCard, Toggle } from "../ui";
import { HatuaButterfly } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { Image } from "react-native";

const app = getParentApp();

function GradientScreen({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[...GRADIENT]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      {children}
    </LinearGradient>
  );
}

function BackCircle({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel="Back" style={styles.backCircle}>
      <ArrowLeft size={20} color="#fff" />
    </Pressable>
  );
}

function StepDots({ current }: { current: number }) {
  return (
    <View style={{ flexDirection: "row", gap: 7 }}>
      {[0, 1].map((i) => (
        <View
          key={i}
          style={{
            width: i === current ? 22 : 8,
            height: 8,
            borderRadius: 99,
            backgroundColor: i === current ? "#fff" : "rgba(255,255,255,0.35)"
          }}
        />
      ))}
    </View>
  );
}

function SkipButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "rgba(255,255,255,0.75)" }}>Skip</Text>
    </Pressable>
  );
}

// ─── 1. Welcome ───────────────────────────────────────────────────────────────
function WelcomeScreen({ nav }: { nav: Nav }) {
  const features = [
    { icon: ShieldCheck, title: "Private & Secure", body: "Only approved family members have access" },
    { icon: Heart, title: "Daily Connection", body: "Share the joy of their daily discoveries" },
    { icon: Sprout, title: "Growth Tracking", body: "Watch every milestone, step by step" }
  ];
  return (
    <GradientScreen>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 28 }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 28, paddingVertical: 16 }}>
          <HatuaButterfly size={96} />
          <View style={{ alignItems: "center" }}>
            <Text style={styles.welcomeTitle}>Welcome to{"\n"}Hatua</Text>
            <Text style={styles.welcomeSub}>
              Your private window into your child's day. Safe, secure, and always connected.
            </Text>
          </View>
          <View style={{ gap: 10, width: "100%" }}>
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <GlassCard key={f.title} style={{ paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", alignItems: "center", gap: 14 }}>
                  <View style={styles.featureIcon}>
                    <Icon size={20} color="#fff" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: "#fff" }}>{f.title}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                      {f.body}
                    </Text>
                  </View>
                </GlassCard>
              );
            })}
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Lock size={12} color="rgba(255,255,255,0.5)" />
            <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
              Safeguarded communication overseen by school directors.
            </Text>
          </View>
        </View>
        <View style={{ paddingBottom: 28 }}>
          <Btn variant="white" onPress={nav.nextStep} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Continue to Login</Text>
            <ArrowRight size={18} color={HT.primary} />
          </Btn>
        </View>
      </ScrollView>
    </GradientScreen>
  );
}

// ─── 2. Login ─────────────────────────────────────────────────────────────────
function LoginScreen({ nav }: { nav: Nav }) {
  const [phone, setPhone] = useState("");
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ marginTop: 16 }}>
          <BackCircle onPress={nav.prevStep} />
        </View>
        <View style={{ flex: 1, justifyContent: "center", gap: 32 }}>
          <View>
            <Text style={styles.h1Dark}>Sign in to Hatua</Text>
            <Text style={styles.subDark}>Enter your mobile number to receive a one-time code.</Text>
          </View>
          <View style={{ gap: 12 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Mobile number</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <GlassCard style={{ paddingHorizontal: 16, borderRadius: 14, justifyContent: "center" }}>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>🇹🇿 +255</Text>
              </GlassCard>
              <GlassCard style={{ flex: 1, borderRadius: 14 }}>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="712 345 678"
                  placeholderTextColor="rgba(255,255,255,0.45)"
                  keyboardType="phone-pad"
                  style={styles.phoneInput}
                />
              </GlassCard>
            </View>
          </View>
          <GlassCard style={{ paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
            <ShieldCheck size={16} color="rgba(255,255,255,0.7)" style={{ marginTop: 1 }} />
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 19, flex: 1 }}>
              Your number is only used to verify your identity. We never share it.
            </Text>
          </GlassCard>
        </View>
        <View style={{ paddingBottom: 32 }}>
          <Btn variant="white" onPress={nav.nextStep} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Send code</Text>
            <ArrowRight size={18} color={HT.primary} />
          </Btn>
        </View>
      </View>
    </GradientScreen>
  );
}

// ─── 3. OTP ───────────────────────────────────────────────────────────────────
function OTPScreen({ nav }: { nav: Nav }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const setDigit = (i: number, v: string) => {
    const d = [...digits];
    d[i] = v.slice(-1);
    setDigits(d);
  };
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ marginTop: 16 }}>
          <BackCircle onPress={nav.prevStep} />
        </View>
        <View style={{ flex: 1, justifyContent: "center", gap: 32 }}>
          <View>
            <Text style={styles.h1Dark}>Enter the code</Text>
            <Text style={styles.subDark}>
              We sent a 6-digit code to <Text style={{ fontFamily: FONT.semibold, color: "#fff" }}>+255 712 345 678</Text>
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 10, justifyContent: "space-between" }}>
            {digits.map((d, i) => (
              <TextInput
                key={i}
                value={d}
                onChangeText={(v) => setDigit(i, v)}
                maxLength={1}
                keyboardType="number-pad"
                style={[
                  styles.otpBox,
                  {
                    backgroundColor: d ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)",
                    borderWidth: d ? 2 : 1.5,
                    borderColor: d ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)"
                  }
                ]}
              />
            ))}
          </View>
          <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
              Didn't receive it?{" "}
            </Text>
            <Pressable>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: "#fff" }}>Resend code</Text>
            </Pressable>
          </View>
        </View>
        <View style={{ paddingBottom: 32 }}>
          <Btn variant="white" onPress={nav.nextStep} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Verify</Text>
            <Check size={18} color={HT.primary} />
          </Btn>
        </View>
      </View>
    </GradientScreen>
  );
}

// ─── 4. Confirm child ─────────────────────────────────────────────────────────
function ConfirmChildScreen({ nav }: { nav: Nav }) {
  // Multi-select — a parent confirms every child linked to their family in one step.
  const [selected, setSelected] = useState<number[]>(app.siblings.map((_, i) => i));
  const toggle = (i: number) =>
    setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  const childColors = [
    { bg: HT.s50, accent: HT.secondary },
    { bg: HT.t100, accent: HT.t700 }
  ];
  const children = app.siblings.map((s, i) => ({
    name: s.name,
    cls: s.classLabel,
    initial: s.initial,
    avatarKey: s.avatarKey,
    ...childColors[i % childColors.length]
  }));
  const count = selected.length;
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
          <BackCircle onPress={nav.prevStep} />
          <StepDots current={0} />
          <SkipButton onPress={nav.skipToApp} />
        </View>
        <View style={{ flex: 1, justifyContent: "center", gap: 24 }}>
          <View>
            <Text style={styles.h1Dark}>Hello, Sarah</Text>
            <Text style={styles.subDark}>
              We found {app.siblings.length} children linked to your family at Jemadel Cuddles. Confirm the profiles
              you'd like to follow — you can switch between them anytime.
            </Text>
          </View>
          <View style={{ gap: 10 }}>
            {children.map((c, i) => {
              const on = selected.includes(i);
              return (
                <Pressable
                  key={c.name}
                  onPress={() => toggle(i)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={{
                    backgroundColor: on ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.10)",
                    borderWidth: on ? 2 : 1.5,
                    borderColor: on ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)",
                    borderRadius: 18,
                    padding: 16,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 14
                  }}
                >
                  <View style={[styles.childAvatar, { backgroundColor: c.bg, overflow: "hidden" }]}>
                    {demoMedia(c.avatarKey) ? (
                      <Image source={demoMedia(c.avatarKey)!} style={{ width: 56, height: 56 }} resizeMode="cover" />
                    ) : (
                      <Text style={{ fontFamily: FONT.bold, fontSize: 22, color: c.accent }}>{c.initial}</Text>
                    )}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: "#fff" }}>{c.name}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 3 }}>
                      {c.cls}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 13,
                      backgroundColor: on ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.15)",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {on ? <Check size={14} color={HT.primary} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
          <GlassCard style={{ paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, flexDirection: "row", gap: 10 }}>
            <Shield size={16} color="rgba(255,255,255,0.65)" style={{ marginTop: 1 }} />
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 19, flex: 1 }}>
              Your family data is private. Profiles are visible only to approved family members and school directors for
              safeguarding.
            </Text>
          </GlassCard>
        </View>
        <View style={{ paddingBottom: 32 }}>
          <Btn variant="white" onPress={count > 0 ? nav.nextStep : undefined} height={56} style={count === 0 ? { opacity: 0.5 } : undefined}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>
              {count === 0
                ? "Select a child to continue"
                : count === 1
                  ? "Confirm 1 child"
                  : `Confirm ${count} children`}
            </Text>
            {count > 0 ? <ArrowRight size={18} color={HT.primary} /> : null}
          </Btn>
        </View>
      </View>
    </GradientScreen>
  );
}

// ─── 5. Notifications ─────────────────────────────────────────────────────────
function NotificationsScreen({ nav }: { nav: Nav }) {
  const [wa, setWa] = useState(true);
  const [push, setPush] = useState(true);
  const options = [
    {
      icon: MessageCircle,
      title: "WhatsApp Alerts",
      body: "Instant messages for new stories and urgent school updates.",
      val: wa,
      set: setWa,
      accent: "#25D366"
    },
    {
      icon: Bell,
      title: "App Notifications",
      body: "Standard push notifications on your device.",
      val: push,
      set: setPush,
      accent: "rgba(255,255,255,0.7)"
    }
  ];
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
          <BackCircle onPress={nav.prevStep} />
          <StepDots current={1} />
          <SkipButton onPress={nav.skipToApp} />
        </View>
        <View style={{ flex: 1, justifyContent: "center", gap: 28 }}>
          <View style={{ alignItems: "center" }}>
            <View style={styles.bigCircle}>
              <Bell size={32} color="#fff" />
            </View>
            <Text style={[styles.h1Dark, { textAlign: "center" }]}>Stay Connected</Text>
            <Text style={[styles.subDark, { textAlign: "center", maxWidth: 290 }]}>
              Get notified when Leo's nursery shares a new story or important update.
            </Text>
          </View>
          <View style={{ gap: 10 }}>
            {options.map((n) => {
              const Icon = n.icon;
              return (
                <GlassCard key={n.title} style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 14 }}>
                  <View style={styles.notifIcon}>
                    <Icon size={22} color={n.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>{n.title}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: "rgba(255,255,255,0.65)", marginTop: 3, lineHeight: 17 }}>
                      {n.body}
                    </Text>
                  </View>
                  <Toggle on={n.val} onChange={n.set} />
                </GlassCard>
              );
            })}
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, justifyContent: "center" }}>
            <Sliders size={14} color="rgba(255,255,255,0.55)" />
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
              You control what you receive. Change anytime.
            </Text>
          </View>
        </View>
        <View style={{ paddingBottom: 32 }}>
          <Btn variant="white" onPress={nav.nextStep} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Complete setup</Text>
            <Check size={18} color={HT.primary} />
          </Btn>
        </View>
      </View>
    </GradientScreen>
  );
}

// ─── 6. Trial start ───────────────────────────────────────────────────────────
function TrialScreen({ nav }: { nav: Nav }) {
  const features = [
    "Leo's daily stories and photos",
    "Growth milestone tracking",
    "Direct teacher messaging",
    "Family sharing — up to 4 guardians",
    "Pickup authorisation controls"
  ];
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ flex: 1, justifyContent: "center", gap: 28 }}>
          <View style={{ alignItems: "center" }}>
            <View style={[styles.bigCircle, { width: 80, height: 80, borderRadius: 40 }]}>
              <Award size={36} color="#fff" />
            </View>
            <Text style={[styles.h1Dark, { textAlign: "center" }]}>Your free trial begins now</Text>
            <Text style={[styles.subDark, { textAlign: "center" }]}>
              Your free access continues for <Text style={{ fontFamily: FONT.semibold, color: "#fff" }}>30 days.</Text>{" "}
              Everything included, no restrictions.
            </Text>
          </View>
          <View style={{ gap: 10 }}>
            {features.map((f) => (
              <GlassCard key={f} style={{ paddingHorizontal: 16, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View style={styles.checkCircle}>
                  <Check size={14} color="#fff" />
                </View>
                <Text style={{ fontFamily: FONT.medium, fontSize: 14, color: "#fff", flex: 1 }}>{f}</Text>
              </GlassCard>
            ))}
          </View>
          <GlassCard style={{ paddingHorizontal: 16, paddingVertical: 14, borderRadius: 14 }}>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 19 }}>
              This is your Hatua subscription — separate from school fees, which are paid directly to Jemadel Cuddles.
            </Text>
          </GlassCard>
        </View>
        <View style={{ paddingBottom: 32, gap: 10 }}>
          <Btn variant="white" onPress={nav.nextStep} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Set up mobile money</Text>
            <ArrowRight size={18} color={HT.primary} />
          </Btn>
          <Pressable onPress={nav.skipToApp} style={{ padding: 8, alignItems: "center" }}>
            <Text style={{ fontFamily: FONT.medium, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Set up later</Text>
          </Pressable>
        </View>
      </View>
    </GradientScreen>
  );
}

// ─── 7. Mobile money ──────────────────────────────────────────────────────────
function MobileMoneyScreen({ nav }: { nav: Nav }) {
  const insets = useSafeAreaInsets();
  const [sel, setSel] = useState(0);
  const methods = [
    { name: "M-Pesa", carrier: "Vodacom Tanzania", color: "#E31837" },
    { name: "Tigo Pesa", carrier: "Tigo Tanzania", color: "#003087" },
    { name: "Airtel Money", carrier: "Airtel Tanzania", color: "#E40000" },
    { name: "Halotel", carrier: "Halotel Tanzania", color: "#FF6B00" }
  ];
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas, paddingBottom: insets.bottom }}>
      <LinearGradient
        colors={[...GRADIENT]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingTop: insets.top, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ marginTop: 12 }}>
          <BackCircle onPress={nav.prevStep} />
        </View>
        <Text style={{ fontFamily: FONT.bold, fontSize: 24, color: "#fff", marginTop: 16, letterSpacing: -0.3 }}>
          Mobile money setup
        </Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 8, lineHeight: 21 }}>
          Choose your preferred payment method for your Hatua subscription.
        </Text>
      </LinearGradient>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 10, marginBottom: 20 }}>
          {methods.map((m, i) => (
            <Pressable
              key={m.name}
              onPress={() => setSel(i)}
              style={[
                {
                  backgroundColor: HT.surface,
                  borderWidth: sel === i ? 2 : 1.5,
                  borderColor: sel === i ? HT.secondary : HT.border,
                  borderRadius: 16,
                  padding: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 14
                },
                SHADOW_CARD
              ]}
            >
              <View style={[styles.walletIcon, { backgroundColor: m.color }]}>
                <Wallet size={22} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{m.name}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3, marginTop: 2 }}>{m.carrier}</Text>
              </View>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: sel === i ? HT.secondary : HT.border,
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {sel === i ? <Check size={13} color="#fff" /> : null}
              </View>
            </Pressable>
          ))}
        </View>
        <View style={styles.infoBanner}>
          <Info size={16} color={HT.secondary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 19, flex: 1 }}>
            You'll only be charged after your 30-day trial ends. Cancel anytime before then.
          </Text>
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
        <Btn variant="gradient" onPress={nav.nextStep} height={56}>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: "#fff" }}>Continue</Text>
          <ArrowRight size={18} color="#fff" />
        </Btn>
      </View>
    </View>
  );
}

// ─── 8. Complete ──────────────────────────────────────────────────────────────
function CompleteScreen({ nav }: { nav: Nav }) {
  const nextItems = [
    "Teachers usually post after morning snack — around 10:30 AM",
    "You'll get a notification the moment Leo's day begins",
    "Your 30-day free trial is active"
  ];
  return (
    <GradientScreen>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 24 }}>
          <View style={[styles.bigCircle, { width: 96, height: 96, borderRadius: 48, marginBottom: 0 }]}>
            <CheckCircle size={48} color="#fff" />
          </View>
          <View style={{ alignItems: "center" }}>
            <Text style={[styles.h1Dark, { textAlign: "center" }]}>You're all set, Sarah!</Text>
            <Text style={[styles.subDark, { textAlign: "center", maxWidth: 280 }]}>
              Leo's first story will appear in your Feed as soon as Ms. Sarah posts from school.
            </Text>
          </View>
          <GlassCard style={{ padding: 20, width: "100%" }}>
            <Text
              style={{
                fontFamily: FONT.semibold,
                fontSize: 13,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: 0.5,
                textTransform: "uppercase",
                marginBottom: 12
              }}
            >
              What's next
            </Text>
            {nextItems.map((t, i) => (
              <View key={t} style={{ flexDirection: "row", gap: 10, alignItems: "flex-start", marginBottom: i < 2 ? 10 : 0 }}>
                <Check size={14} color="rgba(255,255,255,0.7)" style={{ marginTop: 3 }} />
                <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: "rgba(255,255,255,0.85)", lineHeight: 19, flex: 1 }}>
                  {t}
                </Text>
              </View>
            ))}
          </GlassCard>
        </View>
        <View style={{ paddingBottom: 32 }}>
          <Btn variant="white" onPress={nav.skipToApp} height={56}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 17, color: HT.primary }}>Take me to Leo's day</Text>
            <ArrowRight size={18} color={HT.primary} />
          </Btn>
        </View>
      </View>
    </GradientScreen>
  );
}

export function OnboardingScreen({ step, nav }: { step: number; nav: Nav }) {
  const screens = [
    WelcomeScreen,
    LoginScreen,
    OTPScreen,
    ConfirmChildScreen,
    NotificationsScreen,
    TrialScreen,
    MobileMoneyScreen,
    CompleteScreen
  ];
  const Screen = screens[Math.min(step, screens.length - 1)];
  return <Screen nav={nav} />;
}

const styles = StyleSheet.create({
  backCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  welcomeTitle: {
    fontFamily: FONT.bold,
    fontSize: 34,
    color: "#fff",
    lineHeight: 39,
    letterSpacing: -0.7,
    textAlign: "center"
  },
  welcomeSub: {
    fontFamily: FONT.regular,
    fontSize: 16,
    color: "rgba(255,255,255,0.75)",
    marginTop: 12,
    lineHeight: 25,
    maxWidth: 280,
    textAlign: "center"
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center"
  },
  h1Dark: {
    fontFamily: FONT.bold,
    fontSize: 29,
    color: "#fff",
    letterSpacing: -0.6
  },
  subDark: {
    fontFamily: FONT.regular,
    fontSize: 15,
    color: "rgba(255,255,255,0.72)",
    marginTop: 10,
    lineHeight: 23
  },
  phoneInput: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: FONT.medium,
    fontSize: 16,
    color: "#fff"
  },
  otpBox: {
    width: 48,
    height: 58,
    borderRadius: 14,
    textAlign: "center",
    fontSize: 24,
    fontFamily: FONT.bold,
    color: "#fff"
  },
  childAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center"
  },
  bigCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20
  },
  notifIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center"
  },
  walletIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  infoBanner: {
    backgroundColor: HT.s50,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start"
  }
});
