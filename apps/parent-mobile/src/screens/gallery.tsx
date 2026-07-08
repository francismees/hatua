// Gallery tab (B3). Two views behind a segmented control: this child's photos (chronological
// grid with month headers) and the class gallery (class-wide and untagged moments, so
// camera-shy children never have thin days). Tapping any tile opens a full-screen viewer with
// caption, date, teacher attribution, and Love / Save actions.

import { useMemo, useState } from "react";
import { Image as RNImage, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bookmark, Heart, Users, X } from "lucide-react-native";
import { FONT, HT, demoMedia } from "@hatua/mobile-ui";
import { getGallery, getClassGallery, type GalleryItem } from "@hatua/demo-data";
import { TabHeader, TabScaffold } from "../chrome";
import { useActiveChild, useParentApp } from "../child-context";
import type { AppState, Nav } from "../navigation";

function groupByMonth(items: GalleryItem[]): { month: string; items: GalleryItem[] }[] {
  const order: string[] = [];
  const map = new Map<string, GalleryItem[]>();
  for (const it of items) {
    if (!map.has(it.month)) {
      map.set(it.month, []);
      order.push(it.month);
    }
    map.get(it.month)!.push(it);
  }
  return order.map((month) => ({ month, items: map.get(month)! }));
}

function Grid({ items, onOpen }: { items: GalleryItem[]; onOpen: (it: GalleryItem) => void }) {
  return (
    <View style={styles.grid}>
      {items.map((it) => {
        const src = demoMedia(it.mediaKey);
        return (
          <Pressable key={it.id} style={styles.tile} onPress={() => onOpen(it)}>
            {src ? (
              <RNImage source={src} style={styles.tileImg} resizeMode="cover" />
            ) : (
              <View style={[styles.tileImg, { backgroundColor: HT.p100 }]} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

function Viewer({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const [loved, setLoved] = useState(false);
  const [saved, setSaved] = useState(false);
  const src = demoMedia(item.mediaKey);
  return (
    <View style={styles.viewer}>
      <Pressable onPress={onClose} accessibilityLabel="Close" style={[styles.viewerClose, { top: insets.top + 8 }]}>
        <X size={22} color="#fff" />
      </Pressable>
      <View style={{ flex: 1, justifyContent: "center" }}>
        {src ? <RNImage source={src} style={styles.viewerImg} resizeMode="contain" /> : null}
      </View>
      <View style={[styles.viewerFooter, { paddingBottom: insets.bottom + 20 }]}>
        <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff", lineHeight: 22 }}>{item.caption}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
          {item.date} · {item.teacher}
        </Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
          <Pressable onPress={() => setLoved((v) => !v)} style={[styles.viewerBtn, loved ? styles.viewerBtnOn : null]}>
            <Heart size={17} color={loved ? "#fff" : "rgba(255,255,255,0.85)"} fill={loved ? "#fff" : "none"} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13.5, color: loved ? "#fff" : "rgba(255,255,255,0.85)" }}>
              {loved ? "Loved" : "Love"}
            </Text>
          </Pressable>
          <Pressable onPress={() => setSaved((v) => !v)} style={[styles.viewerBtn, saved ? styles.viewerBtnOn : null]}>
            <Bookmark size={17} color={saved ? "#fff" : "rgba(255,255,255,0.85)"} fill={saved ? "#fff" : "none"} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13.5, color: saved ? "#fff" : "rgba(255,255,255,0.85)" }}>
              {saved ? "Saved" : "Save"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function GalleryScreen({ state, nav }: { state: AppState; nav: Nav }) {
  const insets = useSafeAreaInsets();
  const app = useParentApp();
  const childId = useActiveChild();
  const [viewer, setViewer] = useState<GalleryItem | null>(null);

  const classGallery = useMemo(() => getClassGallery(childId), [childId]);
  const items = state.galleryScreen === "class" ? classGallery.items : getGallery(childId);
  const grouped = useMemo(() => groupByMonth(items), [items]);

  return (
    <TabScaffold active="gallery" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader
          childName={app.child.firstName}
          childAvatarSource={demoMedia(app.child.avatarKey)}
          subtitle="Gallery for"
          onBell={() => nav.setTab("inbox")}
          onChild={nav.openChildSwitcher}
        />
      </View>

      {/* Segmented control: this child vs class gallery */}
      <View style={styles.segment}>
        <Pressable
          onPress={() => nav.goGallery("child")}
          style={[styles.segBtn, state.galleryScreen === "child" ? styles.segBtnOn : null]}
        >
          <Text style={[styles.segText, state.galleryScreen === "child" ? styles.segTextOn : null]}>
            {app.child.firstName}'s photos
          </Text>
        </Pressable>
        <Pressable
          onPress={() => nav.goGallery("class")}
          style={[styles.segBtn, state.galleryScreen === "class" ? styles.segBtnOn : null]}
        >
          <Users size={14} color={state.galleryScreen === "class" ? HT.primary : HT.text3} />
          <Text style={[styles.segText, state.galleryScreen === "class" ? styles.segTextOn : null]}>Class gallery</Text>
        </Pressable>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
        {state.galleryScreen === "class" ? (
          <Text style={styles.classHint}>
            What else happened in {classGallery.className} recently, including moments {app.child.firstName} was not tagged in.
          </Text>
        ) : null}
        {grouped.map((g) => (
          <View key={g.month} style={{ marginBottom: 18 }}>
            <Text style={styles.monthLabel}>{g.month}</Text>
            <Grid items={g.items} onOpen={setViewer} />
          </View>
        ))}
      </ScrollView>

      {viewer ? <Viewer item={viewer} onClose={() => setViewer(null)} /> : null}
    </TabScaffold>
  );
}

const GAP = 6;
const styles = StyleSheet.create({
  segment: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: HT.surface,
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  segBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: HT.canvas,
    borderWidth: 1.5,
    borderColor: HT.border
  },
  segBtnOn: { backgroundColor: HT.p50, borderColor: HT.p200 },
  segText: { fontFamily: FONT.semibold, fontSize: 13, color: HT.text3 },
  segTextOn: { color: HT.primary },
  classHint: { fontFamily: FONT.regular, fontSize: 13, color: HT.text3, lineHeight: 19, marginBottom: 14 },
  monthLabel: {
    fontFamily: FONT.semibold,
    fontSize: 12,
    color: HT.text3,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8
  },
  grid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -GAP / 2 },
  tile: { width: `${100 / 3}%`, aspectRatio: 1, padding: GAP / 2 },
  tileImg: { width: "100%", height: "100%", borderRadius: 12, backgroundColor: HT.p50 },
  viewer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#0B1730", zIndex: 60 },
  viewerClose: {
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
  viewerImg: { width: "100%", height: "100%" },
  viewerFooter: { paddingHorizontal: 20, paddingTop: 16 },
  viewerBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.25)"
  },
  viewerBtnOn: { backgroundColor: HT.secondary, borderColor: HT.secondary }
});
