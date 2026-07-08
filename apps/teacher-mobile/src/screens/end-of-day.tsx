// End-of-day wrap-up (A7). The teacher picks a few highlights, Hatua drafts a warm class-wide
// summary from them (stubbed AI), the teacher edits, then publishes it to every family. Publishing
// sets the store's endOfDay state and sends a closing story over the live bus to the parent Feed.

import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Check, Moon, Sparkles } from "lucide-react-native";
import { FONT, HT, Btn, Card } from "@hatua/mobile-ui";
import { draftDailySummary } from "@hatua/shared-utils";
import { getTeacherMobile } from "@hatua/demo-data";
import type { TeacherStore } from "../navigation";

const data = getTeacherMobile();

const SUGGESTED_HIGHLIGHTS = [
  "Block play and tower building",
  "Story time: the clever hare",
  "Garden: counting bean seedlings",
  "Lots of two-word sentences today",
  "Calm, happy afternoon"
];

function fmtTime(ts: number): string {
  const d = new Date(ts);
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${ampm}`;
}

export function EndOfDayCard({ store }: { store: TeacherStore }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>(SUGGESTED_HIGHLIGHTS.slice(0, 3));
  const [drafting, setDrafting] = useState(false);
  const [text, setText] = useState("");
  const eod = store.endOfDay;

  const toggle = (h: string) =>
    setPicked((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));

  const draft = async () => {
    setDrafting(true);
    const summary = await draftDailySummary(picked);
    setText(summary);
    setDrafting(false);
  };

  // Already sent for the day.
  if (eod.sent) {
    return (
      <Card style={{ padding: 16, marginBottom: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <View style={styles.sentDot}>
            <Check size={14} color="#fff" />
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, flex: 1 }}>Day summary sent</Text>
          {eod.sentAt ? (
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.text3 }}>{fmtTime(eod.sentAt)}</Text>
          ) : null}
        </View>
        <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 20 }}>{eod.text}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 8 }}>
          Shared with all {data.school.className} families.
        </Text>
      </Card>
    );
  }

  if (!open) {
    return (
      <Card onPress={() => setOpen(true)} style={{ padding: 16, marginBottom: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={styles.moonIcon}>
            <Moon size={20} color={HT.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 15.5, color: HT.text }}>End the day</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 1 }}>
              Send a warm wrap-up to every family
            </Text>
          </View>
        </View>
      </Card>
    );
  }

  return (
    <Card style={{ padding: 16, marginBottom: 20 }}>
      <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text, marginBottom: 4 }}>Today's highlights</Text>
      <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginBottom: 12 }}>
        Pick a few, and Hatua will shape them into a friendly note.
      </Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {SUGGESTED_HIGHLIGHTS.map((h) => {
          const on = picked.includes(h);
          return (
            <Pressable key={h} onPress={() => toggle(h)} style={[styles.chip, on ? styles.chipOn : null]}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: on ? "#fff" : HT.text2 }}>{h}</Text>
            </Pressable>
          );
        })}
      </View>

      {text ? (
        <>
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            style={styles.draftInput}
          />
          <Btn variant="gradient" style={{ marginTop: 12 }} onPress={() => store.publishEndOfDay(text.trim())}>
            <Check size={17} color="#fff" />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Publish summary to parents</Text>
          </Btn>
        </>
      ) : (
        <Btn variant="secondary" onPress={draft}>
          {drafting ? (
            <>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Hatua is drafting the summary…</Text>
            </>
          ) : (
            <>
              <Sparkles size={17} color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Draft the summary</Text>
            </>
          )}
        </Btn>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  moonIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: HT.s50, alignItems: "center", justifyContent: "center" },
  sentDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: HT.success, alignItems: "center", justifyContent: "center" },
  chip: {
    borderWidth: 1.5,
    borderColor: HT.border,
    backgroundColor: HT.surface,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7
  },
  chipOn: { backgroundColor: HT.secondary, borderColor: HT.secondary },
  draftInput: {
    backgroundColor: HT.canvas,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 12,
    padding: 14,
    minHeight: 120,
    textAlignVertical: "top",
    fontFamily: FONT.regular,
    fontSize: 14.5,
    color: HT.text,
    lineHeight: 21
  }
});
