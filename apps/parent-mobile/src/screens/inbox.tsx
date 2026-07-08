// Inbox tab — Home, Message Thread, Notification Detail, Incident Report, Empty (screens-inbox.jsx)

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  AlertTriangle,
  Car,
  Check,
  CheckCheck,
  CheckCircle,
  ChevronLeft,
  Info,
  Megaphone,
  Paperclip,
  Send,
  ShieldCheck,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, GRADIENT_SOFT, HT, SHADOW_CARD } from "../theme";
import type { AppState, Nav } from "../navigation";
import { Avatar, Btn, Card, Chip } from "../ui";
import { NavHeader, TabHeader, TabScaffold } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { useParentApp } from "../child-context";

interface InboxItem {
  type: "message" | "pickup" | "announcement" | "billing" | "system";
  avatar?: string;
  avatarKey?: string;
  icon?: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  name: string;
  time: string;
  preview: string;
  unread?: boolean;
  dot?: string;
}

// Presentation-only mapping from item type to icon/colors (demo-data carries content only).
const inboxTypePresentation: Record<
  InboxItem["type"],
  { icon?: LucideIcon; iconBg?: string; iconColor?: string; dot: string }
> = {
  message: { dot: HT.secondary },
  pickup: { icon: Car, iconBg: HT.warningBg, iconColor: HT.warning, dot: HT.warning },
  announcement: { icon: Megaphone, iconBg: HT.p50, iconColor: HT.primary, dot: HT.secondary },
  billing: { icon: Info, iconBg: HT.s50, iconColor: HT.secondary, dot: HT.secondary },
  system: { icon: CheckCircle, iconBg: HT.successBg, iconColor: HT.success, dot: HT.secondary }
};

// ─── Inbox home ───────────────────────────────────────────────────────────────
function InboxHome({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const items: InboxItem[] = app.inbox.items.map((item) => ({
    ...item,
    ...inboxTypePresentation[item.type]
  }));
  const open = (item: InboxItem) => {
    if (item.type === "message") nav.goInbox("thread");
    else if (item.type === "pickup") nav.goSchool("pickup-request");
    else if (item.type === "announcement") nav.goInbox("notification");
    else if (item.type === "billing") nav.goProfile("billing");
  };
  return (
    <TabScaffold active="inbox" nav={nav} unreadInbox={0}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title="Inbox" badge={false} />
      </View>
      <ScrollView style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4 }}>
          <Text style={styles.kicker}>NEW</Text>
        </View>
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Pressable
              key={i}
              onPress={() => open(item)}
              style={{
                backgroundColor: item.unread ? HT.surface : "transparent",
                paddingHorizontal: 20,
                paddingVertical: 14,
                flexDirection: "row",
                gap: 12,
                alignItems: "flex-start",
                borderBottomWidth: 1,
                borderBottomColor: HT.border
              }}
            >
              <View style={{ flexShrink: 0 }}>
                {item.avatar ? (
                  <Avatar initial={item.avatar} size={46} bg={HT.p100} fg={HT.primary} source={demoMedia(item.avatarKey)} />
                ) : Icon ? (
                  <View
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      backgroundColor: item.iconBg,
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Icon size={20} color={item.iconColor} />
                  </View>
                ) : null}
                {item.unread ? (
                  <View
                    style={{
                      position: "absolute",
                      top: item.avatar ? 0 : -2,
                      right: item.avatar ? 0 : -2,
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: item.dot,
                      borderWidth: 2,
                      borderColor: "#fff"
                    }}
                  />
                ) : null}
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 3 }}>
                  <Text style={{ fontFamily: item.unread ? FONT.bold : FONT.semibold, fontSize: 15, color: HT.text }}>
                    {item.name}
                  </Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginLeft: 8 }}>
                    {item.time}
                  </Text>
                </View>
                <Text
                  numberOfLines={2}
                  style={{
                    fontFamily: FONT.regular,
                    fontSize: 13.5,
                    color: item.unread ? HT.text2 : HT.text3,
                    lineHeight: 19
                  }}
                >
                  {item.preview}
                </Text>
              </View>
            </Pressable>
          );
        })}
        <View style={{ paddingVertical: 12, paddingBottom: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "center" }}>
            <ShieldCheck size={14} color={HT.text3} />
            <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>
              Visible to school director for safeguarding
            </Text>
          </View>
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Message thread ───────────────────────────────────────────────────────────
function MessageThread({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const [msg, setMsg] = useState("");
  const messages = app.inbox.thread.messages;
  const quickReplies = app.inbox.thread.quickReplies;
  return (
    <View style={{ flex: 1, backgroundColor: HT.canvas, paddingBottom: insets.bottom }}>
      {/* Header */}
      <View style={[styles.threadHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Pressable onPress={() => nav.goInbox("home")} accessibilityLabel="Back" style={styles.threadBack}>
            <ChevronLeft size={18} color={HT.primary} />
          </Pressable>
          <View>
            <Avatar initial="S" size={40} bg={HT.primary} fg="#fff" source={demoMedia(app.inbox.thread.teacherAvatarKey)} />
            <View style={styles.onlineDot} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{app.inbox.thread.teacher}</Text>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.success }}>
              {app.inbox.thread.teacherRole}
            </Text>
          </View>
          <View style={styles.threadBack}>
            <Info size={18} color={HT.primary} />
          </View>
        </View>
      </View>
      {/* Safeguarding banner */}
      <View style={styles.safeBanner}>
        <ShieldCheck size={15} color={HT.secondary} />
        <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.s700 }}>
          Messages visible to school director for safeguarding
        </Text>
      </View>
      {/* Messages */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, gap: 12 }}>
        <View style={{ alignItems: "center", marginBottom: 4 }}>
          <Text style={styles.dateStamp}>Today, 10:42 AM</Text>
        </View>
        {messages.map((m, i) => (
          <View key={i} style={{ alignItems: m.from === "parent" ? "flex-end" : "flex-start" }}>
            {m.from === "parent" ? (
              <LinearGradient
                colors={[...GRADIENT]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.bubble, { borderBottomRightRadius: 4 }]}
              >
                <Text style={{ fontFamily: FONT.regular, fontSize: 15, lineHeight: 23, color: "#fff" }}>{m.text}</Text>
              </LinearGradient>
            ) : (
              <View style={[styles.bubble, styles.teacherBubble, SHADOW_CARD]}>
                <Text style={{ fontFamily: FONT.regular, fontSize: 15, lineHeight: 23, color: HT.text }}>{m.text}</Text>
              </View>
            )}
            <View style={{ flexDirection: "row", gap: 5, marginTop: 4, alignItems: "center" }}>
              <Text style={{ fontFamily: FONT.regular, fontSize: 11, color: HT.text3 }}>{m.time}</Text>
              {m.from === "parent" && m.read ? <CheckCheck size={13} color={HT.secondary} /> : null}
            </View>
          </View>
        ))}
      </ScrollView>
      {/* Quick replies */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8, gap: 8 }}
      >
        {quickReplies.map((r) => (
          <Pressable key={r} onPress={() => setMsg(r)} style={styles.quickReply}>
            <Text style={{ fontFamily: FONT.medium, fontSize: 13, color: HT.primary }}>{r}</Text>
          </Pressable>
        ))}
      </ScrollView>
      {/* Composer */}
      <View style={styles.composer}>
        <Pressable style={styles.threadBack} accessibilityLabel="Attach">
          <Paperclip size={18} color={HT.primary} />
        </Pressable>
        <View style={styles.composerInput}>
          <TextInput
            value={msg}
            onChangeText={setMsg}
            placeholder="Message Ms. Sarah…"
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

// ─── Notification (announcement) detail — shared with School tab ─────────────
export function NotificationDetail({ nav, backTo }: { nav: Nav; backTo: () => void }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  return (
    <TabScaffold active="inbox" nav={nav} unreadInbox={0}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Announcement" onBack={backTo} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <Card style={{ paddingHorizontal: 18, paddingTop: 18, paddingBottom: 20, marginBottom: 14 }}>
          <View style={{ flexDirection: "row", gap: 10, alignItems: "center", marginBottom: 14 }}>
            <View style={styles.announceIcon}>
              <Megaphone size={20} color={HT.primary} />
            </View>
            <View>
              <Chip variant="primary" small>
                School Announcement
              </Chip>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 3 }}>
                {app.inbox.announcementDetail.postedAt}
              </Text>
            </View>
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 20, color: HT.text, marginBottom: 12, lineHeight: 24 }}>
            {app.inbox.announcementDetail.title}
          </Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, lineHeight: 25, marginBottom: 14 }}>
            {app.inbox.announcementDetail.body}
          </Text>
          <View style={{ height: 1, backgroundColor: HT.border, marginBottom: 14 }} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Avatar initial="L" size={28} bg={HT.primary} fg="#fff" />
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, flex: 1 }}>
              {app.inbox.announcementDetail.footer}
            </Text>
          </View>
        </Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <ShieldCheck size={14} color={HT.text3} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>
            Visible to school director for safeguarding
          </Text>
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Incident report ──────────────────────────────────────────────────────────
function IncidentReport({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const [ack, setAck] = useState(false);
  return (
    <TabScaffold active="inbox" nav={nav} unreadInbox={0}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Incident Report" onBack={() => nav.goInbox("home")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <View style={styles.incidentAlert}>
          <AlertTriangle size={22} color={HT.danger} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.danger }}>
              Minor incident — acknowledgement required
            </Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, marginTop: 4 }}>
              {app.inbox.incident.reportedAt}
            </Text>
          </View>
        </View>
        <Card style={{ padding: 18, marginBottom: 14 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text, marginBottom: 8 }}>
            {app.inbox.incident.title}
          </Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, lineHeight: 25, marginBottom: 14 }}>
            {app.inbox.incident.body}
          </Text>
          <View style={{ height: 1, backgroundColor: HT.border, marginBottom: 14 }} />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <View>
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3, marginBottom: 2 }}>Reported by</Text>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text }}>{app.inbox.incident.reportedBy}</Text>
            </View>
            <View style={{ width: 1, backgroundColor: HT.border }} />
            <View>
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3, marginBottom: 2 }}>Severity</Text>
              <Chip variant="warning" small>
                {app.inbox.incident.severity}
              </Chip>
            </View>
          </View>
        </Card>
        {!ack ? (
          <View>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 21, marginBottom: 14 }}>
              Please acknowledge this report to confirm you have been informed. This is recorded for safeguarding
              purposes.
            </Text>
            <Btn variant="primary" onPress={() => setAck(true)}>
              <Check size={18} color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: "#fff" }}>I acknowledge this report</Text>
            </Btn>
          </View>
        ) : (
          <View style={styles.ackConfirm}>
            <CheckCircle size={20} color={HT.success} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.success }}>
              Acknowledged — recorded for safeguarding
            </Text>
          </View>
        )}
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Inbox empty ──────────────────────────────────────────────────────────────
function InboxEmpty({ nav }: { nav: Nav }) {
  const insets = useSafeAreaInsets();
  return (
    <TabScaffold active="inbox" nav={nav} unreadInbox={0}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title="Inbox" />
      </View>
      <LinearGradient
        colors={[...GRADIENT_SOFT]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 32 }}
      >
        <View style={styles.emptyIcon}>
          <CheckCircle size={36} color={HT.primary} />
        </View>
        <Text style={{ fontFamily: FONT.bold, fontSize: 22, color: HT.text, marginBottom: 12 }}>All caught up</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, lineHeight: 24, maxWidth: 280, textAlign: "center" }}>
          No new messages or updates. When Ms. Sarah or the school sends something, it'll appear here.
        </Text>
      </LinearGradient>
    </TabScaffold>
  );
}

export function InboxScreen({ state, nav }: { state: AppState; nav: Nav }) {
  if (state.inboxScreen === "thread") return <MessageThread nav={nav} />;
  if (state.inboxScreen === "notification") return <NotificationDetail nav={nav} backTo={() => nav.goInbox("home")} />;
  if (state.inboxScreen === "incident") return <IncidentReport nav={nav} />;
  if (state.inboxScreen === "empty") return <InboxEmpty nav={nav} />;
  return <InboxHome nav={nav} />;
}

const styles = StyleSheet.create({
  kicker: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    marginBottom: 10
  },
  threadHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  threadBack: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: HT.success,
    borderWidth: 2,
    borderColor: "#fff"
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
  dateStamp: {
    fontFamily: FONT.medium,
    fontSize: 12,
    color: HT.text3,
    backgroundColor: HT.border,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 99,
    overflow: "hidden"
  },
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18
  },
  teacherBubble: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: HT.border,
    borderBottomLeftRadius: 4
  },
  quickReply: {
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7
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
  },
  announceIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  incidentAlert: {
    backgroundColor: HT.dangerBg,
    borderWidth: 1.5,
    borderColor: HT.danger,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start"
  },
  ackConfirm: {
    backgroundColor: HT.successBg,
    borderWidth: 1,
    borderColor: HT.success,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: HT.t100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20
  }
});
