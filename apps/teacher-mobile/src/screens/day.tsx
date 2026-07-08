// Day tab (lesson plan spine). Vertical timeline of today's activities. Edit mode lets the
// teacher adjust time bands, rename, add and delete rows. Hand-over changes the lead
// teacher from a chosen row onward. Publish flips the plan to visible-to-parents and feeds
// the parent app's Today's Schedule strip through the live bus.

import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronDown, Minus, Plus, Trash2, UserCog } from "lucide-react-native";
import { FONT, HT, Btn, Card, Chip } from "@hatua/mobile-ui";
import { getTeacherMobile } from "@hatua/demo-data";
import type { LessonBlock } from "../store/types";
import type { TeacherNav, TeacherStore } from "../navigation";
import { TabHeader, TabScaffold } from "../chrome";

const data = getTeacherMobile();
const TEAM = [data.teacher.shortName, "Mr. Peter"];

function shiftTime(time: string, deltaMin: number): string {
  const [h, m] = time.split(":").map((n) => parseInt(n, 10));
  let total = (h * 60 + m + deltaMin + 24 * 60) % (24 * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}

function statusTone(status: LessonBlock["status"]): { chip: "success" | "secondary" | "primary"; label: string } {
  if (status === "done") return { chip: "success", label: "Done" };
  if (status === "current") return { chip: "secondary", label: "Now" };
  return { chip: "primary", label: "Upcoming" };
}

export function DayScreen({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const [editing, setEditing] = useState(false);
  const [handOverFor, setHandOverFor] = useState<string | null>(null);
  const plan = store.lessonPlan;

  return (
    <TabScaffold active="day" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title="Day plan" />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={styles.title}>{data.school.className}</Text>
            <Chip variant={plan.status === "published" ? "success" : "primary"} small>
              {plan.status === "published" ? "Visible to parents" : "Draft"}
            </Chip>
          </View>
          <Pressable onPress={() => setEditing((e) => !e)}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary }}>
              {editing ? "Done" : "Edit plan"}
            </Text>
          </Pressable>
        </View>

        <View style={{ gap: 10 }}>
          {plan.blocks.map((block) => {
            const tone = statusTone(block.status);
            return (
              <Card key={block.id} style={{ padding: 14 }}>
                <View style={{ flexDirection: "row", gap: 12 }}>
                  <View style={{ alignItems: "center", minWidth: 52 }}>
                    {editing ? (
                      <View style={{ alignItems: "center", gap: 4 }}>
                        <Pressable onPress={() => store.updateBlock(block.id, { time: shiftTime(block.time, -30) })} style={styles.stepper}>
                          <Minus size={12} color={HT.text2} />
                        </Pressable>
                        <Text style={{ fontFamily: FONT.bold, fontSize: 13, color: HT.text }}>{block.time}</Text>
                        <Pressable onPress={() => store.updateBlock(block.id, { time: shiftTime(block.time, 30) })} style={styles.stepper}>
                          <Plus size={12} color={HT.text2} />
                        </Pressable>
                      </View>
                    ) : (
                      <Text style={{ fontFamily: FONT.bold, fontSize: 14, color: HT.text2 }}>{block.time}</Text>
                    )}
                  </View>

                  <View style={{ flex: 1, opacity: block.status === "done" ? 0.6 : 1 }}>
                    {editing ? (
                      <TextInput
                        value={block.title}
                        onChangeText={(t) => store.updateBlock(block.id, { title: t })}
                        style={styles.titleInput}
                      />
                    ) : (
                      <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{block.title}</Text>
                    )}
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 1 }}>
                      {block.focus}
                    </Text>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 }}>
                      <UserCog size={13} color={HT.text3} />
                      <Pressable onPress={() => setHandOverFor(handOverFor === block.id ? null : block.id)}>
                        <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: HT.secondary }}>
                          {block.lead}
                          {" "}
                          <ChevronDown size={11} color={HT.secondary} />
                        </Text>
                      </Pressable>
                      {block.captured > 0 ? (
                        <Text style={{ fontFamily: FONT.regular, fontSize: 11.5, color: HT.text3 }}>
                          · {block.captured} captured
                        </Text>
                      ) : null}
                    </View>

                    {handOverFor === block.id ? (
                      <View style={styles.handOverSheet}>
                        <Text style={{ fontFamily: FONT.medium, fontSize: 11.5, color: HT.text3, marginBottom: 6 }}>
                          Change lead from here onward
                        </Text>
                        <View style={{ flexDirection: "row", gap: 8 }}>
                          {TEAM.map((member) => (
                            <Pressable
                              key={member}
                              onPress={() => {
                                store.handOver(block.id, member);
                                setHandOverFor(null);
                              }}
                              style={[styles.teamPill, block.lead === member ? styles.teamPillOn : null]}
                            >
                              <Text
                                style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: block.lead === member ? "#fff" : HT.text2 }}
                              >
                                {member}
                              </Text>
                            </Pressable>
                          ))}
                        </View>
                      </View>
                    ) : null}
                  </View>

                  <View style={{ alignItems: "flex-end", gap: 8 }}>
                    <Chip variant={tone.chip} small>
                      {tone.label}
                    </Chip>
                    {editing ? (
                      <Pressable onPress={() => store.deleteBlock(block.id)} style={{ padding: 4 }}>
                        <Trash2 size={15} color={HT.danger} />
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              </Card>
            );
          })}
        </View>

        {editing ? (
          <Btn
            variant="outline"
            style={{ marginTop: 12 }}
            onPress={() =>
              store.addBlock({
                id: `block-${plan.blocks.length + 1}-${plan.blocks.length}`,
                time: shiftTime(plan.blocks[plan.blocks.length - 1]?.time ?? "12:00", 30),
                title: "New activity",
                focus: "Tap to describe",
                lead: data.teacher.shortName,
                status: "upcoming",
                captured: 0
              })
            }
          >
            <Plus size={16} color={HT.text2} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text2 }}>Add activity</Text>
          </Btn>
        ) : null}

        <Btn
          variant={plan.status === "published" ? "outline" : "gradient"}
          style={{ marginTop: 16 }}
          onPress={store.publishPlan}
        >
          <Check size={17} color={plan.status === "published" ? HT.text2 : "#fff"} />
          <Text
            style={{
              fontFamily: FONT.semibold,
              fontSize: 15,
              color: plan.status === "published" ? HT.text2 : "#fff"
            }}
          >
            {plan.status === "published" ? "Re-publish plan to parents" : "Publish plan to parents"}
          </Text>
        </Btn>
      </ScrollView>
    </TabScaffold>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONT.bold, fontSize: 19, color: HT.text, letterSpacing: -0.2 },
  stepper: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  titleInput: {
    fontFamily: FONT.semibold,
    fontSize: 15,
    color: HT.text,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    paddingVertical: 2
  },
  handOverSheet: {
    marginTop: 10,
    backgroundColor: HT.canvas,
    borderRadius: 12,
    padding: 12
  },
  teamPill: {
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  teamPillOn: {
    backgroundColor: HT.secondary,
    borderColor: HT.secondary
  }
});
