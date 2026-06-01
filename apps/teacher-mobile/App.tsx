import { useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, Pressable, TextInput, View } from "react-native";
import { teacherMobileHome, teacherTabs, type TeacherTab } from "./src/teacher-data";

const colors = {
  primary: "#1E3C72",
  secondary: "#3B93B0",
  canvas: "#F8FAFC",
  card: "#FFFFFF",
  subtle: "#EEF5F8",
  warm: "#F7DBBC",
  border: "#D9E4EA",
  text: "#14233D",
  muted: "#4B5F7A",
  success: "#237A57",
  warning: "#B7791F",
  danger: "#B42318"
};

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" | "danger" }) {
  const toneStyle =
    tone === "success" ? styles.pillSuccess : tone === "warning" ? styles.pillWarning : tone === "danger" ? styles.pillDanger : styles.pillNeutral;
  const textStyle =
    tone === "success" ? styles.pillSuccessText : tone === "warning" ? styles.pillWarningText : tone === "danger" ? styles.pillDangerText : styles.pillNeutralText;

  return (
    <View style={[styles.pill, toneStyle]}>
      <Text style={[styles.pillText, textStyle]}>{children}</Text>
    </View>
  );
}

function TodayScreen() {
  const current = teacherMobileHome.activities.find((activity) => activity.status === "current");

  return (
    <View style={styles.stack}>
      <View style={styles.metricRow}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{teacherMobileHome.attendanceMarked}/{teacherMobileHome.rosterCount}</Text>
          <Text style={styles.metricLabel}>Attendance</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{teacherMobileHome.offlineItems}</Text>
          <Text style={styles.metricLabel}>Offline items</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{teacherMobileHome.publishedToday}</Text>
          <Text style={styles.metricLabel}>Published</Text>
        </View>
      </View>

      {current ? (
        <View style={styles.card}>
          <Pill tone="warning">Current activity</Pill>
          <Text style={styles.time}>{current.time}</Text>
          <Text style={styles.cardTitle}>{current.title}</Text>
          <Text style={styles.body}>{current.focus}</Text>
          <View style={styles.promptBox}>
            <Text style={styles.promptText}>{current.capturePrompt}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fast capture modes</Text>
        <View style={styles.actionGrid}>
          {["Photo", "Text", "Work scan", "Voice note"].map((mode) => (
            <Pressable key={mode} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>{mode}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

function CaptureScreen() {
  return (
    <View style={styles.stack}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>New observation</Text>
        <Text style={styles.body}>This local-first form represents the mobile capture queue. Supabase sync comes after project credentials are connected.</Text>
        <Text style={styles.inputLabel}>Children</Text>
        <View style={styles.permissionGrid}>
          {teacherMobileHome.roster.map((child) => (
            <Pill key={child.id} tone="success">{child.name}</Pill>
          ))}
        </View>
        <Text style={styles.inputLabel}>Observation title</Text>
        <TextInput placeholder="Aisha counted independently" placeholderTextColor="#6B7C93" style={styles.input} />
        <Text style={styles.inputLabel}>Teacher note</Text>
        <TextInput
          multiline
          placeholder="What happened, what the child tried, and why it matters."
          placeholderTextColor="#6B7C93"
          style={[styles.input, styles.textArea]}
        />
        <View style={styles.boundary}>
          <Text style={styles.boundaryText}>Sensitive health, incident, and pickup updates must use direct message, not parent Feed.</Text>
        </View>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Save to local queue</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ClassScreen() {
  return (
    <View style={styles.stack}>
      {teacherMobileHome.roster.map((child) => (
        <View key={child.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>{child.name}</Text>
              <Text style={styles.meta}>{child.guardians.join(", ")}</Text>
            </View>
            <Pill tone={child.attendance === "present" ? "success" : "warning"}>{child.attendance}</Pill>
          </View>
          <View style={styles.permissionGrid}>
            <Pill>{child.contentToday} content today</Pill>
            <Pill tone={child.pickupStatus === "standard" ? "success" : "warning"}>pickup {child.pickupStatus}</Pill>
          </View>
          <View style={styles.actionGrid}>
            {["Present", "Late", "Absent", "Picked up"].map((status) => (
              <Pressable key={status} style={styles.secondaryButton}>
                <Text style={styles.secondaryButtonText}>{status}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function QueueScreen() {
  return (
    <View style={styles.stack}>
      {teacherMobileHome.queue.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.time}>{item.capturedAt}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
            <Pill tone={item.syncStatus === "synced" ? "success" : "warning"}>{item.syncStatus.replaceAll("_", " ")}</Pill>
          </View>
          <Text style={styles.body}>{item.note}</Text>
          <View style={styles.permissionGrid}>
            <Pill>{item.childNames.join(", ")}</Pill>
            <Pill>{item.category}</Pill>
            <Pill tone={item.track === "direct_message" ? "danger" : "neutral"}>{item.track.replaceAll("_", " ")}</Pill>
          </View>
        </View>
      ))}
    </View>
  );
}

function CurrentTab({ activeTab }: { activeTab: TeacherTab }) {
  if (activeTab === "capture") return <CaptureScreen />;
  if (activeTab === "class") return <ClassScreen />;
  if (activeTab === "queue") return <QueueScreen />;
  return <TodayScreen />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TeacherTab>("today");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>Hatua Teacher</Text>
        <Text style={styles.greeting}>{teacherMobileHome.className} · Today</Text>
        <Text style={styles.childLine}>{teacherMobileHome.teacherName} · {teacherMobileHome.schoolName}</Text>
        <View style={styles.headerRow}>
          <Pill tone="success">{teacherMobileHome.syncSummary}</Pill>
        </View>
      </View>

      <View style={styles.tabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabContent}>
          {teacherTabs.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <Pressable key={tab.id} onPress={() => setActiveTab(tab.id)} style={[styles.tab, selected ? styles.activeTab : null]}>
                <Text style={[styles.tabText, selected ? styles.activeTabText : null]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        <CurrentTab activeTab={activeTab} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingBottom: 22,
    paddingTop: 18
  },
  logo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700"
  },
  greeting: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 18
  },
  childLine: {
    color: "#DDEAF0",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6
  },
  headerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16
  },
  tabs: {
    backgroundColor: colors.card,
    borderBottomColor: colors.border,
    borderBottomWidth: 1
  },
  tabContent: {
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  tab: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9
  },
  activeTab: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  tabText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700"
  },
  activeTabText: {
    color: "#FFFFFF"
  },
  content: {
    flex: 1
  },
  contentInner: {
    padding: 16,
    paddingBottom: 32
  },
  stack: {
    gap: 14
  },
  metricRow: {
    flexDirection: "row",
    gap: 10
  },
  metric: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    padding: 12
  },
  metricValue: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: "800"
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  cardHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between"
  },
  time: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 5
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 24
  },
  body: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 8
  },
  promptBox: {
    backgroundColor: colors.subtle,
    borderRadius: 8,
    marginTop: 14,
    padding: 14
  },
  promptText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 21
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: 14,
    padding: 14
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700"
  },
  secondaryButton: {
    borderColor: colors.primary,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700"
  },
  inputLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 16
  },
  input: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 14,
    marginTop: 8,
    padding: 12
  },
  textArea: {
    minHeight: 112,
    textAlignVertical: "top"
  },
  permissionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14
  },
  boundary: {
    backgroundColor: colors.warm,
    borderRadius: 8,
    marginTop: 14,
    padding: 14
  },
  boundaryText: {
    color: "#7A4A0C",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 20
  },
  pill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  pillText: {
    fontSize: 11,
    fontWeight: "700"
  },
  pillNeutral: {
    backgroundColor: colors.subtle,
    borderColor: colors.border
  },
  pillNeutralText: {
    color: colors.primary
  },
  pillSuccess: {
    backgroundColor: "#E7F4EE",
    borderColor: "#B9E2D0"
  },
  pillSuccessText: {
    color: colors.success
  },
  pillWarning: {
    backgroundColor: colors.warm,
    borderColor: "#E9BD86"
  },
  pillWarningText: {
    color: "#7A4A0C"
  },
  pillDanger: {
    backgroundColor: "#FDECEC",
    borderColor: "#F4B8B8"
  },
  pillDangerText: {
    color: colors.danger
  }
});
