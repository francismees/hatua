// Today tab — class pulse: metrics, current activity capture prompt, day plan, queue.

import { Image as RNImage, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Camera,
  CheckCircle,
  ChevronRight,
  Clock,
  CloudOff,
  Edit2,
  FileText,
  Image as ImageIcon,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, HT, Card, Chip, SafeguardNote, demoMedia } from "@hatua/mobile-ui";
import { getTeacherMobile, type TeacherQueueItem } from "@hatua/demo-data";
import type { TeacherAppState, TeacherNav, TeacherStore } from "../navigation";
import { BellButton, HatuaMark, NavHeader, TabScaffold } from "../chrome";

const data = getTeacherMobile();

// ─── Today home ───────────────────────────────────────────────────────────────
function TodayHome({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const marked = Object.values(store.attendance).filter((s) => s !== "not_marked").length;
  const queuedCount = store.queue.filter((q) => q.status === "queued" || q.status === "queued_for_sync").length;
  const publishedCount = store.queue.filter((q) => q.status === "published").length;
  const offlineCount = store.queue.filter((q) => q.status === "queued_for_sync").length;
  const current = data.activities.find((a) => a.status === "current") ?? data.activities[0];

  const metrics: { label: string; value: string; sub: string; onPress?: () => void }[] = [
    { label: "Attendance", value: `${marked}/${data.roster.length}`, sub: "children marked", onPress: () => nav.setTab("class") },
    { label: "Queue", value: String(queuedCount), sub: "awaiting review", onPress: () => nav.goToday("queue") },
    { label: "Published", value: String(publishedCount), sub: "in parent Feeds today", onPress: () => nav.goToday("queue") },
    { label: "Offline", value: String(offlineCount), sub: "waiting to sync", onPress: () => nav.goToday("queue") }
  ];

  return (
    <TabScaffold active="today" nav={nav}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <HatuaMark size={32} radius={8} />
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text, letterSpacing: -0.2 }}>
              {data.school.className} · Today
            </Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3 }}>
              {data.school.name} · {data.today.dateLabel}
            </Text>
          </View>
        </View>
        <BellButton badge />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
        {/* Metrics grid */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          {metrics.map((m) => (
            <Card key={m.label} onPress={m.onPress} style={{ padding: 14, width: "48%", flexGrow: 1 }}>
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>{m.label}</Text>
              <Text style={{ fontFamily: FONT.bold, fontSize: 26, color: HT.text, marginTop: 2 }}>{m.value}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 2 }}>{m.sub}</Text>
            </Card>
          ))}
        </View>
        {/* Current activity — capture prompt */}
        <Text style={styles.sectionTitle}>Happening now</Text>
        <View style={[{ borderRadius: 22, overflow: "hidden", marginBottom: 20 }]}>
          <LinearGradient colors={[...GRADIENT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <View style={styles.activityIcon}>
                <Sparkles size={20} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: "#fff" }}>{current.title}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.75)" }}>
                  {current.time} · {current.focus}
                </Text>
              </View>
            </View>
            <Text style={{ fontFamily: FONT.regular, fontSize: 14.5, color: "rgba(255,255,255,0.9)", lineHeight: 22, marginBottom: 16 }}>
              {current.capturePrompt}
            </Text>
            <Pressable onPress={() => nav.setTab("capture")} style={styles.captureCta}>
              <Camera size={20} color={HT.primary} />
              <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.primary }}>Capture this moment</Text>
            </Pressable>
          </LinearGradient>
        </View>
        {/* Day plan */}
        <Text style={styles.sectionTitle}>Today's plan</Text>
        <Card style={{ marginBottom: 20 }}>
          {data.activities.map((a, i) => (
            <View key={a.id} style={[styles.planRow, i < data.activities.length - 1 ? styles.rowBorder : null]}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 13, color: HT.text2, minWidth: 44 }}>{a.time}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{a.title}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 1 }}>{a.focus}</Text>
              </View>
              <Chip variant={a.status === "current" ? "secondary" : a.status === "done" ? "success" : "primary"} small>
                {a.status === "current" ? "Now" : a.status === "done" ? "Done" : "Upcoming"}
              </Chip>
            </View>
          ))}
        </Card>
        <SafeguardNote center />
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Queue (sub-screen of Today) ─────────────────────────────────────────────
const QUEUE_STATUS: Record<
  TeacherQueueItem["status"],
  { icon: LucideIcon; color: string; bg: string; label: string }
> = {
  local_draft: { icon: Edit2, color: HT.text3, bg: HT.p50, label: "Draft on device" },
  queued_for_sync: { icon: RefreshCw, color: HT.warning, bg: HT.warningBg, label: "Waiting to sync" },
  queued: { icon: Clock, color: HT.secondary, bg: HT.s50, label: "In hourly queue" },
  published: { icon: CheckCircle, color: HT.success, bg: HT.successBg, label: "Published to Feed" }
};

const KIND_ICON: Record<TeacherQueueItem["kind"], LucideIcon> = {
  photo: ImageIcon,
  text: FileText,
  work_scan: FileText,
  voice: FileText
};

function QueueScreen({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const offline = store.queue.some((q) => q.status === "queued_for_sync");
  return (
    <TabScaffold active="today" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Capture queue" onBack={() => nav.goToday("home")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
        {offline ? (
          <View style={styles.offlineBanner}>
            <CloudOff size={18} color={HT.primary} style={{ marginTop: 1 }} />
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 18, flex: 1 }}>
              Items captured offline are safe on this device and will sync automatically when you reconnect.
            </Text>
          </View>
        ) : null}
        <View style={{ gap: 10 }}>
          {store.queue.map((item) => {
            const status = QUEUE_STATUS[item.status];
            const StatusIcon = status.icon;
            const Kind = KIND_ICON[item.kind];
            return (
              <Card key={item.id} style={{ padding: 16 }}>
                <View style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
                  {demoMedia(item.mediaKey) ? (
                    <View style={[styles.kindIcon, { overflow: "hidden" }]}>
                      <RNImage source={demoMedia(item.mediaKey)!} style={{ width: 42, height: 42 }} resizeMode="cover" />
                    </View>
                  ) : (
                    <View style={styles.kindIcon}>
                      <Kind size={20} color={HT.secondary} />
                    </View>
                  )}
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, lineHeight: 19 }}>
                      {item.title}
                    </Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>
                      {item.childNames.join(", ")} · {item.capturedAt}
                    </Text>
                  </View>
                </View>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 19, marginTop: 10 }}>
                  {item.note}
                </Text>
                <View style={{ flexDirection: "row", gap: 8, marginTop: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Chip small>{item.category}</Chip>
                  <Chip variant="primary" small>
                    {item.track}
                  </Chip>
                  <View style={[styles.statusPill, { backgroundColor: status.bg }]}>
                    <StatusIcon size={12} color={status.color} />
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: status.color }}>{status.label}</Text>
                  </View>
                </View>
              </Card>
            );
          })}
        </View>
        <View style={{ marginTop: 16, flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "center" }}>
          <ShieldCheck size={14} color={HT.text3} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>
            Sensitive items go to Direct message — never the Feed
          </Text>
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

export function TodayScreen({ state, nav, store }: { state: TeacherAppState; nav: TeacherNav; store: TeacherStore }) {
  if (state.todayScreen === "queue") return <QueueScreen nav={nav} store={store} />;
  return <TodayHome nav={nav} store={store} />;
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: HT.surface,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  sectionTitle: {
    fontFamily: FONT.bold,
    fontSize: 19,
    color: HT.text,
    marginBottom: 12,
    letterSpacing: -0.2
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center"
  },
  captureCta: {
    height: 50,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  planRow: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  offlineBanner: {
    backgroundColor: HT.p50,
    borderWidth: 1,
    borderColor: HT.p100,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    marginBottom: 14
  },
  kindIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: HT.s50,
    alignItems: "center",
    justifyContent: "center"
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3
  }
});
