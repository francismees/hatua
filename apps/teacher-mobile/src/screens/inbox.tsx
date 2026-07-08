// Inbox tab — guardian threads and a thread view (teacher side of the parent app's thread).

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { CheckCheck, ChevronLeft, Paperclip, Send, ShieldCheck, X } from "lucide-react-native";
import { FONT, GRADIENT, HT, SHADOW_CARD, Avatar, demoMedia } from "@hatua/mobile-ui";
import { getTeacherMobile } from "@hatua/demo-data";
import type { TeacherAppState, TeacherNav } from "../navigation";
import { TabHeader, TabScaffold } from "../chrome";

const data = getTeacherMobile();

// ─── Inbox home ───────────────────────────────────────────────────────────────
function InboxHome({ nav }: { nav: TeacherNav }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas }}>
      <View style={[styles.overlayHeader, { paddingTop: insets.top + 8 }]}>
        <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.text }}>Inbox</Text>
        <Pressable onPress={nav.closeInbox} accessibilityLabel="Close inbox" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.safeBanner}>
          <ShieldCheck size={15} color={HT.secondary} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.s700 }}>
            Messages visible to your director for safeguarding
          </Text>
        </View>
        {data.inbox.map((thread, i) => (
          <Pressable
            key={thread.guardian}
            onPress={() => nav.goInbox("thread", i)}
            style={{
              backgroundColor: thread.unread ? HT.surface : "transparent",
              paddingHorizontal: 20,
              paddingVertical: 14,
              flexDirection: "row",
              gap: 12,
              alignItems: "flex-start",
              borderBottomWidth: 1,
              borderBottomColor: HT.border
            }}
          >
            <View>
              <Avatar initial={thread.guardianInitial} size={46} bg={HT.p100} fg={HT.primary} source={demoMedia(thread.avatarKey)} />
              {thread.unread ? <View style={styles.unreadDot} /> : null}
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 3 }}>
                <Text style={{ fontFamily: thread.unread ? FONT.bold : FONT.semibold, fontSize: 15, color: HT.text }}>
                  {thread.guardian}
                </Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginLeft: 8 }}>
                  {thread.time}
                </Text>
              </View>
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.secondary, marginBottom: 2 }}>
                {thread.child}
              </Text>
              <Text
                numberOfLines={2}
                style={{ fontFamily: FONT.regular, fontSize: 13.5, color: thread.unread ? HT.text2 : HT.text3, lineHeight: 19 }}
              >
                {thread.preview}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

// ─── Thread view (teacher side) ───────────────────────────────────────────────
function ThreadScreen({ nav, threadIndex }: { nav: TeacherNav; threadIndex: number }) {
  const insets = useSafeAreaInsets();
  const thread = data.inbox[threadIndex] ?? data.inbox[0];
  const [msg, setMsg] = useState("");
  const messages = [
    {
      from: "teacher" as const,
      text: 'Hello! Just a quick reminder that tomorrow is "Wear Yellow Day" for our sunshine theme week.',
      time: "10:42 AM",
      read: true
    },
    { from: "parent" as const, text: thread.preview, time: thread.time }
  ];
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas, paddingBottom: insets.bottom }}>
      <View style={[styles.threadHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Pressable onPress={() => nav.goInbox("home")} accessibilityLabel="Back" style={styles.roundBtn}>
            <ChevronLeft size={18} color={HT.primary} />
          </Pressable>
          <Avatar initial={thread.guardianInitial} size={40} bg={HT.primary} fg="#fff" source={demoMedia(thread.avatarKey)} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{thread.guardian}</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.secondary }}>
              Guardian of {thread.child}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.safeBanner}>
        <ShieldCheck size={15} color={HT.secondary} />
        <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.s700 }}>
          Messages visible to your director for safeguarding
        </Text>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 12 }}>
        {messages.map((m, i) => (
          <View key={i} style={{ alignItems: m.from === "teacher" ? "flex-end" : "flex-start" }}>
            {m.from === "teacher" ? (
              <LinearGradient
                colors={[...GRADIENT]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.bubble, { borderBottomRightRadius: 4 }]}
              >
                <Text style={{ fontFamily: FONT.regular, fontSize: 15, lineHeight: 23, color: "#fff" }}>{m.text}</Text>
              </LinearGradient>
            ) : (
              <View style={[styles.bubble, styles.parentBubble, SHADOW_CARD]}>
                <Text style={{ fontFamily: FONT.regular, fontSize: 15, lineHeight: 23, color: HT.text }}>{m.text}</Text>
              </View>
            )}
            <View style={{ flexDirection: "row", gap: 5, marginTop: 4, alignItems: "center" }}>
              <Text style={{ fontFamily: FONT.regular, fontSize: 11, color: HT.text3 }}>{m.time}</Text>
              {m.from === "teacher" && m.read ? <CheckCheck size={13} color={HT.secondary} /> : null}
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.composer}>
        <Pressable style={styles.roundBtn} accessibilityLabel="Attach">
          <Paperclip size={18} color={HT.primary} />
        </Pressable>
        <View style={styles.composerInput}>
          <TextInput
            value={msg}
            onChangeText={setMsg}
            placeholder={`Message ${thread.guardian.split(" ")[0]}…`}
            placeholderTextColor={HT.text3}
            style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text, padding: 0 }}
          />
        </View>
        <Pressable style={styles.sendBtn} accessibilityLabel="Send">
          <Send size={17} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

export function InboxScreen({ state, nav }: { state: TeacherAppState; nav: TeacherNav }) {
  if (state.inboxScreen === "thread") return <ThreadScreen nav={nav} threadIndex={state.activeThreadIndex} />;
  return <InboxHome nav={nav} />;
}

const styles = StyleSheet.create({
  overlayHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  safeBanner: {
    backgroundColor: HT.s50,
    borderBottomWidth: 1,
    borderBottomColor: HT.s100,
    paddingHorizontal: 16,
    paddingVertical: 9,
    flexDirection: "row",
    gap: 8,
    alignItems: "center"
  },
  unreadDot: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: HT.danger,
    borderWidth: 2,
    borderColor: "#fff"
  },
  threadHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  roundBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18
  },
  parentBubble: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: HT.border,
    borderBottomLeftRadius: 4
  },
  composer: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
    backgroundColor: HT.surface,
    borderTopWidth: 1,
    borderTopColor: HT.border,
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  },
  composerInput: {
    flex: 1,
    backgroundColor: HT.canvas,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: HT.border,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: HT.secondary,
    alignItems: "center",
    justifyContent: "center"
  }
});
