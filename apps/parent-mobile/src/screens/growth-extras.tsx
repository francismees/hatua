// Growth tab additions (B2): gap areas, suggested home actions (dismissible), domain trends
// (warm progress arcs, not a clinical dashboard), the work portfolio (chronological, grouped
// by month, tap for the teacher's note), and the class-wide homework section with a per-child
// done-toggle. Kept out of growth.tsx so the overview edit stays small.

import { useState } from "react";
import { Image as RNImage, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookOpen, Camera, Check, Lightbulb, Sparkles, X } from "lucide-react-native";
import { FONT, HT, Btn, Card, Chip, ProgressArc, demoMedia } from "@hatua/mobile-ui";
import {
  getGrowthSynthesis,
  getHomework,
  getPortfolio,
  type PortfolioItem,
  type ParentChildId
} from "@hatua/demo-data";
import { useActiveChild } from "../child-context";
import { useParentStore } from "../store";

const TYPE_LABEL: Record<string, string> = {
  drawing: "Drawing",
  writing: "Writing",
  numbers: "Numbers",
  craft: "Craft"
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

// ─── Gap areas + home actions ────────────────────────────────────────────────────
export function GapAndActions({ childId }: { childId: ParentChildId }) {
  const synth = getGrowthSynthesis(childId);
  const store = useParentStore();
  const actions = synth.homeActions.filter((a) => !store.state.dismissedActions[a.id]);

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 4 }}>
      <SectionTitle>Areas we are working on</SectionTitle>
      <View style={{ gap: 10, marginBottom: 16 }}>
        {synth.gapAreas.map((g) => (
          <Card key={g.id} style={{ padding: 16 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <View style={styles.gapIcon}>
                <Sparkles size={16} color={HT.secondary} />
              </View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 14.5, color: HT.text, flex: 1 }}>{g.title}</Text>
            </View>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 20 }}>{g.body}</Text>
          </Card>
        ))}
      </View>

      {actions.length > 0 ? (
        <>
          <Text style={styles.subLabel}>Try this at home</Text>
          <View style={{ gap: 10, marginBottom: 4 }}>
            {actions.map((a) => (
              <View key={a.id} style={styles.actionCard}>
                <View style={styles.actionIcon}>
                  <Lightbulb size={16} color={HT.warning} />
                </View>
                <Text style={{ fontFamily: FONT.medium, fontSize: 13.5, color: HT.text2, flex: 1, lineHeight: 19 }}>{a.text}</Text>
                <Pressable onPress={() => store.dismissAction(a.id)} accessibilityLabel="Dismiss" style={styles.dismiss}>
                  <X size={15} color={HT.text3} />
                </Pressable>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

// ─── Domain trends ────────────────────────────────────────────────────────────────
export function DomainTrends({ childId }: { childId: ParentChildId }) {
  const synth = getGrowthSynthesis(childId);
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
      <SectionTitle>How {childId === "maya" ? "Maya" : "Leo"} is growing</SectionTitle>
      <View style={styles.domainGrid}>
        {synth.domains.map((d) => (
          <Card key={d.key} style={styles.domainCard}>
            <ProgressArc value={d.value} size={64} strokeWidth={7} label={`${Math.round(d.value * 100)}%`} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.text, marginTop: 8, textAlign: "center" }}>
              {d.label}
            </Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 11.5, color: HT.text3, marginTop: 3, textAlign: "center", lineHeight: 16 }}>
              {d.note}
            </Text>
          </Card>
        ))}
      </View>
    </View>
  );
}

// ─── Work portfolio ────────────────────────────────────────────────────────────────
function groupByMonth(items: PortfolioItem[]): { month: string; items: PortfolioItem[] }[] {
  const order: string[] = [];
  const map = new Map<string, PortfolioItem[]>();
  for (const it of items) {
    if (!map.has(it.month)) {
      map.set(it.month, []);
      order.push(it.month);
    }
    map.get(it.month)!.push(it);
  }
  return order.map((month) => ({ month, items: map.get(month)! }));
}

function PortfolioDetail({ item, onClose }: { item: PortfolioItem; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const src = demoMedia(item.mediaKey);
  return (
    <View style={styles.detail}>
      <Pressable onPress={onClose} accessibilityLabel="Close" style={[styles.detailClose, { top: insets.top + 8 }]}>
        <X size={22} color="#fff" />
      </Pressable>
      <View style={{ flex: 1, justifyContent: "center" }}>
        {src ? <RNImage source={src} style={{ width: "100%", height: "70%" }} resizeMode="contain" /> : null}
      </View>
      <View style={[styles.detailFooter, { paddingBottom: insets.bottom + 20 }]}>
        <Chip variant="secondary" small>
          {TYPE_LABEL[item.type] ?? item.type}
        </Chip>
        <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: "#fff", marginTop: 8 }}>{item.title}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 3 }}>
          {item.date} · {item.teacher}
        </Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: "rgba(255,255,255,0.9)", marginTop: 12, lineHeight: 21 }}>
          {item.note}
        </Text>
      </View>
    </View>
  );
}

export function Portfolio({ childId }: { childId: ParentChildId }) {
  const items = getPortfolio(childId);
  const grouped = groupByMonth(items);
  const [detail, setDetail] = useState<PortfolioItem | null>(null);

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <BookOpen size={18} color={HT.text} />
        <SectionTitle>Work portfolio</SectionTitle>
      </View>
      {grouped.map((g) => (
        <View key={g.month} style={{ marginBottom: 14 }}>
          <Text style={styles.monthLabel}>{g.month}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
            {g.items.map((it) => {
              const src = demoMedia(it.mediaKey);
              return (
                <Pressable key={it.id} onPress={() => setDetail(it)} style={styles.pfCard}>
                  {src ? (
                    <RNImage source={src} style={styles.pfImg} resizeMode="cover" />
                  ) : (
                    <View style={[styles.pfImg, { backgroundColor: HT.p100 }]} />
                  )}
                  <View style={{ padding: 8 }}>
                    <Chip small>{TYPE_LABEL[it.type] ?? it.type}</Chip>
                    <Text numberOfLines={1} style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.text, marginTop: 5 }}>
                      {it.title}
                    </Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 11, color: HT.text3, marginTop: 1 }}>{it.date}</Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ))}
      {detail ? <PortfolioDetail item={detail} onClose={() => setDetail(null)} /> : null}
    </View>
  );
}

// ─── Homework ────────────────────────────────────────────────────────────────────
export function HomeworkSection({ childId }: { childId: ParentChildId }) {
  const items = getHomework(childId);
  const store = useParentStore();
  if (items.length === 0) return null;

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
      <SectionTitle>Homework</SectionTitle>
      <View style={{ gap: 10 }}>
        {items.map((hw) => {
          const key = store.homeworkKey(childId, hw.id);
          const done = !!store.state.homeworkDone[key];
          return (
            <Card key={hw.id} style={{ padding: 16 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, flex: 1 }}>{hw.title}</Text>
                <Chip variant={done ? "success" : "warning"} small>
                  {done ? "Done" : hw.dueLabel}
                </Chip>
              </View>
              <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 20 }}>{hw.instructions}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 11.5, color: HT.text3, marginTop: 6 }}>
                Set by {hw.assignedBy} · {hw.assignedAt}
              </Text>
              <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
                <Btn
                  variant={done ? "outline" : "gradient"}
                  height={38}
                  style={{ flex: 1 }}
                  onPress={() => store.toggleHomework(childId, hw.id)}
                >
                  <Check size={15} color={done ? HT.text2 : "#fff"} />
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: done ? HT.text2 : "#fff" }}>
                    {done ? "Marked done" : "Mark as done"}
                  </Text>
                </Btn>
                <Btn variant="outline" height={38} style={{ width: 46 }} onPress={() => store.toggleHomework(childId, hw.id)}>
                  <Camera size={16} color={HT.secondary} />
                </Btn>
              </View>
            </Card>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontFamily: FONT.bold, fontSize: 18, color: HT.text, marginBottom: 12, letterSpacing: -0.2 },
  subLabel: { fontFamily: FONT.semibold, fontSize: 12.5, color: HT.text3, marginBottom: 8 },
  gapIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: HT.s50, alignItems: "center", justifyContent: "center" },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: HT.warningBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  actionIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  dismiss: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  domainGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  domainCard: { width: "47.5%", flexGrow: 1, padding: 14, alignItems: "center" },
  monthLabel: {
    fontFamily: FONT.semibold,
    fontSize: 11.5,
    color: HT.text3,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8
  },
  pfCard: { width: 150, backgroundColor: HT.surface, borderRadius: 14, borderWidth: 1, borderColor: HT.border, overflow: "hidden" },
  pfImg: { width: "100%", height: 110, backgroundColor: HT.p50 },
  detail: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#0B1730", zIndex: 60 },
  detailClose: {
    position: "absolute",
    right: 16,
    zIndex: 2,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  detailFooter: { paddingHorizontal: 20, paddingTop: 16 }
});
