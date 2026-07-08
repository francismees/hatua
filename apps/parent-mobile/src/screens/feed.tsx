// Feed tab — Home (loaded/empty/loading/offline) + Story View, ported from screens-feed.jsx

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowRight,
  Bell,
  Bookmark,
  Calendar,
  CloudOff,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sun,
  Users,
  X
} from "lucide-react-native";
import { FONT, GRADIENT, GRADIENT_SOFT, HT, SHADOW_CARD } from "../theme";
import type { AppState, Nav } from "../navigation";
import { Attribution, Avatar, Card, Chip, NurseryPhoto, SafeguardNote, Skel, StoryCircle } from "../ui";
import { BellButton, FeedHeader, TabScaffold } from "../chrome";
import { demoMedia } from "@hatua/mobile-ui";
import { useParentApp } from "../child-context";
import { ScheduleStrip, LiveStories, HomeworkCard, ClassGalleryEntry } from "./feed-extras";

// ─── Feed home — loaded ───────────────────────────────────────────────────────
function FeedHomeLoaded({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const stories = app.feed.stories;
  const earlier = app.feed.earlier;
  return (
    <TabScaffold active="feed" nav={nav} unreadInbox={2}>
      <View style={{ paddingTop: insets.top }}>
        <FeedHeader childName={app.child.firstName} childAvatarSource={demoMedia(app.child.avatarKey)} onBell={() => nav.setTab("inbox")} onChild={nav.openChildSwitcher} badge />
      </View>
      <ScrollView style={{ flex: 1 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingTop: 4, paddingBottom: 18 }}>
          {stories.map((s) => (
            <StoryCircle
              key={s.id}
              label={s.label}
              state={s.state}
              source={demoMedia(s.thumbKey)}
              onPress={() => nav.openStory(s.id)}
            />
          ))}
        </ScrollView>
        <ScheduleStrip nav={nav} />
        <LiveStories />
        <HomeworkCard nav={nav} />
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={styles.sectionTitle}>Today's Story</Text>
          <Card onPress={() => nav.openStory(stories[0].id)} style={{ marginBottom: 8 }}>
            <View>
              <NurseryPhoto type="art" height={210} showLabel={false} source={demoMedia(app.feed.hero.mediaKey)} />
              <View style={{ position: "absolute", top: 12, left: 12 }}>
                <Chip>{app.feed.hero.chip}</Chip>
              </View>
              <LinearGradient
                colors={["transparent", "rgba(21,41,79,0.7)"]}
                style={{ position: "absolute", bottom: 0, left: 0, right: 0, paddingTop: 28, paddingHorizontal: 14, paddingBottom: 14 }}
              >
                <Text style={{ fontFamily: FONT.bold, fontSize: 20, color: "#fff", lineHeight: 24 }}>
                  {app.feed.hero.title}
                </Text>
              </LinearGradient>
            </View>
            <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 16, gap: 12 }}>
              <Attribution
                initial={app.feed.hero.teacherInitial}
                teacher={app.feed.hero.teacher}
                time={app.feed.hero.timeAgo}
                activity={app.feed.hero.activity}
                source={demoMedia(app.school.teacherAvatarKey)}
              />
              <Pressable onPress={() => nav.openStory(stories[0].id)} style={{ borderRadius: 999, overflow: "hidden" }}>
                <LinearGradient
                  colors={[...GRADIENT]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{ height: 50, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}
                >
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: "#fff" }}>View Story</Text>
                  <ArrowRight size={17} color="#fff" />
                </LinearGradient>
              </Pressable>
              <SafeguardNote />
            </View>
          </Card>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
          <Text style={styles.sectionTitle}>Earlier this week</Text>
          <View style={{ gap: 12, paddingBottom: 24 }}>
            {earlier.map((c) => (
              <Card key={c.title}>
                <View>
                  <NurseryPhoto type={c.type} height={170} showLabel={false} source={demoMedia(c.mediaKey)} />
                  <View style={{ position: "absolute", top: 12, left: 12 }}>
                    <Chip>{c.chip}</Chip>
                  </View>
                </View>
                <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 }}>
                  <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text, marginBottom: 8 }}>{c.title}</Text>
                  <Attribution initial={c.teacherInitial} teacher={c.teacher} time={c.time} activity={c.activity} />
                  <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text2, marginTop: 10, lineHeight: 21 }}>
                    {c.text}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        </View>
        <ClassGalleryEntry nav={nav} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 28 }}>
          <SafeguardNote center />
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Feed home — empty ────────────────────────────────────────────────────────
function FeedHomeEmpty({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const actions = [
    { icon: MessageCircle, label: "Message", sub: "Ms. Sarah", go: () => nav.goInbox("thread") },
    { icon: Calendar, label: "Schedule", sub: "Today's plan", go: () => nav.goSchool("schedule") },
    { icon: Users, label: "Family", sub: "All guardians", go: () => nav.goSchool("family") }
  ];
  return (
    <TabScaffold active="feed" nav={nav} unreadInbox={0}>
      <View style={[styles.emptyHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Avatar initial="S" size={36} bg={HT.secondary} fg="#fff" source={demoMedia(app.parent.avatarKey)} />
          <View>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.text3 }}>Good morning,</Text>
            <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text }}>Sarah</Text>
          </View>
        </View>
        <BellButton />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
        <LinearGradient
          colors={[...GRADIENT_SOFT]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 28, paddingVertical: 32 }}
        >
          <View style={styles.emptySun}>
            <Sun size={38} color={HT.secondary} strokeWidth={1.75} />
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 22, color: HT.text, marginBottom: 12 }}>No story yet today</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, lineHeight: 24, maxWidth: 288, textAlign: "center", marginBottom: 24 }}>
            Teachers usually post the first updates after morning snack time around 10:30 AM. We'll notify you when Leo's
            day begins!
          </Text>
          <Pressable onPress={() => nav.goSchool("schedule")} style={[styles.scheduleBtn, SHADOW_CARD]}>
            <Calendar size={18} color={HT.primary} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.primary }}>View today's schedule</Text>
          </Pressable>
        </LinearGradient>
        <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 }}>
          <Text style={styles.kicker}>QUICK ACTIONS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
            {actions.map((a) => {
              const Icon = a.icon;
              return (
                <Pressable key={a.label} onPress={a.go} style={[styles.quickAction, SHADOW_CARD]}>
                  <Icon size={24} color={HT.secondary} />
                  <View>
                    <Text style={{ fontFamily: FONT.bold, fontSize: 14, color: HT.text }}>{a.label}</Text>
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 2 }}>{a.sub}</Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
        <View style={{ paddingTop: 8, paddingBottom: 16 }}>
          <SafeguardNote center />
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Feed home — loading ──────────────────────────────────────────────────────
function FeedHomeLoading({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  return (
    <TabScaffold active="feed" nav={nav} unreadInbox={0}>
      <View style={{ paddingTop: insets.top }}>
        <FeedHeader childName={app.child.firstName} badge={false} />
      </View>
      <View style={{ paddingHorizontal: 20, marginBottom: 16, flexDirection: "row", gap: 14 }}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={{ alignItems: "center", gap: 7 }}>
            <Skel w={64} h={64} r={999} />
            <Skel w={48} h={10} />
          </View>
        ))}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}>
        {[0, 1].map((i) => (
          <View key={i} style={[{ backgroundColor: HT.surface, borderRadius: 20, overflow: "hidden" }, SHADOW_CARD]}>
            <Skel w="100%" h={200} r={0} />
            <View style={{ padding: 16, gap: 10 }}>
              <View style={{ flexDirection: "row", gap: 9, alignItems: "center" }}>
                <Skel w={30} h={30} r={99} />
                <Skel w={160} h={12} />
              </View>
              <Skel w="92%" h={12} />
              <Skel w="75%" h={12} />
              <Skel w="100%" h={44} r={99} />
            </View>
          </View>
        ))}
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Feed home — offline ──────────────────────────────────────────────────────
function FeedHomeOffline({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  return (
    <TabScaffold active="feed" nav={nav} unreadInbox={2}>
      <View style={{ paddingTop: insets.top }}>
        <FeedHeader childName={app.child.firstName} />
      </View>
      <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
        <View style={styles.offlineBanner}>
          <CloudOff size={20} color={HT.primary} style={{ marginTop: 1 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.primary }}>You're offline</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, lineHeight: 18, marginTop: 2 }}>
              Showing Leo's day from your last visit. New moments will load when you reconnect.
            </Text>
          </View>
        </View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 14, paddingBottom: 24 }}>
        <Text style={styles.kicker}>CACHED — YESTERDAY</Text>
        <Card>
          <NurseryPhoto type="outdoor" height={180} showLabel={false} source={demoMedia("child-objects/jemadel-obj-leo-garden/cover")} />
          <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 16 }}>
            <Chip>Outdoor Play</Chip>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text, marginTop: 8, marginBottom: 10 }}>
              Leo in the garden
            </Text>
            <Attribution initial="N" teacher="Mrs. Ndono" time="10:42 AM" activity="Outdoor play" />
          </View>
        </Card>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Story view ───────────────────────────────────────────────────────────────
function StoryView({ nav, storyId }: { nav: Nav; storyId: string | null }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const [slide, setSlide] = useState(0);
  const story = app.feed.stories.find((s) => s.id === storyId) ?? app.feed.stories[0];
  const total = story.slides.length;
  const current = story.slides[Math.min(slide, total - 1)];
  return (
    <View style={{ flex: 1, backgroundColor: "#0D1A33" }}>
      <NurseryPhoto type="art" height="100%" showLabel={false} style={StyleSheet.absoluteFill} source={demoMedia(current.mediaKey)} />
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.1)", "rgba(0,0,0,0.7)", "rgba(0,0,0,0.88)"]}
        locations={[0, 0.4, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />
      {/* Tap zones */}
      <View style={[StyleSheet.absoluteFill, { flexDirection: "row" }]}>
        <Pressable style={{ flex: 1 }} onPress={() => setSlide(Math.max(0, slide - 1))} />
        <Pressable style={{ flex: 1 }} onPress={() => setSlide(Math.min(total - 1, slide + 1))} />
      </View>
      {/* Progress bars */}
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 14, flexDirection: "row", gap: 4 }}>
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 99,
              backgroundColor: i < slide + 1 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)"
            }}
          />
        ))}
      </View>
      {/* Teacher header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Avatar initial={story.teacherInitial} size={38} bg={HT.primary} fg="#fff" source={demoMedia(story.teacherAvatarKey)} />
          <View>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>{story.classLabel}</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: "rgba(255,255,255,0.7)" }}>{story.postedAt}</Text>
          </View>
        </View>
        <Pressable onPress={() => nav.goFeed("home")} accessibilityLabel="Close story" style={styles.storyClose}>
          <X size={18} color="#fff" />
        </Pressable>
      </View>
      {/* Content */}
      <View style={{ flex: 1, justifyContent: "flex-end", paddingHorizontal: 18 }} pointerEvents="box-none">
        <Chip style={{ marginBottom: 12 }}>{story.chip}</Chip>
        <Text style={{ fontFamily: FONT.bold, fontSize: 26, color: "#fff", lineHeight: 31, marginBottom: 12 }}>
          {story.title}
        </Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 24, marginBottom: 12 }}>
          {slide === 0 ? story.body : ""}
          {slide === 0 ? "" : current.caption}
        </Text>
        <View style={styles.storyPrivate}>
          <ShieldCheck size={16} color={HT.s300} style={{ marginTop: 1 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: "#fff" }}>Private & Secure</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>
              Visible to you and school director for safeguarding.
            </Text>
          </View>
        </View>
      </View>
      {/* Actions */}
      <View style={{ flexDirection: "row", gap: 10, paddingHorizontal: 18, paddingBottom: insets.bottom + 16, alignItems: "center" }}>
        <Pressable style={styles.storyAction}>
          <Heart size={22} color="#fff" />
          <Text style={styles.storyActionLabel}>Love</Text>
        </Pressable>
        <Pressable style={styles.storyAction}>
          <Bookmark size={22} color="#fff" />
          <Text style={styles.storyActionLabel}>Save</Text>
        </Pressable>
        <Pressable style={styles.storyShare}>
          <Users size={20} color={HT.primary} />
          <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.primary }}>Share to Family</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function FeedScreen({ state, nav }: { state: AppState; nav: Nav }) {
  if (state.feedScreen === "story") return <StoryView key={state.activeStoryId ?? "story"} nav={nav} storyId={state.activeStoryId} />;
  if (state.feedState === "empty") return <FeedHomeEmpty nav={nav} />;
  if (state.feedState === "loading") return <FeedHomeLoading nav={nav} />;
  if (state.feedState === "offline") return <FeedHomeOffline nav={nav} />;
  return <FeedHomeLoaded nav={nav} />;
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: FONT.bold,
    fontSize: 20,
    color: HT.text,
    marginBottom: 14,
    letterSpacing: -0.2
  },
  kicker: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: HT.text3,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    marginBottom: 12
  },
  emptyHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  emptySun: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(59,147,176,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20
  },
  scheduleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border
  },
  quickAction: {
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 16,
    padding: 14,
    minWidth: 110,
    gap: 8
  },
  offlineBanner: {
    backgroundColor: HT.p50,
    borderWidth: 1,
    borderColor: HT.p100,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 11,
    alignItems: "flex-start"
  },
  storyClose: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center"
  },
  storyPrivate: {
    backgroundColor: "rgba(21,41,79,0.7)",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    marginBottom: 16
  },
  storyAction: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    gap: 4
  },
  storyActionLabel: {
    fontFamily: FONT.semibold,
    fontSize: 10,
    color: "rgba(255,255,255,0.8)"
  },
  storyShare: {
    flex: 1,
    height: 58,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  }
});
