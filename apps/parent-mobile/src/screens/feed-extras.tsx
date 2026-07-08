// Feed additions (B4): Today's Schedule strip (driven by the teacher's published plan via the
// live bus, with a seeded fallback), any stories the teacher published today (live from the
// bus), a compact homework card, and a class-gallery entry point. Kept separate from feed.tsx
// so the loaded-home edit stays small.

import { Image as RNImage, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { ArrowRight, Camera, Check, Clock, FileText, Images, ScanLine } from "lucide-react-native";
import { FONT, HT, Card, Chip, demoMedia } from "@hatua/mobile-ui";
import {
  deriveLessonPlan,
  deriveLiveStories,
  getDaySchedule,
  getHomework,
  type ParentChildId
} from "@hatua/demo-data";
import { useActiveChild } from "../child-context";
import { useParentStore, useBusEvents } from "../store";
import type { Nav } from "../navigation";

// ─── Today's Schedule strip ──────────────────────────────────────────────────────
export function ScheduleStrip({ nav }: { nav: Nav }) {
  const childId = useActiveChild();
  const events = useBusEvents();
  const seed = getDaySchedule(childId);
  const busPlan = deriveLessonPlan(events);
  // If the teacher published a plan with the same shape, take its titles (they may have renamed
  // activities), keeping the seeded now/next states.
  const blocks =
    busPlan && busPlan.length === seed.length
      ? seed.map((b, i) => ({ ...b, title: busPlan[i].title, focus: busPlan[i].focus }))
      : seed;
  const now = blocks.find((b) => b.state === "now") ?? blocks[0];
  const next = blocks.find((b) => b.state === "next");

  return (
    <Pressable onPress={() => nav.goSchool("schedule")} style={styles.strip}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <Clock size={15} color={HT.secondary} />
        <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.text }}>Today's schedule</Text>
        {busPlan ? <Chip variant="success" small>Live from class</Chip> : null}
      </View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={[styles.slot, { backgroundColor: HT.s50 }]}>
          <Text style={styles.slotLabel}>NOW</Text>
          <Text style={styles.slotTitle}>{now.title}</Text>
          <Text style={styles.slotTime}>{now.time} · {now.focus}</Text>
        </View>
        {next ? (
          <View style={[styles.slot, { backgroundColor: HT.canvas }]}>
            <Text style={[styles.slotLabel, { color: HT.text3 }]}>NEXT</Text>
            <Text style={styles.slotTitle}>{next.title}</Text>
            <Text style={styles.slotTime}>{next.time} · {next.focus}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

// ─── Live teacher stories (published today via the bus) ─────────────────────────
const KIND_ICON = { photo: Camera, text: FileText, work_scan: ScanLine, voice: Camera } as const;

export function LiveStories() {
  const events = useBusEvents();
  const stories = deriveLiveStories(events).filter((s) => s.category !== "Daily summary");
  if (stories.length === 0) return null;
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 4 }}>
      <Text style={styles.sectionTitle}>New today</Text>
      <View style={{ gap: 12 }}>
        {stories.map((s) => {
          const Icon = KIND_ICON[s.kind] ?? Camera;
          const isScan = s.kind === "work_scan";
          return (
            <Card key={s.storyId} style={[isScan ? styles.scanFrame : null]}>
              {s.mediaDataUrl ? (
                <RNImage source={{ uri: s.mediaDataUrl }} style={{ width: "100%", height: 190 }} resizeMode="cover" />
              ) : null}
              <View style={{ padding: 14 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <View style={styles.freshIcon}>
                    <Icon size={15} color={HT.secondary} />
                  </View>
                  {s.category ? <Chip small>{s.category}</Chip> : null}
                  <Chip variant="success" small>Just now</Chip>
                </View>
                <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{s.title}</Text>
                {s.note ? (
                  <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text2, marginTop: 6, lineHeight: 21 }}>
                    {s.note}
                  </Text>
                ) : null}
              </View>
            </Card>
          );
        })}
      </View>
    </View>
  );
}

// ─── Homework card (compact) ─────────────────────────────────────────────────────
export function HomeworkCard({ nav }: { nav: Nav }) {
  const childId: ParentChildId = useActiveChild();
  const store = useParentStore();
  const hw = getHomework(childId)[0];
  if (!hw) return null;
  const key = store.homeworkKey(childId, hw.id);
  const done = !!store.state.homeworkDone[key];
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 4 }}>
      <Card style={{ padding: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <View style={styles.hwIcon}>
            <Check size={15} color={HT.primary} />
          </View>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.text3, flex: 1 }}>Homework</Text>
          <Chip variant={done ? "success" : "warning"} small>
            {done ? "Done" : hw.dueLabel}
          </Chip>
        </View>
        <Text style={{ fontFamily: FONT.bold, fontSize: 15.5, color: HT.text }}>{hw.title}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, marginTop: 4, lineHeight: 20 }}>
          {hw.instructions}
        </Text>
        <Pressable onPress={() => nav.setTab("growth")} style={styles.hwLink}>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary }}>Open in Growth</Text>
          <ArrowRight size={14} color={HT.secondary} />
        </Pressable>
      </Card>
    </View>
  );
}

// ─── Class gallery entry ───────────────────────────────────────────────────────────
export function ClassGalleryEntry({ nav }: { nav: Nav }) {
  const childId = useActiveChild();
  const className = childId === "maya" ? "Sunbeams" : "Sunflowers";
  return (
    <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
      <Pressable onPress={() => nav.goGallery("class")} style={styles.classEntry}>
        <View style={styles.classEntryIcon}>
          <Images size={18} color={HT.secondary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 14.5, color: HT.text }}>
            See what else happened in {className}
          </Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 1 }}>
            Class-wide moments from today
          </Text>
        </View>
        <ArrowRight size={18} color={HT.text3} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontFamily: FONT.bold, fontSize: 18, color: HT.text, marginBottom: 12, letterSpacing: -0.2 },
  strip: {
    marginHorizontal: 20,
    marginBottom: 18,
    backgroundColor: HT.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: HT.border,
    padding: 14
  },
  slot: { flex: 1, borderRadius: 12, padding: 12 },
  slotLabel: { fontFamily: FONT.bold, fontSize: 10, color: HT.secondary, letterSpacing: 0.8, marginBottom: 4 },
  slotTitle: { fontFamily: FONT.semibold, fontSize: 14, color: HT.text },
  slotTime: { fontFamily: FONT.regular, fontSize: 11.5, color: HT.text3, marginTop: 2 },
  freshIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: HT.s50, alignItems: "center", justifyContent: "center" },
  scanFrame: { borderWidth: 2, borderColor: HT.p200, backgroundColor: "#FBFAF6" },
  hwIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: HT.p50, alignItems: "center", justifyContent: "center" },
  hwLink: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12 },
  classEntry: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: HT.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: HT.border,
    padding: 14
  },
  classEntryIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: HT.s50, alignItems: "center", justifyContent: "center" }
});
