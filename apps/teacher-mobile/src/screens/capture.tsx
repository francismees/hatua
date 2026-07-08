// Capture tab — new observation flow: children, kind, note, publish track, save to queue.

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Camera,
  Check,
  CheckCircle,
  Clock,
  FileText,
  Mic,
  ScanLine,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon
} from "lucide-react-native";
import { FONT, HT, Avatar, Btn, Card, Watermarked } from "@hatua/mobile-ui";
import { getTeacherMobile, type CaptureKind, type TeacherQueueItem } from "@hatua/demo-data";
import { suggestCategory } from "@hatua/shared-utils";
import type { CaptureTrack } from "../store/types";
import type { TeacherNav, TeacherStore } from "../navigation";
import { TabHeader, TabScaffold } from "../chrome";
import { CameraCapture } from "../capture/camera-view";

const CATEGORY_LABELS: Record<string, string> = {
  numeracy_and_reasoning: "Numeracy and reasoning",
  language_and_literacy: "Language and literacy",
  creative_expression: "Creative expression",
  motor_skills: "Motor skills",
  kindness: "Kindness",
  emotional_regulation: "Emotional regulation",
  hygiene_and_self_care: "Hygiene and self care",
  general_observation: "General observation"
};

const data = getTeacherMobile();

const KINDS: { key: CaptureKind; label: string; icon: LucideIcon }[] = [
  { key: "photo", label: "Photo", icon: Camera },
  { key: "text", label: "Text note", icon: FileText },
  { key: "work_scan", label: "Work scan", icon: ScanLine },
  { key: "voice", label: "Voice note", icon: Mic }
];

const TRACKS: { key: TeacherQueueItem["track"]; label: string; sub: string; icon: LucideIcon }[] = [
  { key: "Hourly queue", label: "Hourly queue", sub: "Reviewed and released at the next hourly window", icon: Clock },
  { key: "Publish to Feed", label: "Publish to Feed", sub: "Goes to the parent Feed straight away", icon: Send },
  {
    key: "Direct message",
    label: "Direct message",
    sub: "Private to guardians. Required for incidents, health, and behaviour",
    icon: ShieldCheck
  }
];

export function CaptureScreen({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [kind, setKind] = useState<CaptureKind>("photo");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [track, setTrack] = useState<CaptureTrack>("Hourly queue");
  const [saved, setSaved] = useState(false);
  const [cameraOpen, setCameraOpen] = useState<null | "photo" | "scan">(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [suggested, setSuggested] = useState<string | null>(null);

  const toggleChild = (id: string) => {
    setSelectedChildren((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
    setSaved(false);
  };

  const tagAllPresent = () => {
    const present = data.roster.filter((c) => store.attendance[c.id] === "present").map((c) => c.id);
    setSelectedChildren(present.length > 0 ? present : data.roster.map((c) => c.id));
    setSaved(false);
  };

  const pickKind = (next: CaptureKind) => {
    setKind(next);
    setSaved(false);
    if (next === "photo") setCameraOpen("photo");
    else if (next === "work_scan") setCameraOpen("scan");
  };

  const runSuggestion = async () => {
    const result = await suggestCategory(`${title} ${note}`);
    setSuggested(result);
  };

  const canSave = selectedChildren.length > 0 && title.trim().length > 0;

  const save = () => {
    if (!canSave) return;
    const chosen = data.roster.filter((c) => selectedChildren.includes(c.id));
    const category = suggested
      ? CATEGORY_LABELS[suggested] ?? "Classroom moment"
      : track === "Direct message"
        ? "Wellbeing"
        : "Classroom moment";
    store.addCapture({
      childIds: selectedChildren,
      childNames: chosen.map((c) => c.name),
      title: title.trim(),
      kind,
      category,
      track,
      note: note.trim() || "Captured in class.",
      mediaDataUrl: photoDataUrl
    });
    setSelectedChildren([]);
    setTitle("");
    setNote("");
    setTrack("Hourly queue");
    setPhotoDataUrl(undefined);
    setSuggested(null);
    setSaved(true);
  };

  if (cameraOpen) {
    return (
      <CameraCapture
        mode={cameraOpen}
        schoolName={data.school.name}
        onClose={() => setCameraOpen(null)}
        onCaptured={(uri) => {
          setPhotoDataUrl(uri);
          setCameraOpen(null);
        }}
      />
    );
  }

  return (
    <TabScaffold active="capture" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title="New observation" />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
        {saved ? (
          <View style={styles.savedBanner}>
            <CheckCircle size={20} color={HT.success} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 14, color: HT.success }}>Saved to your queue</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text2, marginTop: 1 }}>
                It will sync and enter the hourly review window automatically.
              </Text>
            </View>
            <Pressable onPress={() => nav.setTab("queue")}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary }}>View</Text>
            </Pressable>
          </View>
        ) : null}

        {photoDataUrl ? (
          <Watermarked
            source={{ uri: photoDataUrl }}
            style={{ width: "100%", height: 190, borderRadius: 14, marginBottom: 16 }}
            label={data.school.name}
            timestamp="Just now"
          />
        ) : null}

        <View style={styles.rowBetween}>
          <Text style={styles.label}>Who is this about?</Text>
          <Pressable onPress={tagAllPresent} style={styles.groupBtn}>
            <Users size={14} color={HT.secondary} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.secondary }}>Group activity</Text>
          </Pressable>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
          {data.roster.map((child) => {
            const on = selectedChildren.includes(child.id);
            return (
              <Pressable
                key={child.id}
                onPress={() => toggleChild(child.id)}
                style={[styles.childPill, on ? styles.childPillOn : null]}
              >
                <Avatar initial={child.initial} size={24} bg={on ? "#fff" : HT.p100} fg={HT.primary} />
                <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: on ? "#fff" : HT.text2 }}>
                  {child.firstName}
                </Text>
                {on ? <Check size={14} color="#fff" /> : null}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Capture type</Text>
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 20 }}>
          {KINDS.map((k) => {
            const on = kind === k.key;
            const Icon = k.icon;
            return (
              <Pressable key={k.key} onPress={() => pickKind(k.key)} style={[styles.kindBtn, on ? styles.kindBtnOn : null]}>
                <Icon size={22} color={on ? HT.secondary : HT.text3} strokeWidth={on ? 2.4 : 2} />
                <Text style={{ fontFamily: FONT.semibold, fontSize: 11, color: on ? HT.secondary : HT.text3, textAlign: "center" }}>
                  {k.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Title</Text>
        <View style={styles.inputWrap}>
          <TextInput
            value={title}
            onChangeText={(t) => {
              setTitle(t);
              setSaved(false);
            }}
            placeholder="e.g. Leo balanced a ten-block tower"
            placeholderTextColor={HT.text3}
            style={styles.input}
          />
        </View>

        <Text style={styles.label}>Teacher note</Text>
        <View style={[styles.inputWrap, { marginBottom: 20 }]}>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="What did you notice? Parents love the small details."
            placeholderTextColor={HT.text3}
            multiline
            numberOfLines={4}
            style={[styles.input, { minHeight: 92, textAlignVertical: "top" }]}
          />
        </View>

        <Pressable onPress={runSuggestion} style={styles.suggestChip}>
          <Sparkles size={13} color={HT.secondary} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: HT.secondary }}>
            {suggested ? `Category: ${CATEGORY_LABELS[suggested] ?? suggested}` : "Hatua: suggest a category"}
          </Text>
        </Pressable>

        <Text style={styles.label}>Where should it go?</Text>
        <Card style={{ marginBottom: 14 }}>
          {TRACKS.map((t, i) => {
            const on = track === t.key;
            const Icon = t.icon;
            return (
              <Pressable
                key={t.key}
                onPress={() => setTrack(t.key)}
                style={[styles.trackRow, i < TRACKS.length - 1 ? styles.rowBorder : null]}
              >
                <View style={[styles.trackIcon, { backgroundColor: on ? HT.s50 : HT.p50 }]}>
                  <Icon size={18} color={on ? HT.secondary : HT.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{t.label}</Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2, lineHeight: 17 }}>
                    {t.sub}
                  </Text>
                </View>
                <View style={[styles.radio, on ? styles.radioOn : null]}>{on ? <Check size={12} color="#fff" /> : null}</View>
              </Pressable>
            );
          })}
        </Card>

        <View style={styles.boundary}>
          <ShieldCheck size={16} color={HT.s700} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.s700, lineHeight: 18, flex: 1 }}>
            Incidents, health and behaviour concerns must use Direct message. They never appear in the Feed.
          </Text>
        </View>

        <Btn variant={canSave ? "gradient" : "outline"} onPress={save}>
          <Send size={17} color={canSave ? "#fff" : HT.text3} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: canSave ? "#fff" : HT.text3 }}>
            Save to queue
          </Text>
        </Btn>
      </ScrollView>
    </TabScaffold>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: FONT.semibold,
    fontSize: 14,
    color: HT.text,
    marginBottom: 10
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  groupBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: HT.s50,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 10
  },
  suggestChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: HT.s50,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 20
  },
  childPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 999,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 12
  },
  childPillOn: {
    backgroundColor: HT.secondary,
    borderColor: HT.secondary
  },
  kindBtn: {
    flex: 1,
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    gap: 6
  },
  kindBtnOn: {
    borderColor: HT.secondary,
    backgroundColor: HT.s50
  },
  inputWrap: {
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16
  },
  input: {
    fontFamily: FONT.regular,
    fontSize: 15,
    color: HT.text,
    padding: 0
  },
  trackRow: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: "row",
    gap: 12,
    alignItems: "center"
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  trackIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: HT.borderStrong,
    alignItems: "center",
    justifyContent: "center"
  },
  radioOn: {
    backgroundColor: HT.secondary,
    borderColor: HT.secondary
  },
  boundary: {
    backgroundColor: HT.s50,
    borderWidth: 1,
    borderColor: HT.s100,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: "row",
    gap: 9,
    marginBottom: 16
  },
  savedBanner: {
    backgroundColor: HT.successBg,
    borderWidth: 1,
    borderColor: HT.success,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 18
  }
});
