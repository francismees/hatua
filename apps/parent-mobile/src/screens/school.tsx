// School tab — Hub, Announcements, Schedule, Pickup, Family & Privacy, Guardian Invite, Audit (screens-school.jsx)

import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertTriangle,
  Calendar,
  Car,
  Check,
  CheckCircle,
  Edit2,
  History,
  Info,
  Lock,
  Megaphone,
  MoreVertical,
  Plus,
  School as SchoolIcon,
  Send,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  X,
  type LucideIcon
} from "lucide-react-native";
import { FONT, HT, SHADOW_CARD } from "../theme";
import type { AppState, Nav } from "../navigation";
import { Avatar, Btn, Card, Chip, Toggle } from "../ui";
import { BellButton, HatuaMark, NavHeader, TabScaffold } from "../chrome";
import { useParentApp } from "../child-context";
import { NotificationDetail } from "./inbox";
import { demoMedia } from "@hatua/mobile-ui";

// ─── School hub ───────────────────────────────────────────────────────────────
function SchoolHub({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const actions: { icon: LucideIcon; label: string; sub: string; iconBg: string; iconColor: string; screen: "announcements" | "schedule" | "family" | "pickup" }[] = [
    { icon: Megaphone, label: "Announcements", sub: "School updates & news", iconBg: HT.p50, iconColor: HT.primary, screen: "announcements" },
    { icon: Calendar, label: "Schedule", sub: "Term dates & events", iconBg: HT.s50, iconColor: HT.secondary, screen: "schedule" },
    { icon: Users, label: "Family & Permissions", sub: "Guardians & sharing", iconBg: HT.p50, iconColor: HT.primary, screen: "family" },
    { icon: Car, label: "Pickup Auth.", sub: "Pre-authorised contacts", iconBg: HT.s50, iconColor: HT.secondary, screen: "pickup" }
  ];
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={[styles.hubHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <HatuaMark size={32} radius={8} />
          <Text style={{ fontFamily: FONT.bold, fontSize: 20, color: HT.text, letterSpacing: -0.2 }}>School Hub</Text>
        </View>
        <BellButton badge />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16 }}>
        {/* School identity card */}
        <Card style={{ padding: 16, marginBottom: 12, flexDirection: "row", gap: 14, alignItems: "flex-start" }}>
          <View style={[styles.schoolIcon, { overflow: "hidden", padding: 0 }]}>
            {demoMedia(app.school.entranceKey) ? (
              <Image source={demoMedia(app.school.entranceKey)!} style={{ width: 54, height: 54 }} resizeMode="cover" />
            ) : (
              <SchoolIcon size={26} color={HT.secondary} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text, lineHeight: 20 }}>
              {app.school.name}
            </Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, marginTop: 4 }}>
              {`Class: ${app.school.classLabel}`}
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 5 }}>
              <Avatar initial="S" size={18} bg={HT.secondary} fg="#fff" source={demoMedia(app.school.teacherAvatarKey)} />
              <Text style={{ fontFamily: FONT.medium, fontSize: 13, color: HT.text2 }}>{`Teacher: ${app.school.teacher}`}</Text>
            </View>
          </View>
        </Card>
        {/* Safeguarding notice */}
        <View style={styles.safeNotice}>
          <ShieldCheck size={16} color={HT.text3} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3, lineHeight: 18, flex: 1 }}>
            Communication is visible to school director for safeguarding.
          </Text>
        </View>
        {/* Recent messages */}
        <Card style={{ padding: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>Recent Messages</Text>
            <Pressable onPress={() => nav.goInbox("home")}>
              <Text style={styles.linkText}>View All</Text>
            </Pressable>
          </View>
          <Pressable onPress={() => nav.goInbox("thread")} style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <View>
              <Avatar initial="S" size={40} bg={HT.p100} fg={HT.primary} source={demoMedia(app.school.teacherAvatarKey)} />
              <View style={styles.unreadDot} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 3 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>Ms. Sarah</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3 }}>10:42 AM</Text>
              </View>
              <Text numberOfLines={1} style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2 }}>
                Reminder: Tomorrow is we…
              </Text>
            </View>
          </Pressable>
          <Pressable onPress={() => nav.goInbox("thread")} style={styles.messageTeacherBtn}>
            <Edit2 size={16} color={HT.text2} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text2 }}>Message Teacher</Text>
          </Pressable>
        </Card>
        {/* Action cards grid */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 8 }}>
          {actions.map((a) => {
            const Icon = a.icon;
            return (
              <Card key={a.label} onPress={() => nav.goSchool(a.screen)} style={{ padding: 16, width: "48%", flexGrow: 1 }}>
                <View style={[styles.actionIcon, { backgroundColor: a.iconBg }]}>
                  <Icon size={22} color={a.iconColor} />
                </View>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{a.label}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 3 }}>{a.sub}</Text>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Announcements list ───────────────────────────────────────────────────────
function AnnouncementsList({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const items = app.schoolHub.announcements;
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Announcements" onBack={() => nav.goSchool("hub")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 10 }}>
        {items.map((a) => (
          <Card key={a.title} onPress={() => nav.goSchool("announcement-detail")} style={{ padding: 16, flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
            <View style={styles.announceIcon}>
              <Megaphone size={20} color={HT.primary} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, lineHeight: 18, flex: 1 }}>
                  {a.title}
                </Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3 }}>{a.date}</Text>
              </View>
              <Text numberOfLines={2} style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 19 }}>
                {a.preview}
              </Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Schedule ─────────────────────────────────────────────────────────────────
function Schedule({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const events = app.schoolHub.schedule;
  const eventIcon = (e: (typeof events)[number]): LucideIcon => {
    if (e.type === "fun") return Sun;
    if (e.type === "meeting") return Users;
    if (e.type === "holiday") return Lock;
    return e.title.startsWith("First day") ? Sparkles : Calendar;
  };
  const typeColor = { fun: HT.secondary, meeting: HT.primary, term: HT.success, holiday: HT.warning };
  const typeBg = { fun: HT.s50, meeting: HT.p50, term: HT.successBg, holiday: HT.warningBg };
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Schedule" onBack={() => nav.goSchool("hub")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <View style={styles.termBanner}>
          <Info size={16} color={HT.primary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.primary, lineHeight: 19, flex: 1 }}>
            {app.schoolHub.termLabel}
          </Text>
        </View>
        <View style={{ gap: 10 }}>
          {events.map((e) => {
            const Icon = eventIcon(e);
            const [d, m] = e.date.split(" ");
            return (
              <Card key={e.title} style={{ paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", gap: 12, alignItems: "center" }}>
                <View style={{ alignItems: "center", minWidth: 44 }}>
                  <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{d}</Text>
                  <Text style={{ fontFamily: FONT.medium, fontSize: 11, color: HT.text3 }}>{m}</Text>
                </View>
                <View style={{ width: 1, height: 36, backgroundColor: HT.border }} />
                <View style={[styles.eventIcon, { backgroundColor: typeBg[e.type] }]}>
                  <Icon size={18} color={typeColor[e.type]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{e.title}</Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 2 }}>{e.day}</Text>
                </View>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Pickup authorisations ────────────────────────────────────────────────────
function PickupAuth({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const contacts = app.schoolHub.pickupContacts;
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader
          title="Pickup Authorisations"
          onBack={() => nav.goSchool("hub")}
          right={
            <Pressable style={styles.addCircle} accessibilityLabel="Add pickup contact">
              <Plus size={18} color="#fff" />
            </Pressable>
          }
        />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <View style={styles.pickupBanner}>
          <ShieldCheck size={16} color={HT.secondary} style={{ marginTop: 1 }} />
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.s700, lineHeight: 19, flex: 1 }}>
            Only people on this list may collect Leo. The school gate team will verify photo ID.
          </Text>
        </View>
        <Text style={styles.subheading}>Authorised contacts</Text>
        <Card style={{ marginBottom: 16 }}>
          {contacts.map((c, i) => (
            <View
              key={c.name}
              style={[styles.contactRow, i < contacts.length - 1 ? styles.rowBorder : null]}
            >
              <Avatar initial={c.initial} size={44} bg={c.primary ? HT.secondary : HT.p100} fg={c.primary ? "#fff" : HT.primary} source={demoMedia(c.avatarKey)} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{c.name}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3 }}>
                  {c.role} · {c.relation}
                </Text>
              </View>
              <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
                <Chip variant={c.canPickup ? "secondary" : "primary"} small>
                  {c.canPickup ? "Can collect" : "View only"}
                </Chip>
                {!c.primary ? <MoreVertical size={18} color={HT.text3} /> : null}
              </View>
            </View>
          ))}
        </Card>
        <Btn variant="outline">
          <Plus size={18} color={HT.text2} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: HT.text2 }}>Add pickup contact</Text>
        </Btn>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Live pickup request ──────────────────────────────────────────────────────
function PickupRequest({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const [acked, setAcked] = useState(false);
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Pickup Request" onBack={() => nav.goInbox("home")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <View style={styles.liveBanner}>
          <AlertTriangle size={22} color={HT.warning} style={{ marginTop: 1 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.warning }}>Live pickup request</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, marginTop: 3 }}>
              The school gate requires your confirmation now.
            </Text>
          </View>
        </View>
        <Card style={{ padding: 18, marginBottom: 14 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text, marginBottom: 14 }}>
            Who is collecting Leo?
          </Text>
          <View style={{ flexDirection: "row", gap: 12, alignItems: "center", marginBottom: 14 }}>
            <Avatar initial={app.schoolHub.pickupRequest.contactInitial} size={48} bg={HT.t300} fg={HT.primary} />
            <View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{app.schoolHub.pickupRequest.contactName}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>
                {app.schoolHub.pickupRequest.contactRelation}
              </Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: HT.border, marginBottom: 14 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3 }}>Requested by</Text>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text }}>{app.schoolHub.pickupRequest.requestedBy}</Text>
            </View>
            <View>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3 }}>Time</Text>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text }}>{app.schoolHub.pickupRequest.time}</Text>
            </View>
          </View>
        </Card>
        {!acked ? (
          <View style={{ gap: 10 }}>
            <Btn variant="primary" onPress={() => setAcked(true)}>
              <Check size={18} color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: "#fff" }}>Confirm this pickup</Text>
            </Btn>
            <Btn variant="danger">
              <X size={18} color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: "#fff" }}>Deny — contact school</Text>
            </Btn>
          </View>
        ) : (
          <View style={styles.confirmBanner}>
            <CheckCircle size={24} color={HT.success} />
            <View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.success }}>Pickup confirmed</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, marginTop: 2 }}>
                The school gate has been notified.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Family & privacy ─────────────────────────────────────────────────────────
function FamilyPrivacy({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const [shareMilestones, setShareMilestones] = useState(true);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [shareUpdates, setShareUpdates] = useState(true);
  const guardians = app.schoolHub.guardians;
  const toggles = [
    { label: "Share Milestones", sub: "Allow extended family to see growth milestones", val: shareMilestones, set: setShareMilestones },
    { label: "School Photo Consent", sub: "Allow child to appear in group photos on other parents' feeds", val: photoConsent, set: setPhotoConsent },
    { label: "Share Daily Updates", sub: "Allow co-parents to receive push notifications", val: shareUpdates, set: setShareUpdates }
  ];
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Family & Privacy" onBack={() => nav.goSchool("hub")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <View style={styles.privacyBanner}>
          <Shield size={20} color={HT.primary} style={{ marginTop: 1 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.primary }}>Your Privacy is Protected</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text2, marginTop: 4, lineHeight: 19 }}>
              Hatua ensures your child's data is only visible to authorised family members and school staff for
              safeguarding purposes. We never share your data.
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text }}>Family Circle</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>
              Manage who can see Leo's updates
            </Text>
          </View>
          <Pressable onPress={() => nav.goSchool("guardian-invite")} style={styles.addPill}>
            <Plus size={14} color={HT.secondary} />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary }}>Add</Text>
          </Pressable>
        </View>
        <Card style={{ marginBottom: 16 }}>
          {guardians.map((g, i) => (
            <View key={g.name} style={[styles.contactRow, i < guardians.length - 1 ? styles.rowBorder : null]}>
              <Avatar initial={g.initial} size={44} bg={g.primary ? HT.secondary : HT.p100} fg={g.primary ? "#fff" : HT.primary} source={demoMedia(g.avatarKey)} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{g.name}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3 }}>{g.role}</Text>
              </View>
              {!g.primary ? <MoreVertical size={18} color={HT.text3} /> : null}
            </View>
          ))}
        </Card>
        <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.secondary, marginBottom: 12 }}>
          Permissions & Sharing
        </Text>
        <Card style={{ marginBottom: 16 }}>
          {toggles.map((t, i) => (
            <View key={t.label} style={[styles.contactRow, i < toggles.length - 1 ? styles.rowBorder : null]}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{t.label}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 3, lineHeight: 17 }}>
                  {t.sub}
                </Text>
              </View>
              <Toggle on={t.val} onChange={t.set} />
            </View>
          ))}
        </Card>
        <Pressable onPress={() => nav.goSchool("audit")} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 4 }}>
          <History size={16} color={HT.text2} />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text2 }}>View family audit log</Text>
        </Pressable>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Guardian invite ──────────────────────────────────────────────────────────
function GuardianInvite({ nav }: { nav: Nav }) {
  const insets = useSafeAreaInsets();
  const [rel, setRel] = useState("");
  const [caps, setCaps] = useState<{ view: boolean; msg: boolean; pickup: boolean }>({ view: true, msg: false, pickup: false });
  const relations = ["Father", "Grandfather", "Grandmother", "Co-parent", "Aunt", "Uncle", "Nanny", "Other"];
  const capabilities: { key: keyof typeof caps; label: string; sub: string }[] = [
    { key: "view", label: "View stories & milestones", sub: "Can see Leo's daily feed and growth" },
    { key: "msg", label: "Message teachers", sub: "Can send and receive teacher messages" },
    { key: "pickup", label: "Collect Leo", sub: "Appears on the pickup authorisation list" }
  ];
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Invite a Guardian" onBack={() => nav.goSchool("family")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text2, lineHeight: 22, marginBottom: 20 }}>
          The invitation link will be sent to their WhatsApp. They'll be able to view Leo's updates based on the
          permissions you set below.
        </Text>
        <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text, marginBottom: 8 }}>Relationship</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {relations.map((r) => (
            <Pressable
              key={r}
              onPress={() => setRel(r)}
              style={[
                styles.relPill,
                { backgroundColor: rel === r ? HT.primary : HT.surface },
                SHADOW_CARD
              ]}
            >
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: rel === r ? "#fff" : HT.text2 }}>{r}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.text, marginBottom: 10 }}>Capabilities</Text>
        <Card style={{ marginBottom: 20 }}>
          {capabilities.map((c, i) => (
            <View key={c.key} style={[styles.contactRow, i < capabilities.length - 1 ? styles.rowBorder : null]}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{c.label}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 3 }}>{c.sub}</Text>
              </View>
              <Toggle on={caps[c.key]} onChange={(v) => setCaps({ ...caps, [c.key]: v })} />
            </View>
          ))}
        </Card>
        <Btn variant="gradient">
          <Send size={17} color="#fff" />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 16, color: "#fff" }}>Send invitation via WhatsApp</Text>
        </Btn>
      </ScrollView>
    </TabScaffold>
  );
}

// ─── Family audit log ─────────────────────────────────────────────────────────
function AuditLog({ nav }: { nav: Nav }) {
  const app = useParentApp();
  const insets = useSafeAreaInsets();
  const auditPresentation: Record<string, { icon: LucideIcon; color: string }> = {
    invite: { icon: UserPlus, color: HT.secondary },
    accepted: { icon: Check, color: HT.success },
    permissions: { icon: Sliders, color: HT.primary },
    shared: { icon: Share2, color: HT.secondary }
  };
  const log = app.schoolHub.audit.map((entry) => ({ ...entry, ...auditPresentation[entry.iconKey] }));
  return (
    <TabScaffold active="school" nav={nav}>
      <View style={{ paddingTop: insets.top, backgroundColor: HT.surface }}>
        <NavHeader title="Family Audit Log" onBack={() => nav.goSchool("family")} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }}>
        <Text style={{ fontFamily: FONT.regular, fontSize: 13.5, color: HT.text2, lineHeight: 20, marginBottom: 14 }}>
          A full record of all family access changes, for your transparency and security.
        </Text>
        <View style={{ gap: 10 }}>
          {log.map((l) => {
            const Icon = l.icon;
            return (
              <View key={l.date} style={[styles.auditRow, SHADOW_CARD]}>
                <View style={styles.auditIcon}>
                  <Icon size={16} color={l.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text, lineHeight: 20 }}>{l.text}</Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: HT.text3, marginTop: 4 }}>{l.date}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </TabScaffold>
  );
}

export function SchoolScreen({ state, nav }: { state: AppState; nav: Nav }) {
  if (state.schoolScreen === "announcements") return <AnnouncementsList nav={nav} />;
  if (state.schoolScreen === "announcement-detail")
    return <NotificationDetail nav={nav} backTo={() => nav.goSchool("announcements")} />;
  if (state.schoolScreen === "schedule") return <Schedule nav={nav} />;
  if (state.schoolScreen === "pickup") return <PickupAuth nav={nav} />;
  if (state.schoolScreen === "pickup-request") return <PickupRequest nav={nav} />;
  if (state.schoolScreen === "family") return <FamilyPrivacy nav={nav} />;
  if (state.schoolScreen === "guardian-invite") return <GuardianInvite nav={nav} />;
  if (state.schoolScreen === "audit") return <AuditLog nav={nav} />;
  return <SchoolHub nav={nav} />;
}

const styles = StyleSheet.create({
  hubHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  schoolIcon: {
    width: 54,
    height: 54,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: HT.border,
    backgroundColor: HT.s50,
    alignItems: "center",
    justifyContent: "center"
  },
  safeNotice: {
    backgroundColor: HT.canvas,
    borderWidth: 1,
    borderColor: HT.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    marginBottom: 16
  },
  linkText: {
    fontFamily: FONT.semibold,
    fontSize: 13,
    color: HT.secondary
  },
  unreadDot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: HT.danger,
    borderWidth: 2,
    borderColor: "#fff"
  },
  messageTeacherBtn: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: HT.borderStrong,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  announceIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: HT.p50,
    alignItems: "center",
    justifyContent: "center"
  },
  termBanner: {
    backgroundColor: HT.p50,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start"
  },
  eventIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  addCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: HT.secondary,
    alignItems: "center",
    justifyContent: "center"
  },
  pickupBanner: {
    backgroundColor: HT.s50,
    borderWidth: 1,
    borderColor: HT.s100,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    flexDirection: "row",
    gap: 10
  },
  subheading: {
    fontFamily: FONT.bold,
    fontSize: 16,
    color: HT.text,
    marginBottom: 10
  },
  contactRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    gap: 12,
    alignItems: "center"
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: HT.border
  },
  liveBanner: {
    backgroundColor: HT.warningBg,
    borderWidth: 1.5,
    borderColor: HT.warning,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start"
  },
  confirmBanner: {
    backgroundColor: HT.successBg,
    borderWidth: 1,
    borderColor: HT.success,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "center"
  },
  privacyBanner: {
    backgroundColor: HT.p50,
    borderWidth: 1,
    borderColor: HT.p100,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start"
  },
  addPill: {
    backgroundColor: HT.s50,
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  relPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999
  },
  auditRow: {
    backgroundColor: HT.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start"
  },
  auditIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: HT.canvas,
    alignItems: "center",
    justifyContent: "center"
  }
});
