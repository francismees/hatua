import { useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, Pressable, View } from "react-native";
import { parentHome, parentTabs, type ParentTab } from "./src/parent-data";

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
  warning: "#B7791F"
};

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" }) {
  const toneStyle = tone === "success" ? styles.pillSuccess : tone === "warning" ? styles.pillWarning : styles.pillNeutral;
  return (
    <View style={[styles.pill, toneStyle]}>
      <Text style={[styles.pillText, tone === "success" ? styles.pillSuccessText : tone === "warning" ? styles.pillWarningText : styles.pillNeutralText]}>
        {children}
      </Text>
    </View>
  );
}

function FeedScreen() {
  return (
    <View style={styles.stack}>
      {parentHome.feed.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.time}>{item.time}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
            <Pill tone={item.tone === "celebration" ? "success" : "neutral"}>{item.category}</Pill>
          </View>
          <Text style={styles.body}>{item.body}</Text>
          <Text style={styles.meta}>Captured by {item.source}</Text>
        </View>
      ))}
    </View>
  );
}

function SchoolScreen() {
  return (
    <View style={styles.stack}>
      {parentHome.school.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.meta}>{item.label}</Text>
          <Text style={styles.cardTitle}>{item.value}</Text>
          <Text style={styles.body}>{item.detail}</Text>
        </View>
      ))}
    </View>
  );
}

function MessagesScreen() {
  return (
    <View style={styles.stack}>
      {parentHome.messages.map((message) => (
        <View key={message.id} style={[styles.card, message.unread ? styles.unreadCard : null]}>
          <View style={styles.cardHeader}>
            <Text style={styles.meta}>{message.from}</Text>
            {message.unread ? <Pill tone="warning">Unread</Pill> : null}
          </View>
          <Text style={styles.cardTitle}>{message.subject}</Text>
          <Text style={styles.body}>{message.body}</Text>
        </View>
      ))}
    </View>
  );
}

function FamilyScreen() {
  return (
    <View style={styles.stack}>
      {parentHome.family.map((guardian) => (
        <View key={guardian.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>{guardian.name}</Text>
              <Text style={styles.meta}>{guardian.role}</Text>
            </View>
            <Pill>{guardian.permissions.length} permissions</Pill>
          </View>
          <View style={styles.permissionGrid}>
            {guardian.permissions.map((permission) => (
              <Pill key={permission} tone="success">
                {permission}
              </Pill>
            ))}
          </View>
        </View>
      ))}
      <View style={styles.boundary}>
        <Text style={styles.boundaryText}>Guardian permissions stay family-controlled. Schools can see only operational context needed for care and safeguarding.</Text>
      </View>
    </View>
  );
}

function SubscriptionScreen() {
  return (
    <View style={styles.stack}>
      <View style={styles.card}>
        <Text style={styles.meta}>Full-access trial</Text>
        <Text style={styles.heroNumber}>{parentHome.trialDaysRemaining} days</Text>
        <Text style={styles.body}>Parents can use Feed, School, Messages, and Family before Hatua asks for payment.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.meta}>Hatua subscription</Text>
        <Text style={styles.cardTitle}>{parentHome.subscriptionAmount}</Text>
        <Text style={styles.body}>Next billing date: {parentHome.nextBillingDate}. This is Hatua billing only, never school tuition.</Text>
      </View>
      <Pressable style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Choose mobile money method</Text>
      </Pressable>
    </View>
  );
}

function CurrentTab({ activeTab }: { activeTab: ParentTab }) {
  if (activeTab === "school") return <SchoolScreen />;
  if (activeTab === "messages") return <MessagesScreen />;
  if (activeTab === "family") return <FamilyScreen />;
  if (activeTab === "subscription") return <SubscriptionScreen />;
  return <FeedScreen />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ParentTab>("feed");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>Hatua</Text>
        <Text style={styles.greeting}>Good afternoon, {parentHome.guardianName}</Text>
        <Text style={styles.childLine}>{parentHome.childName} · {parentHome.schoolName} · {parentHome.className}</Text>
        <View style={styles.headerRow}>
          <Pill tone="success">Trial active</Pill>
          <Pill>Invite {parentHome.inviteCode}</Pill>
        </View>
      </View>

      <View style={styles.tabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabContent}>
          {parentTabs.map((tab) => {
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
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  unreadCard: {
    borderColor: colors.warning,
    backgroundColor: "#FFFBF5"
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
    marginTop: 12,
    textTransform: "uppercase"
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
  permissionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14
  },
  boundary: {
    backgroundColor: colors.subtle,
    borderRadius: 8,
    padding: 14
  },
  boundaryText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 20
  },
  heroNumber: {
    color: colors.primary,
    fontSize: 42,
    fontWeight: "800",
    marginTop: 8
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 14
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700"
  }
});
