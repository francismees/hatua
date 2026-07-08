// Per-child detail sheet. The two action groups are deliberately separated: "Share to the
// feed" (things the guardian sees in their timeline) sits apart from "Communicate privately"
// (incident, health, pickup, call) so a teacher can never confuse a warm moment with a
// sensitive, guardian-only message. Any private items already filed for this child show their
// live status here.

import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertTriangle,
  Camera,
  Check,
  HeartPulse,
  ImagePlus,
  Lock,
  Phone,
  ShieldAlert,
  X,
  type LucideIcon
} from "lucide-react-native";
import { FONT, HT, Avatar, Card, Chip, demoMedia } from "@hatua/mobile-ui";
import { getTeacherMobile, type AttendanceStatus } from "@hatua/demo-data";
import type { TeacherNav, TeacherStore } from "../navigation";

const data = getTeacherMobile();

const STATUS_CHIP: Record<AttendanceStatus, { label: string; variant: "success" | "warning" | "danger" | "primary" | "secondary" }> = {
  present: { label: "Present", variant: "success" },
  late: { label: "Late", variant: "warning" },
  absent: { label: "Absent", variant: "danger" },
  picked_up: { label: "Picked up", variant: "secondary" },
  not_marked: { label: "Not marked", variant: "primary" }
};

function ActionRow({
  icon: Icon,
  label,
  hint,
  tone,
  onPress
}: {
  icon: LucideIcon;
  label: string;
  hint: string;
  tone: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.actionRow}>
      <View style={[styles.actionIcon, { backgroundColor: `${tone}1A` }]}>
        <Icon size={18} color={tone} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT.semibold, fontSize: 14.5, color: HT.text }}>{label}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 1 }}>{hint}</Text>
      </View>
    </Pressable>
  );
}

export function ChildDetailOverlay({
  childId,
  nav,
  store
}: {
  childId: string;
  nav: TeacherNav;
  store: TeacherStore;
}) {
  const insets = useSafeAreaInsets();
  const child = data.roster.find((c) => c.id === childId) ?? data.roster[0];
  const status = store.attendance[child.id] ?? "not_marked";
  const chip = STATUS_CHIP[status];

  const incidents = store.incidents.filter((i) => i.childId === child.id);
  const healthLogs = store.healthLogs.filter((h) => h.childId === child.id);
  const pickups = store.pickups.filter((p) => p.childId === child.id);
  const captured = store.queue.filter((q) => q.childIds.includes(child.id)).length + child.contentToday;

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
          <Avatar initial={child.initial} size={46} bg={HT.p100} fg={HT.primary} source={demoMedia(child.avatarKey)} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text }}>{child.name}</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.text3 }}>
              {child.guardians.join(", ")}
            </Text>
          </View>
        </View>
        <Pressable onPress={nav.closeChildDetail} accessibilityLabel="Close" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <Chip variant={chip.variant} small>
            {chip.label}
          </Chip>
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>
            {captured} moment{captured === 1 ? "" : "s"} today
          </Text>
        </View>

        {captured === 0 ? (
          <View style={styles.coverageHint}>
            <ImagePlus size={16} color={HT.warning} />
            <Text style={{ fontFamily: FONT.medium, fontSize: 13, color: HT.warning, flex: 1, lineHeight: 18 }}>
              No moments captured for {child.firstName} today. A quick photo keeps the guardian in the loop.
            </Text>
          </View>
        ) : null}

        {/* Group 1: things the guardian sees in the Feed. */}
        <Text style={styles.groupLabel}>Share to the feed</Text>
        <Card style={{ padding: 6, marginBottom: 20 }}>
          <ActionRow
            icon={Camera}
            label="Capture a moment"
            hint="Photo or work sample, shown in the guardian's timeline"
            tone={HT.secondary}
            onPress={() => {
              nav.closeChildDetail();
              nav.setTab("capture");
            }}
          />
          <View style={styles.divider} />
          <ActionRow
            icon={ImagePlus}
            label="Add a quick note"
            hint="A short written observation for the feed"
            tone={HT.secondary}
            onPress={() => {
              nav.closeChildDetail();
              nav.setTab("capture");
            }}
          />
        </Card>

        {/* Group 2: private, guardian-only. Visually walled off with a lock banner. */}
        <View style={styles.privateHeader}>
          <Lock size={13} color={HT.text3} />
          <Text style={styles.groupLabelInline}>Communicate privately</Text>
        </View>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginBottom: 10, lineHeight: 17 }}>
          Goes straight to {child.firstName}'s guardian and your director. Never appears in the Feed.
        </Text>
        <Card style={{ padding: 6 }}>
          <ActionRow
            icon={AlertTriangle}
            label="Report an incident"
            hint="Injury, accident, or behaviour concern"
            tone={HT.danger}
            onPress={() => nav.openComposer("incident", child.id)}
          />
          <View style={styles.divider} />
          <ActionRow
            icon={HeartPulse}
            label="Log a health concern"
            hint="Symptoms, temperature, and what you did"
            tone={HT.warning}
            onPress={() => nav.openComposer("health", child.id)}
          />
          <View style={styles.divider} />
          <ActionRow
            icon={ShieldAlert}
            label="Pickup arrangement"
            hint="Record who is collecting and when"
            tone={HT.secondary}
            onPress={() => nav.openComposer("pickup", child.id)}
          />
          <View style={styles.divider} />
          <ActionRow
            icon={Phone}
            label="Call a guardian"
            hint="Place a call from your own phone"
            tone={HT.primary}
            onPress={() => nav.openComposer("call", child.id)}
          />
        </Card>

        {/* Live status of anything already filed for this child. */}
        {incidents.length + healthLogs.length + pickups.length > 0 ? (
          <>
            <Text style={[styles.groupLabel, { marginTop: 24 }]}>Recent private activity</Text>
            <View style={{ gap: 10 }}>
              {incidents.map((i) => (
                <Card key={i.incidentId} style={{ padding: 14 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <AlertTriangle size={15} color={HT.danger} />
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text, flex: 1 }}>{i.category}</Text>
                    <Chip variant={i.ack ? "success" : "warning"} small>
                      {i.ack ? "Acknowledged" : "Awaiting ack"}
                    </Chip>
                  </View>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 19 }}>{i.detail}</Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 11.5, color: HT.text3, marginTop: 4 }}>{i.whenLabel}</Text>
                </Card>
              ))}
              {healthLogs.map((h) => (
                <Card key={h.id} style={{ padding: 14 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <HeartPulse size={15} color={HT.warning} />
                    <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text }}>Health concern logged</Text>
                  </View>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 19 }}>{h.symptoms}</Text>
                </Card>
              ))}
              {pickups.map((p) => (
                <Card key={p.id} style={{ padding: 14 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Check size={15} color={HT.success} />
                    <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, flex: 1 }}>
                      {p.person} ({p.relationship}) authorised for {p.window}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: HT.canvas },
  header: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  closeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: HT.p50, alignItems: "center", justifyContent: "center" },
  coverageHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: HT.warningBg,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20
  },
  groupLabel: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 10
  },
  groupLabelInline: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.6,
    textTransform: "uppercase"
  },
  privateHeader: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 10, paddingVertical: 12 },
  actionIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  divider: { height: 1, backgroundColor: HT.border, marginLeft: 60 }
});
