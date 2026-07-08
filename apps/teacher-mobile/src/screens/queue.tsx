// Queue tab (the hourly ritual). Drafts awaiting review with Approve All, per-item track
// change and delete, and a 30-second edit window after publishing. Approved items publish
// to the parent feed through the store (which drives the live bus).

import { ScrollView, StyleSheet, Text, View, Image as RNImage } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CheckCircle,
  Clock,
  CloudOff,
  Edit2,
  FileText,
  Image as ImageIcon,
  Mic,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Trash2,
  type LucideIcon
} from "lucide-react-native";
import { FONT, HT, Btn, Card, Chip, Watermarked, demoMedia, useNow, formatCountdown } from "@hatua/mobile-ui";
import { getTeacherMobile } from "@hatua/demo-data";
import type { QueueEntry } from "../store/types";
import type { TeacherNav, TeacherStore } from "../navigation";
import { TabHeader, TabScaffold } from "../chrome";

const data = getTeacherMobile();

const STATUS_META: Record<QueueEntry["status"], { icon: LucideIcon; color: string; bg: string; label: string }> = {
  local_draft: { icon: Edit2, color: HT.text3, bg: HT.p50, label: "Draft on device" },
  queued_for_sync: { icon: RefreshCw, color: HT.warning, bg: HT.warningBg, label: "Waiting to sync" },
  queued: { icon: Clock, color: HT.secondary, bg: HT.s50, label: "In hourly queue" },
  published: { icon: CheckCircle, color: HT.success, bg: HT.successBg, label: "Published to Feed" }
};

const KIND_ICON: Record<QueueEntry["kind"], LucideIcon> = {
  photo: ImageIcon,
  text: FileText,
  work_scan: ScanLine,
  voice: Mic
};

function Thumb({ item }: { item: QueueEntry }) {
  if (item.mediaDataUrl) {
    return (
      <Watermarked
        source={{ uri: item.mediaDataUrl }}
        style={{ width: 46, height: 46, borderRadius: 12 }}
        compact
        label={data.school.name}
      />
    );
  }
  const media = demoMedia(item.mediaKey);
  if (media) {
    return (
      <View style={[styles.icon, { overflow: "hidden" }]}>
        <RNImage source={media} style={{ width: 46, height: 46 }} resizeMode="cover" />
      </View>
    );
  }
  const Kind = KIND_ICON[item.kind];
  return (
    <View style={styles.icon}>
      <Kind size={20} color={HT.secondary} />
    </View>
  );
}

function QueueCard({ item, store, now }: { item: QueueEntry; store: TeacherStore; now: number }) {
  const status = STATUS_META[item.status];
  const StatusIcon = status.icon;
  const editable = item.status === "published" && item.editableUntil && item.editableUntil > now;
  const nextTrack: QueueEntry["track"] =
    item.track === "Hourly queue" ? "Publish to Feed" : item.track === "Publish to Feed" ? "Hourly queue" : "Direct message";

  return (
    <Card style={{ padding: 14 }}>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
        <Thumb item={item} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, lineHeight: 19 }}>{item.title}</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>
            {item.childNames.join(", ")} · {item.capturedAt}
          </Text>
        </View>
      </View>
      {item.note ? (
        <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 19, marginTop: 8 }}>
          {item.note}
        </Text>
      ) : null}
      <View style={{ flexDirection: "row", gap: 8, marginTop: 10, alignItems: "center", flexWrap: "wrap" }}>
        <Chip small>{item.category}</Chip>
        <Chip variant={item.track === "Direct message" ? "danger" : "primary"} small>
          {item.track}
        </Chip>
        <View style={[styles.statusPill, { backgroundColor: status.bg }]}>
          <StatusIcon size={12} color={status.color} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: status.color }}>{status.label}</Text>
        </View>
      </View>

      {item.status !== "published" ? (
        <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
          <Btn variant="outline" height={34} style={{ flex: 1 }} onPress={() => store.setTrack(item.id, nextTrack)}>
            <RefreshCw size={14} color={HT.text2} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.text2 }}>Change track</Text>
          </Btn>
          <Btn variant="outline" height={34} style={{ width: 46 }} onPress={() => store.deleteItem(item.id)}>
            <Trash2 size={15} color={HT.danger} />
          </Btn>
        </View>
      ) : editable ? (
        <View style={styles.editWindow}>
          <Clock size={13} color={HT.secondary} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.secondary, flex: 1 }}>
            Edit window: {formatCountdown(item.editableUntil! - now)}
          </Text>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: HT.danger }} onPress={() => store.deleteItem(item.id)}>
            Unpublish
          </Text>
        </View>
      ) : null}
    </Card>
  );
}

export function QueueTab({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const now = useNow(1000);
  const awaiting = store.queue.filter((q) => q.status !== "published");
  const published = store.queue.filter((q) => q.status === "published");
  const offline = store.queue.some((q) => q.status === "queued_for_sync");

  return (
    <TabScaffold active="queue" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title={`Capture queue · ${awaiting.length} awaiting`} />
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

        {awaiting.length > 0 ? (
          <Btn variant="gradient" onPress={store.approveAll} style={{ marginBottom: 14 }}>
            <CheckCircle size={18} color="#fff" />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>
              Approve all ({awaiting.length})
            </Text>
          </Btn>
        ) : null}

        {awaiting.length > 0 ? (
          <>
            <Text style={styles.sectionLabel}>This hour</Text>
            <View style={{ gap: 10, marginBottom: 20 }}>
              {awaiting.map((item) => (
                <QueueCard key={item.id} item={item} store={store} now={now} />
              ))}
            </View>
          </>
        ) : null}

        {published.length > 0 ? (
          <>
            <Text style={styles.sectionLabel}>Published</Text>
            <View style={{ gap: 10 }}>
              {published.map((item) => (
                <QueueCard key={item.id} item={item} store={store} now={now} />
              ))}
            </View>
          </>
        ) : null}

        <View style={{ marginTop: 16, flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "center" }}>
          <ShieldCheck size={14} color={HT.text3} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.text3 }}>
            Sensitive items go to Direct message, never the Feed
          </Text>
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 46,
    height: 46,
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
  sectionLabel: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 10
  },
  editWindow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    backgroundColor: HT.s50,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8
  }
});
