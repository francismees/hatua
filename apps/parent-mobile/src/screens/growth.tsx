// Growth tab — Overview, Milestone Detail, Dev Area Detail, All Milestones (screens-growth.jsx)

import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Award,
  Calendar,
  ChevronRight,
  Edit2,
  Image as ImageIcon,
  MessageCircle,
  MoreVertical,
  Palette,
  Star,
  Users,
  type LucideIcon
} from "lucide-react-native";
import { FONT, GRADIENT, HT, SHADOW_MD } from "../theme";
import type { AppState, Nav } from "../navigation";
import { Avatar, Card, Chip, NurseryPhoto, ProgressBar } from "../ui";
import { NavHeader, TabHeader, TabScaffold } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { useParentApp, useActiveChild } from "../child-context";
import { GapAndActions, DomainTrends, Portfolio, HomeworkSection } from "./growth-extras";

const devAreaIcons: Record<string, LucideIcon> = {
  language: MessageCircle,
  social: Users,
  fineMotor: Edit2,
  creativity: Palette
};

const milestoneIcons: Record<string, LucideIcon> = {
  star: Star,
  language: MessageCircle,
  award: Award
};

// ─── Overview ─────────────────────────────────────────────────────────────────
function GrowthOverview({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const childId = useActiveChild();
  const insets = useSafeAreaInsets();
  const devAreas = app.growth.devAreas;
  const milestones = app.growth.recentMilestones;
  return (
    <TabScaffold active="growth" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader childName={app.child.firstName} childAvatarSource={demoMedia(app.child.avatarKey)} subtitle="Viewing growth for" onBell={() => nav.setTab("inbox")} onChild={nav.openChildSwitcher} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 8 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <Text style={styles.sectionTitle}>This Week's Highlights</Text>
          <Pressable onPress={() => nav.goGrowth("milestone")} style={[{ borderRadius: 22, overflow: "hidden", marginBottom: 20 }, SHADOW_MD]}>
            <LinearGradient colors={[...GRADIENT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 20 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <View style={styles.highlightIcon}>
                  <Star size={20} color="#fff" />
                </View>
                <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: "#fff" }}>{app.growth.highlight.title}</Text>
              </View>
              <Text style={{ fontFamily: FONT.regular, fontSize: 14.5, color: "rgba(255,255,255,0.9)", lineHeight: 23, marginBottom: 16 }}>
                {app.growth.highlight.body}
              </Text>
              <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.2)", marginBottom: 14 }} />
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={styles.highlightMeta}>{app.growth.highlight.observedBy}</Text>
                <Text style={styles.highlightMeta}>{app.growth.highlight.period}</Text>
              </View>
            </LinearGradient>
          </Pressable>
        </View>
        <GapAndActions childId={childId} />
        <DomainTrends childId={childId} />
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitleTight}>Development Areas</Text>
            <Pressable onPress={() => nav.goGrowth("milestones")}>
              <Text style={styles.linkText}>View all</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
            {devAreas.map((a) => {
              const Icon = devAreaIcons[a.iconKey];
              return (
                <Card key={a.title} onPress={() => nav.goGrowth("devarea")} style={{ width: 168, padding: 16 }}>
                  <View style={styles.areaIcon}>
                    <Icon size={20} color={HT.secondary} />
                  </View>
                  <Text style={{ fontFamily: FONT.bold, fontSize: 14.5, color: HT.text }}>{a.title}</Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 2, marginBottom: 10 }}>
                    {a.sub}
                  </Text>
                  <Text style={{ fontFamily: FONT.medium, fontSize: 11, color: HT.text3, marginBottom: 4 }}>
                    Current Focus
                  </Text>
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary, marginBottom: 8 }}>
                    {a.focus}
                  </Text>
                  <ProgressBar value={a.progress} />
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text2, marginTop: 8, lineHeight: 17 }}>
                    {a.note}
                  </Text>
                </Card>
              );
            })}
          </ScrollView>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 }}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitleTight}>Recent Milestones</Text>
            <Pressable onPress={() => nav.goGrowth("milestones")}>
              <Text style={styles.linkText}>See all</Text>
            </Pressable>
          </View>
          <View style={{ gap: 10 }}>
            {milestones.map((m) => {
              const Icon = milestoneIcons[m.iconKey];
              return (
                <Card key={m.title} onPress={() => nav.goGrowth("milestone")} style={styles.milestoneRow}>
                  <View style={styles.milestoneIcon}>
                    <Icon size={20} color={HT.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Chip small style={{ marginBottom: 4 }}>
                      {m.label}
                    </Chip>
                    <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{m.title}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 3 }}>
                      {m.teacher} · {m.date}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={HT.p300} />
                </Card>
              );
            })}
          </View>
        </View>
        <Portfolio childId={childId} />
        <HomeworkSection childId={childId} />
        <View style={{ height: 20 }} />
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Milestone detail ─────────────────────────────────────────────────────────
function MilestoneDetail({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  return (
    <TabScaffold active="growth" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader
          title="Milestone Detail"
          onBack={() => nav.goGrowth("overview")}
          right={<MoreVertical size={20} color={HT.text2} />}
        />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <Card style={{ paddingHorizontal: 18, paddingTop: 18, paddingBottom: 20, marginBottom: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
            <View style={styles.detailIcon}>
              <Edit2 size={24} color={HT.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Chip style={{ marginBottom: 6 }}>{app.growth.milestoneDetail.chip}</Chip>
              <Text style={{ fontFamily: FONT.bold, fontSize: 20, color: HT.text, lineHeight: 24 }}>
                {app.growth.milestoneDetail.title}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
              <Calendar size={15} color={HT.text3} />
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2 }}>{app.growth.milestoneDetail.date}</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
              <Avatar initial={app.growth.milestoneDetail.teacherInitial} size={20} bg={HT.secondary} fg="#fff" />
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2 }}>{app.growth.milestoneDetail.teacher}</Text>
            </View>
          </View>
        </Card>
        <Text style={styles.subheading}>Teacher's Note</Text>
        <Card style={{ paddingHorizontal: 18, paddingVertical: 16, marginBottom: 16 }}>
          <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, lineHeight: 25 }}>
            {app.growth.milestoneDetail.note}
          </Text>
        </Card>
        <Card style={{ marginBottom: 16 }}>
          <NurseryPhoto type="art" height={200} showLabel={false} source={demoMedia(app.growth.milestoneDetail.mediaKey)} />
          <View style={styles.photoCount}>
            <ImageIcon size={13} color="#fff" />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: "#fff" }}>1 Photo</Text>
          </View>
        </Card>
        <Text style={styles.subheading}>Development Area</Text>
        <Card onPress={() => nav.goGrowth("devarea")} style={styles.milestoneRow}>
          <View style={styles.areaIcon}>
            <Edit2 size={20} color={HT.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{app.growth.devAreaDetail.title}</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>
              {app.growth.devAreaDetail.sub} · {app.growth.devAreaDetail.milestonesThisTerm} milestones this term
            </Text>
          </View>
          <ChevronRight size={18} color={HT.p300} />
        </Card>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Dev area detail ──────────────────────────────────────────────────────────
function DevAreaDetail({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const detail = app.growth.devAreaDetail;
  const obs = detail.observations;
  return (
    <TabScaffold active="growth" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title={detail.title} onBack={() => nav.goGrowth("overview")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <Card style={{ padding: 18, marginBottom: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <View style={[styles.areaIcon, { width: 44, height: 44, marginBottom: 0 }]}>
              <Edit2 size={22} color={HT.secondary} />
            </View>
            <View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text }}>{detail.title}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>{detail.sub}</Text>
            </View>
          </View>
          <View style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.text2 }}>Term progress</Text>
              <Text style={{ fontFamily: FONT.bold, fontSize: 13, color: HT.secondary }}>{detail.progress}%</Text>
            </View>
            <ProgressBar value={detail.progress} height={8} track={HT.s50} />
          </View>
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 19 }}>
            Current focus: <Text style={{ fontFamily: FONT.semibold, color: HT.secondary }}>{detail.focus}</Text>
          </Text>
        </Card>
        <Text style={styles.subheading}>Observations this term</Text>
        <View style={{ gap: 10 }}>
          {obs.map((o) => (
            <Card key={o.date} style={{ paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", gap: 12 }}>
              <View style={{ width: 4, backgroundColor: HT.secondary, borderRadius: 99, alignSelf: "stretch" }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3, marginBottom: 4 }}>
                  {o.date} · {o.teacher}
                </Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 14.5, color: HT.text, lineHeight: 21 }}>{o.note}</Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── All milestones ───────────────────────────────────────────────────────────
function AllMilestones({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const all = app.growth.allMilestones;
  return (
    <TabScaffold active="growth" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="All Milestones" onBack={() => nav.goGrowth("overview")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 10 }}>
        {all.map((m) => (
          <Card key={m.title} onPress={() => nav.goGrowth("milestone")} style={styles.milestoneRow}>
            <View style={styles.milestoneIcon}>
              <Award size={20} color={HT.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Chip small>{m.label}</Chip>
              <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, marginTop: 4 }}>{m.title}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 3 }}>
                {m.teacher} · {m.date}
              </Text>
            </View>
            <ChevronRight size={18} color={HT.p300} />
          </Card>
        ))}
      </ScrollView>
    </TabScaffold>
  );
}

export function GrowthScreen({ state, nav }: { state: AppState; nav: Nav }) {
  if (state.growthScreen === "milestone") return <MilestoneDetail nav={nav} />;
  if (state.growthScreen === "devarea") return <DevAreaDetail nav={nav} />;
  if (state.growthScreen === "milestones") return <AllMilestones nav={nav} />;
  return <GrowthOverview nav={nav} />;
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: FONT.bold,
    fontSize: 19,
    color: HT.text,
    marginBottom: 12,
    letterSpacing: -0.2
  },
  sectionTitleTight: {
    fontFamily: FONT.bold,
    fontSize: 19,
    color: HT.text,
    letterSpacing: -0.2
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12
  },
  linkText: {
    fontFamily: FONT.semibold,
    fontSize: 13,
    color: HT.secondary
  },
  highlightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center"
  },
  highlightMeta: {
    fontFamily: FONT.regular,
    fontSize: 13,
    color: "rgba(255,255,255,0.7)"
  },
  areaIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: HT.s50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  milestoneRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    gap: 12,
    alignItems: "center"
  },
  milestoneIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: HT.t100,
    alignItems: "center",
    justifyContent: "center"
  },
  detailIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  subheading: {
    fontFamily: FONT.bold,
    fontSize: 17,
    color: HT.text,
    marginBottom: 10
  },
  photoCount: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "rgba(21,41,79,0.6)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: "row",
    gap: 6,
    alignItems: "center"
  }
});
