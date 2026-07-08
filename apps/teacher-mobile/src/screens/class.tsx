// Class tab — roster with attendance marking and per-child status.

import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Car, ChevronRight, Image as ImageIcon } from "lucide-react-native";
import { FONT, HT, Avatar, Card, Chip, demoMedia } from "@hatua/mobile-ui";
import { getTeacherMobile, type AttendanceStatus } from "@hatua/demo-data";
import type { TeacherNav, TeacherStore } from "../navigation";
import { TabHeader, TabScaffold } from "../chrome";

const data = getTeacherMobile();

const ATTENDANCE_ACTIONS: { key: AttendanceStatus; label: string }[] = [
  { key: "present", label: "Present" },
  { key: "late", label: "Late" },
  { key: "absent", label: "Absent" },
  { key: "picked_up", label: "Picked up" }
];

const STATUS_CHIP: Record<AttendanceStatus, { label: string; variant: "success" | "warning" | "danger" | "primary" | "secondary" }> = {
  present: { label: "Present", variant: "success" },
  late: { label: "Late", variant: "warning" },
  absent: { label: "Absent", variant: "danger" },
  picked_up: { label: "Picked up", variant: "secondary" },
  not_marked: { label: "Not marked", variant: "primary" }
};

export function ClassScreen({ nav, store }: { nav: TeacherNav; store: TeacherStore }) {
  const insets = useSafeAreaInsets();
  const marked = Object.values(store.attendance).filter((s) => s !== "not_marked").length;
  return (
    <TabScaffold active="class" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <TabHeader title={`${data.school.className} · ${marked}/${data.roster.length} marked`} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 28, gap: 12 }}>
        {data.roster.map((child) => {
          const status = store.attendance[child.id] ?? "not_marked";
          const chip = STATUS_CHIP[status];
          const zero = child.contentToday === 0;
          return (
            <Card key={child.id} onPress={() => nav.openChildDetail(child.id)} style={{ padding: 16 }}>
              <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
                <Avatar initial={child.initial} size={44} bg={HT.p100} fg={HT.primary} source={demoMedia(child.avatarKey)} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{child.name}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 3 }}>
                    <ImageIcon size={13} color={zero ? HT.warning : HT.text3} />
                    <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: zero ? HT.warning : HT.text3 }}>
                      {zero ? "No moments captured yet" : `${child.contentToday} item${child.contentToday === 1 ? "" : "s"} today`}
                    </Text>
                  </View>
                </View>
                <Chip variant={chip.variant} small>
                  {chip.label}
                </Chip>
                <ChevronRight size={18} color={HT.text3} />
              </View>
              {child.pickupNote ? (
                <View style={styles.pickupNote}>
                  <Car size={14} color={HT.warning} />
                  <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.warning }}>{child.pickupNote}</Text>
                </View>
              ) : null}
              <View style={{ flexDirection: "row", gap: 8, marginTop: 14 }}>
                {ATTENDANCE_ACTIONS.map((a) => {
                  const on = status === a.key;
                  return (
                    <Pressable
                      key={a.key}
                      onPress={() => store.setAttendance(child.id, a.key)}
                      style={[styles.attBtn, on ? styles.attBtnOn : null]}
                    >
                      <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: on ? "#fff" : HT.text2 }}>
                        {a.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Card>
          );
        })}
        <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, textAlign: "center", marginTop: 4 }}>
          Attendance is shared with {data.school.name}'s director in real time.
        </Text>
      </ScrollView>
    </TabScaffold>
  );
}

const styles = StyleSheet.create({
  pickupNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: HT.warningBg,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 12
  },
  attBtn: {
    flex: 1,
    height: 34,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: HT.border,
    backgroundColor: HT.surface,
    alignItems: "center",
    justifyContent: "center"
  },
  attBtnOn: {
    backgroundColor: HT.secondary,
    borderColor: HT.secondary
  }
});
