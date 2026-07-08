// Sensitive communication composers (incident, health, pickup, call). All four are private
// to the guardian by design: nothing here can reach the parent Feed. Rendered as a full-screen
// overlay driven by nav state. Filing an incident, logging a health concern, and authorising a
// pickup all flow through the store (and out over the live bus to the parent app and director).

import { useState } from "react";
import { Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertTriangle,
  Check,
  HeartPulse,
  Phone,
  ShieldAlert,
  X,
  type LucideIcon
} from "lucide-react-native";
import { FONT, HT, Avatar, Btn, Chip, demoMedia } from "@hatua/mobile-ui";
import { getTeacherMobile } from "@hatua/demo-data";
import type { ComposerKind, TeacherNav, TeacherStore } from "../navigation";

const data = getTeacherMobile();

const KIND_META: Record<ComposerKind, { title: string; icon: LucideIcon; tone: string; toneBg: string }> = {
  incident: { title: "Report an incident", icon: AlertTriangle, tone: HT.danger, toneBg: HT.dangerBg },
  health: { title: "Log a health concern", icon: HeartPulse, tone: HT.warning, toneBg: HT.warningBg },
  pickup: { title: "Pickup arrangement", icon: ShieldAlert, tone: HT.secondary, toneBg: HT.s50 },
  call: { title: "Call a guardian", icon: Phone, tone: HT.primary, toneBg: HT.p50 }
};

const INCIDENT_CATEGORIES = ["Scrape or graze", "Bump or fall", "Bite", "Behaviour", "Other"];
const INCIDENT_ACTIONS = ["First aid given", "Area cleaned", "Plaster applied", "Comforted", "Monitored", "Rested"];
const RELATIONSHIPS = ["Parent", "Grandparent", "Aunt or uncle", "Approved adult"];

// Deterministic demo phone number per guardian so the dialer has something to open.
function demoPhone(name: string): string {
  const n = 100 + (name.length * 37) % 900;
  return `+255 754 ${n} ${(n * 3) % 900}`;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

function ChipRow<T extends string>({
  options,
  selected,
  onToggle,
  multi
}: {
  options: readonly T[];
  selected: T[];
  onToggle: (value: T) => void;
  multi?: boolean;
}) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <Pressable key={opt} onPress={() => onToggle(opt)} style={[styles.chip, on ? styles.chipOn : null]}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: on ? "#fff" : HT.text2 }}>{opt}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Input(props: React.ComponentProps<typeof TextInput> & { multiline?: boolean }) {
  return (
    <TextInput
      placeholderTextColor={HT.text3}
      {...props}
      style={[styles.input, props.multiline ? { minHeight: 88, textAlignVertical: "top" } : null]}
    />
  );
}

// ─── Incident ─────────────────────────────────────────────────────────────────
function IncidentForm({
  childId,
  childName,
  store,
  onDone
}: {
  childId: string;
  childName: string;
  store: TeacherStore;
  onDone: () => void;
}) {
  const [category, setCategory] = useState("Scrape or graze");
  const [detail, setDetail] = useState("");
  const [whenLabel, setWhenLabel] = useState("Today, 11:32");
  const [bodyArea, setBodyArea] = useState("");
  const [actions, setActions] = useState<string[]>(["First aid given", "Comforted"]);
  const [currentState, setCurrentState] = useState("Settled and comfortable, back in play.");
  const [ackRequired, setAckRequired] = useState(true);

  const ready = detail.trim().length > 0;

  return (
    <>
      <Field label="What happened">
        <ChipRow options={INCIDENT_CATEGORIES} selected={[category]} onToggle={setCategory} />
      </Field>
      <Field label="Describe it in your words">
        <Input
          value={detail}
          onChangeText={setDetail}
          placeholder="A short, factual note for the guardian"
          multiline
        />
      </Field>
      <Field label="When">
        <Input value={whenLabel} onChangeText={setWhenLabel} />
      </Field>
      <Field label="Body area (if there was an injury)">
        <Input value={bodyArea} onChangeText={setBodyArea} placeholder="Optional, e.g. left knee" />
      </Field>
      <Field label="What you did">
        <ChipRow
          options={INCIDENT_ACTIONS}
          selected={actions}
          multi
          onToggle={(a) => setActions((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]))}
        />
      </Field>
      <Field label="How they are now">
        <Input value={currentState} onChangeText={setCurrentState} multiline />
      </Field>

      <Pressable onPress={() => setAckRequired((v) => !v)} style={styles.toggleRow}>
        <View style={[styles.toggle, ackRequired ? styles.toggleOn : null]}>
          {ackRequired ? <Check size={13} color="#fff" /> : null}
        </View>
        <Text style={{ fontFamily: FONT.medium, fontSize: 13.5, color: HT.text2, flex: 1 }}>
          Require the guardian to acknowledge they have read this
        </Text>
      </Pressable>

      <Btn
        variant="gradient"
        style={{ marginTop: 8, opacity: ready ? 1 : 0.5 }}
        onPress={() => {
          if (!ready) return;
          store.fileIncident({
            incidentId: `inc-${Date.now().toString(36)}`,
            childId,
            childName,
            category,
            detail: detail.trim(),
            whenLabel,
            bodyArea: bodyArea.trim() || undefined,
            actions,
            currentState: currentState.trim(),
            ackRequired,
            filedAt: Date.now()
          });
          onDone();
        }}
      >
        <ShieldAlert size={17} color="#fff" />
        <Text style={styles.confirmText}>File and notify {childName.split(" ")[0]}'s guardian</Text>
      </Btn>
    </>
  );
}

// ─── Health ───────────────────────────────────────────────────────────────────
function HealthForm({
  childId,
  childName,
  store,
  onDone
}: {
  childId: string;
  childName: string;
  store: TeacherStore;
  onDone: () => void;
}) {
  const [symptoms, setSymptoms] = useState("");
  const [temperature, setTemperature] = useState("");
  const [actionTaken, setActionTaken] = useState("Offered water and a quiet rest.");
  const [guidance, setGuidance] = useState("Please keep an eye on this at home this evening.");
  const ready = symptoms.trim().length > 0;

  return (
    <>
      <Field label="What you have noticed">
        <Input value={symptoms} onChangeText={setSymptoms} placeholder="e.g. warm forehead, low energy after lunch" multiline />
      </Field>
      <Field label="Temperature (if taken)">
        <Input value={temperature} onChangeText={setTemperature} placeholder="Optional, e.g. 37.4 C" />
      </Field>
      <Field label="What you did">
        <Input value={actionTaken} onChangeText={setActionTaken} multiline />
      </Field>
      <Field label="Guidance for the guardian">
        <Input value={guidance} onChangeText={setGuidance} multiline />
      </Field>
      <Btn
        variant="gradient"
        style={{ marginTop: 8, opacity: ready ? 1 : 0.5 }}
        onPress={() => {
          if (!ready) return;
          store.logHealth({
            id: `health-${Date.now().toString(36)}`,
            childId,
            childName,
            symptoms: symptoms.trim(),
            temperature: temperature.trim() || undefined,
            actionTaken: actionTaken.trim(),
            guidance: guidance.trim(),
            ts: Date.now()
          });
          onDone();
        }}
      >
        <HeartPulse size={17} color="#fff" />
        <Text style={styles.confirmText}>Log and notify {childName.split(" ")[0]}'s guardian</Text>
      </Btn>
    </>
  );
}

// ─── Pickup ───────────────────────────────────────────────────────────────────
function PickupForm({
  childId,
  childName,
  store,
  onDone
}: {
  childId: string;
  childName: string;
  store: TeacherStore;
  onDone: () => void;
}) {
  const [person, setPerson] = useState("");
  const [relationship, setRelationship] = useState("Approved adult");
  const [window, setWindow] = useState("Today, 3:00 to 4:00 PM");
  const ready = person.trim().length > 0;

  return (
    <>
      <Field label="Who is collecting">
        <Input value={person} onChangeText={setPerson} placeholder="Full name of the adult collecting" />
      </Field>
      <Field label="Relationship to the child">
        <ChipRow options={RELATIONSHIPS} selected={[relationship]} onToggle={setRelationship} />
      </Field>
      <Field label="Collection window">
        <Input value={window} onChangeText={setWindow} />
      </Field>
      <Btn
        variant="gradient"
        style={{ marginTop: 8, opacity: ready ? 1 : 0.5 }}
        onPress={() => {
          if (!ready) return;
          store.authorizePickup({
            id: `pickup-${Date.now().toString(36)}`,
            childId,
            childName,
            person: person.trim(),
            relationship,
            window,
            adHoc: true,
            ts: Date.now()
          });
          onDone();
        }}
      >
        <Check size={17} color="#fff" />
        <Text style={styles.confirmText}>Authorise this pickup</Text>
      </Btn>
    </>
  );
}

// ─── Call ─────────────────────────────────────────────────────────────────────
function CallForm({ guardians }: { guardians: string[] }) {
  return (
    <View style={{ gap: 12 }}>
      {guardians.map((g) => {
        const phone = demoPhone(g);
        return (
          <View key={g} style={styles.callRow}>
            <Avatar initial={g[0]} size={42} bg={HT.p100} fg={HT.primary} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text }}>{g}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3 }}>{phone}</Text>
            </View>
            <Pressable
              onPress={() => Linking.openURL(`tel:${phone.replace(/\s/g, "")}`)}
              style={styles.callBtn}
              accessibilityLabel={`Call ${g}`}
            >
              <Phone size={17} color="#fff" />
            </Pressable>
          </View>
        );
      })}
      <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, textAlign: "center", marginTop: 4 }}>
        Calls are placed through your own phone. Hatua does not record the call.
      </Text>
    </View>
  );
}

// ─── Overlay shell ──────────────────────────────────────────────────────────────
export function ComposerOverlay({
  kind,
  childId,
  nav,
  store
}: {
  kind: ComposerKind;
  childId: string;
  nav: TeacherNav;
  store: TeacherStore;
}) {
  const insets = useSafeAreaInsets();
  const [confirmed, setConfirmed] = useState(false);
  const child = data.roster.find((c) => c.id === childId) ?? data.roster[0];
  const meta = KIND_META[kind];
  const HeaderIcon = meta.icon;

  const done = () => setConfirmed(true);

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
          <View style={[styles.headerIcon, { backgroundColor: meta.toneBg }]}>
            <HeaderIcon size={18} color={meta.tone} />
          </View>
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text }}>{meta.title}</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.secondary }}>{child.name}</Text>
          </View>
        </View>
        <Pressable onPress={nav.closeComposer} accessibilityLabel="Close" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>

      {kind !== "call" ? (
        <View style={styles.privacyBanner}>
          <ShieldAlert size={15} color={HT.s700} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.s700, flex: 1, lineHeight: 17 }}>
            This goes privately to {child.firstName}'s guardian and your director. It never appears in the Feed.
          </Text>
        </View>
      ) : null}

      {confirmed ? (
        <View style={styles.confirmedWrap}>
          <View style={styles.confirmedCircle}>
            <Check size={34} color="#fff" />
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.text, marginTop: 16 }}>
            {kind === "incident" ? "Incident filed" : kind === "health" ? "Health concern logged" : "Pickup authorised"}
          </Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text3, textAlign: "center", marginTop: 6, lineHeight: 21 }}>
            {child.firstName}'s guardian has been notified privately. You can see the status on the child's card.
          </Text>
          <Btn variant="outline" style={{ marginTop: 24 }} onPress={nav.closeComposer}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2 }}>Done</Text>
          </Btn>
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 28 }}>
          {kind === "incident" ? <IncidentForm childId={child.id} childName={child.name} store={store} onDone={done} /> : null}
          {kind === "health" ? <HealthForm childId={child.id} childName={child.name} store={store} onDone={done} /> : null}
          {kind === "pickup" ? <PickupForm childId={child.id} childName={child.name} store={store} onDone={done} /> : null}
          {kind === "call" ? <CallForm guardians={child.guardians} /> : null}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: HT.canvas },
  header: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  headerIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  closeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: HT.p50, alignItems: "center", justifyContent: "center" },
  privacyBanner: {
    backgroundColor: HT.s50,
    borderBottomWidth: 1,
    borderBottomColor: HT.s100,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 8,
    alignItems: "center"
  },
  label: { fontFamily: FONT.semibold, fontSize: 13.5, color: HT.text, marginBottom: 8 },
  input: {
    backgroundColor: HT.surface,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontFamily: FONT.regular,
    fontSize: 15,
    color: HT.text
  },
  chip: {
    borderWidth: 1.5,
    borderColor: HT.border,
    backgroundColor: HT.surface,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  chipOn: { backgroundColor: HT.secondary, borderColor: HT.secondary },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8, marginTop: 4 },
  toggle: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: HT.border,
    alignItems: "center",
    justifyContent: "center"
  },
  toggleOn: { backgroundColor: HT.secondary, borderColor: HT.secondary },
  confirmText: { fontFamily: FONT.semibold, fontSize: 15, color: "#fff" },
  callRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: HT.surface,
    borderWidth: 1,
    borderColor: HT.border,
    borderRadius: 14,
    padding: 12
  },
  callBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: HT.success, alignItems: "center", justifyContent: "center" },
  confirmedWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
  confirmedCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: HT.success, alignItems: "center", justifyContent: "center" }
});
