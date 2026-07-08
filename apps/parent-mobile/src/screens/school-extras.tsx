// School tab additions: pinned action items (B5), the guardian permission matrix with
// relationship templates and co-parent notifications (B7), and the pickup completeness pieces
// (ad-hoc same-day authorisation with a mandatory photo, plus the ordered emergency-contact
// hierarchy) (B8). Kept out of school.tsx so each screen edit stays small.

import { useState } from "react";
import { Image as RNImage, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  CheckCircle,
  ChevronRight,
  Clock,
  FileSignature,
  Phone,
  ShieldAlert,
  X
} from "lucide-react-native";
import { FONT, HT } from "../theme";
import { Avatar, Btn, Card, Chip, Toggle } from "../ui";
import {
  getEmergencyContacts,
  getPermissionMatrix,
  getPermissionSlip,
  relationshipTemplates,
  type GuardianPermissions,
  type PermScope
} from "@hatua/demo-data";
import { useActiveChild, useParentApp } from "../child-context";
import { useParentStore } from "../store";

// ─── B5: Pinned action items ─────────────────────────────────────────────────────
export function PinnedItems() {
  const childId = useActiveChild();
  const app = useParentApp();
  const store = useParentStore();
  const [ackId, setAckId] = useState<string | null>(null);
  const [signOpen, setSignOpen] = useState(false);

  const incidents = store.pendingIncidents(childId);
  const slip = getPermissionSlip();
  const slipSigned = !!store.state.signedSlips[slip.id];
  const activeIncident = incidents.find((i) => i.incidentId === ackId) ?? null;

  if (incidents.length === 0 && slipSigned) return null;

  return (
    <View style={{ marginBottom: 12 }}>
      {incidents.map((inc) => (
        <Pressable key={inc.incidentId} onPress={() => setAckId(inc.incidentId)} style={[styles.pinned, styles.pinnedIncident]}>
          <View style={styles.pinnedIcon}>
            <ShieldAlert size={18} color={HT.danger} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pinnedLabel}>Needs your acknowledgement</Text>
            <Text style={styles.pinnedTitle}>Incident: {inc.category} for {inc.childName.split(" ")[0]}</Text>
            <Text style={styles.pinnedSub}>Tap to review and confirm you have read it</Text>
          </View>
          <ChevronRight size={18} color={HT.text3} />
        </Pressable>
      ))}

      {!slipSigned ? (
        <Pressable onPress={() => setSignOpen(true)} style={[styles.pinned, styles.pinnedSlip]}>
          <View style={[styles.pinnedIcon, { backgroundColor: HT.warningBg }]}>
            <FileSignature size={18} color={HT.warning} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pinnedLabel}>Permission slip</Text>
            <Text style={styles.pinnedTitle}>{slip.title}</Text>
            <Text style={styles.pinnedSub}>{slip.dueLabel}</Text>
          </View>
          <ChevronRight size={18} color={HT.text3} />
        </Pressable>
      ) : null}

      {activeIncident ? (
        <IncidentAckOverlay
          title={activeIncident.category}
          childName={activeIncident.childName}
          detail={activeIncident.detail}
          whenLabel={activeIncident.whenLabel}
          onClose={() => setAckId(null)}
          onAck={() => {
            store.acknowledgeIncident(activeIncident.incidentId, app.parent.name);
            setAckId(null);
          }}
        />
      ) : null}

      {signOpen ? (
        <SlipSignOverlay
          onClose={() => setSignOpen(false)}
          onSign={() => {
            store.signSlip(slip.id);
            setSignOpen(false);
          }}
        />
      ) : null}
    </View>
  );
}

function IncidentAckOverlay({
  title,
  childName,
  detail,
  whenLabel,
  onAck,
  onClose
}: {
  title: string;
  childName: string;
  detail: string;
  whenLabel: string;
  onAck: () => void;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.overlay}>
      <View style={[styles.sheetHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
          <View style={[styles.pinnedIcon, { backgroundColor: HT.dangerBg }]}>
            <ShieldAlert size={18} color={HT.danger} />
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text }}>Incident report</Text>
        </View>
        <Pressable onPress={onClose} accessibilityLabel="Close" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 24 }}>
        <Chip variant="danger" small>{title}</Chip>
        <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: HT.text, marginTop: 10 }}>{childName}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 }}>{whenLabel}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, marginTop: 14, lineHeight: 23 }}>{detail}</Text>
        <View style={styles.reassure}>
          <Check size={15} color={HT.success} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 13, color: HT.text2, flex: 1, lineHeight: 19 }}>
            Your teacher has already given first aid. Acknowledging lets them know you have seen this.
          </Text>
        </View>
        <Btn variant="gradient" style={{ marginTop: 20 }} onPress={onAck}>
          <Check size={17} color="#fff" />
          <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>I acknowledge I have read this</Text>
        </Btn>
      </ScrollView>
    </View>
  );
}

function SlipSignOverlay({ onSign, onClose }: { onSign: () => void; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const slip = getPermissionSlip();
  const [signed, setSigned] = useState(false);
  return (
    <View style={styles.overlay}>
      <View style={[styles.sheetHeader, { paddingTop: insets.top + 8 }]}>
        <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: HT.text, flex: 1 }}>Permission slip</Text>
        <Pressable onPress={onClose} accessibilityLabel="Close" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>
      {signed ? (
        <View style={styles.confirmWrap}>
          <View style={styles.confirmCircle}>
            <Check size={34} color="#fff" />
          </View>
          <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.text, marginTop: 16 }}>Consent signed</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: HT.text3, textAlign: "center", marginTop: 6, lineHeight: 21 }}>
            Thank you. The school has your consent and this is recorded in your family audit log.
          </Text>
          <Btn variant="outline" style={{ marginTop: 24 }} onPress={onSign}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2 }}>Done</Text>
          </Btn>
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 24 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 19, color: HT.text }}>{slip.title}</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.warning, marginTop: 4 }}>{slip.dueLabel}</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: HT.text2, marginTop: 14, lineHeight: 23 }}>{slip.body}</Text>
          <Btn variant="gradient" style={{ marginTop: 22 }} onPress={() => setSigned(true)}>
            <FileSignature size={17} color="#fff" />
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Tap to sign consent</Text>
          </Btn>
        </ScrollView>
      )}
    </View>
  );
}

// ─── B7: Permission matrix ────────────────────────────────────────────────────────
const SCOPE_LABEL: Record<PermScope, string> = {
  visibility: "What they can see",
  capabilities: "What they can do",
  authority: "Family authority"
};

export function PermissionMatrix() {
  const matrix = getPermissionMatrix();
  const store = useParentStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const guardian = matrix.guardians.find((g) => g.guardianId === openId) ?? null;

  return (
    <>
      {store.state.coParentNotice ? (
        <View style={styles.coParent}>
          <AlertTriangle size={15} color={HT.primary} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.text2, flex: 1, lineHeight: 17 }}>
            {store.state.coParentNotice}
          </Text>
          <Pressable onPress={store.clearCoParentNotice} accessibilityLabel="Dismiss">
            <X size={14} color={HT.text3} />
          </Pressable>
        </View>
      ) : null}
      <Card style={{ marginBottom: 16 }}>
        {matrix.guardians.map((g, i) => {
          const perms = store.state.permissions[g.guardianId] ?? g.perms;
          const on = matrix.toggles.filter((t) => perms[t.key]).length;
          return (
            <Pressable
              key={g.guardianId}
              onPress={() => setOpenId(g.guardianId)}
              style={[styles.gRow, i < matrix.guardians.length - 1 ? styles.rowBorder : null]}
            >
              <Avatar initial={g.name[0]} size={44} bg={g.role === "Parent" ? HT.secondary : HT.p100} fg={g.role === "Parent" ? "#fff" : HT.primary} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{g.name}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3 }}>
                  {g.relation} · {on} of {matrix.toggles.length} permissions
                </Text>
              </View>
              <Chip variant={g.role === "Parent" ? "secondary" : "primary"} small>{g.role}</Chip>
              <ChevronRight size={18} color={HT.text3} />
            </Pressable>
          );
        })}
      </Card>

      {guardian ? <GuardianSheet guardian={guardian} onClose={() => setOpenId(null)} /> : null}
    </>
  );
}

function GuardianSheet({ guardian, onClose }: { guardian: GuardianPermissions; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const store = useParentStore();
  const matrix = getPermissionMatrix();
  const [consentPending, setConsentPending] = useState(false);
  const perms = store.state.permissions[guardian.guardianId] ?? guardian.perms;
  const template = store.state.permissionTemplates[guardian.guardianId] ?? guardian.template;

  const change = (key: string, value: boolean) => {
    // Demoting a Parent's authority needs the other Parent's consent: simulate a pending state.
    const toggle = matrix.toggles.find((t) => t.key === key);
    if (guardian.role === "Parent" && toggle?.scope === "authority" && value === false) {
      setConsentPending(true);
      return;
    }
    store.setPermission(guardian.guardianId, key, value);
    store.notifyCoParent(`You updated ${guardian.name}'s permissions. Your co-parent will be notified to review.`);
  };

  return (
    <View style={styles.overlay}>
      <View style={[styles.sheetHeader, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
          <Avatar initial={guardian.name[0]} size={40} bg={HT.p100} fg={HT.primary} />
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{guardian.name}</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.secondary }}>{guardian.relation}</Text>
          </View>
        </View>
        <Pressable onPress={onClose} accessibilityLabel="Close" style={styles.closeBtn}>
          <X size={18} color={HT.text2} />
        </Pressable>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 24 }}>
        {consentPending ? (
          <View style={styles.consentBanner}>
            <Clock size={15} color={HT.warning} />
            <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.text2, flex: 1, lineHeight: 18 }}>
              Reducing another parent's authority needs their agreement. A request has been sent and is awaiting their
              response.
            </Text>
          </View>
        ) : null}

        <Text style={styles.subLabel}>Relationship template</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginBottom: 10, lineHeight: 18 }}>
          Templates are a starting point. Every switch below stays editable.
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
          {relationshipTemplates.map((t) => {
            const on = template === t.key;
            return (
              <Pressable
                key={t.key}
                onPress={() => {
                  store.applyTemplate(guardian.guardianId, t.key, t.defaults);
                  store.notifyCoParent(`You set ${guardian.name} to the ${t.label} template. Your co-parent will be notified.`);
                }}
                style={[styles.templatePill, on ? styles.templatePillOn : null]}
              >
                <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: on ? "#fff" : HT.text2 }}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {(["visibility", "capabilities", "authority"] as PermScope[]).map((scope) => (
          <View key={scope} style={{ marginBottom: 14 }}>
            <Text style={styles.subLabel}>{SCOPE_LABEL[scope]}</Text>
            <Card>
              {matrix.toggles
                .filter((t) => t.scope === scope)
                .map((t, i, arr) => (
                  <View key={t.key} style={[styles.gRow, i < arr.length - 1 ? styles.rowBorder : null]}>
                    <Text style={{ fontFamily: FONT.medium, fontSize: 14.5, color: HT.text, flex: 1 }}>{t.label}</Text>
                    <Toggle on={!!perms[t.key]} onChange={(v) => change(t.key, v)} />
                  </View>
                ))}
            </Card>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// ─── B8: Ad-hoc pickup + emergency contacts ──────────────────────────────────────
export function AdHocPickup() {
  const childId = useActiveChild();
  const app = useParentApp();
  const store = useParentStore();
  const [open, setOpen] = useState(false);
  const [person, setPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("Aunt or uncle");
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [confirmedName, setConfirmedName] = useState<string | null>(null);

  const pick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!result.canceled && result.assets[0]?.uri) setPhoto(result.assets[0].uri);
  };

  const ready = person.trim().length > 0 && phone.trim().length > 0 && !!photo;

  const submit = () => {
    if (!ready) return;
    store.addAdHocPickup({
      childId,
      person: person.trim(),
      phone: phone.trim(),
      relationship,
      window: "Today, until end of day",
      photoDataUrl: photo,
      expiresLabel: "Expires at end of day today"
    });
    setConfirmedName(person.trim());
    setPerson("");
    setPhone("");
    setPhoto(undefined);
    setOpen(false);
  };

  const adHoc = store.state.adHocPickups.filter((p) => p.childId === childId);

  return (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={styles.subheading}>Today only</Text>
        {!open ? (
          <Pressable onPress={() => setOpen(true)} style={styles.addPill}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: HT.secondary }}>Authorise a pickup</Text>
          </Pressable>
        ) : null}
      </View>

      {adHoc.map((p) => (
        <Card key={p.id} style={{ padding: 14, marginBottom: 10 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            {p.photoDataUrl ? (
              <RNImage source={{ uri: p.photoDataUrl }} style={{ width: 44, height: 44, borderRadius: 22 }} />
            ) : (
              <Avatar initial={p.person[0]} size={44} bg={HT.p100} fg={HT.primary} />
            )}
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{p.person}</Text>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3 }}>{p.relationship} · {p.expiresLabel}</Text>
            </View>
            <Chip variant="secondary" small>Today</Chip>
          </View>
          <Pressable onPress={() => store.notifyCoParent(`${p.person} added as a regular Wednesday pickup.`)} style={styles.promote}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: HT.secondary }}>
              Add {p.person.split(" ")[0]} as a regular Wednesday pickup?
            </Text>
          </Pressable>
        </Card>
      ))}

      {confirmedName && adHoc.length > 0 ? (
        <View style={styles.confirmBanner}>
          <CheckCircle size={20} color={HT.success} />
          <Text style={{ fontFamily: FONT.medium, fontSize: 13, color: HT.text2, flex: 1 }}>
            {confirmedName} can collect today. Your co-parent and {app.school.teacher} have been notified.
          </Text>
        </View>
      ) : null}

      {open ? (
        <Card style={{ padding: 16 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text, marginBottom: 4 }}>Authorise a pickup for today</Text>
          <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginBottom: 14, lineHeight: 18 }}>
            This lets someone collect {app.child.firstName} today only. It expires at the end of the day. A photo is
            required so the gate team can verify them.
          </Text>
          <Field label="Full name">
            <Input value={person} onChangeText={setPerson} placeholder="Name of the adult collecting" />
          </Field>
          <Field label="Phone number">
            <Input value={phone} onChangeText={setPhone} placeholder="+255 7XX XXX XXX" keyboardType="phone-pad" />
          </Field>
          <Field label="Relationship">
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {["Parent", "Grandparent", "Aunt or uncle", "Approved adult"].map((r) => (
                <Pressable key={r} onPress={() => setRelationship(r)} style={[styles.relPill, relationship === r ? styles.relPillOn : null]}>
                  <Text style={{ fontFamily: FONT.semibold, fontSize: 12.5, color: relationship === r ? "#fff" : HT.text2 }}>{r}</Text>
                </Pressable>
              ))}
            </View>
          </Field>
          <Field label="Photo (required)">
            {photo ? (
              <Pressable onPress={pick} style={styles.photoPreview}>
                <RNImage source={{ uri: photo }} style={{ width: "100%", height: 140, borderRadius: 12 }} resizeMode="cover" />
                <Text style={{ fontFamily: FONT.medium, fontSize: 12.5, color: HT.secondary, marginTop: 6 }}>Tap to change photo</Text>
              </Pressable>
            ) : (
              <Pressable onPress={pick} style={styles.photoBtn}>
                <Camera size={20} color={HT.secondary} />
                <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: HT.secondary }}>Take or choose a photo</Text>
              </Pressable>
            )}
          </Field>
          <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
            <Btn variant="outline" style={{ flex: 1 }} onPress={() => setOpen(false)}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2 }}>Cancel</Text>
            </Btn>
            <Btn variant="gradient" style={{ flex: 1, opacity: ready ? 1 : 0.5 }} onPress={submit}>
              <Check size={16} color="#fff" />
              <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: "#fff" }}>Authorise</Text>
            </Btn>
          </View>
        </Card>
      ) : null}
    </View>
  );
}

export function EmergencyContacts() {
  const [order, setOrder] = useState(getEmergencyContacts());
  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };
  return (
    <View style={{ marginBottom: 8 }}>
      <Text style={styles.subheading}>Emergency contacts</Text>
      <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginBottom: 10, lineHeight: 18 }}>
        The school calls people in this order. Parents come first. Use the arrows to reorder.
      </Text>
      <Card>
        {order.map((c, i) => (
          <View key={c.id} style={[styles.gRow, i < order.length - 1 ? styles.rowBorder : null]}>
            <View style={styles.orderNum}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 13, color: HT.primary }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: HT.text }}>{c.name}</Text>
                {c.isParent ? <Chip variant="secondary" small>Parent</Chip> : null}
              </View>
              <Text style={{ fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3 }}>{c.relation} · {c.phone}</Text>
            </View>
            <View style={{ flexDirection: "row", gap: 4 }}>
              <Pressable onPress={() => move(i, -1)} accessibilityLabel="Move up" style={styles.arrowBtn}>
                <ArrowUp size={16} color={i === 0 ? HT.border : HT.text2} />
              </Pressable>
              <Pressable onPress={() => move(i, 1)} accessibilityLabel="Move down" style={styles.arrowBtn}>
                <ArrowDown size={16} color={i === order.length - 1 ? HT.border : HT.text2} />
              </Pressable>
            </View>
          </View>
        ))}
      </Card>
    </View>
  );
}

// ─── Small shared field helpers ──────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}
function Input(props: React.ComponentProps<typeof TextInput>) {
  return <TextInput placeholderTextColor={HT.text3} {...props} style={styles.input} />;
}

const styles = StyleSheet.create({
  pinned: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: HT.surface,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10
  },
  pinnedIncident: { borderColor: HT.dangerBg, borderLeftWidth: 4, borderLeftColor: HT.danger },
  pinnedSlip: { borderColor: HT.warningBg, borderLeftWidth: 4, borderLeftColor: HT.warning },
  pinnedIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: HT.dangerBg, alignItems: "center", justifyContent: "center" },
  pinnedLabel: { fontFamily: FONT.semibold, fontSize: 11, color: HT.text3, letterSpacing: 0.4, textTransform: "uppercase" },
  pinnedTitle: { fontFamily: FONT.bold, fontSize: 15, color: HT.text, marginTop: 2 },
  pinnedSub: { fontFamily: FONT.regular, fontSize: 12.5, color: HT.text3, marginTop: 2 },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: HT.canvas, zIndex: 80 },
  sheetHeader: {
    backgroundColor: HT.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: HT.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  closeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: HT.p50, alignItems: "center", justifyContent: "center" },
  reassure: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: HT.successBg,
    borderRadius: 12,
    padding: 12,
    marginTop: 16
  },
  confirmWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
  confirmCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: HT.success, alignItems: "center", justifyContent: "center" },
  coParent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: HT.p50,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14
  },
  gRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 13 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: HT.border },
  subLabel: { fontFamily: FONT.semibold, fontSize: 12.5, color: HT.text3, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.4 },
  templatePill: { borderWidth: 1.5, borderColor: HT.border, backgroundColor: HT.surface, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  templatePillOn: { backgroundColor: HT.secondary, borderColor: HT.secondary },
  consentBanner: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: HT.warningBg,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16
  },
  subheading: { fontFamily: FONT.bold, fontSize: 16, color: HT.text },
  addPill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: HT.s50, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  promote: { marginTop: 10, backgroundColor: HT.s50, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9 },
  confirmBanner: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    backgroundColor: HT.successBg,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12
  },
  fieldLabel: { fontFamily: FONT.semibold, fontSize: 13, color: HT.text, marginBottom: 7 },
  input: {
    backgroundColor: HT.canvas,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontFamily: FONT.regular,
    fontSize: 15,
    color: HT.text
  },
  relPill: { borderWidth: 1.5, borderColor: HT.border, backgroundColor: HT.surface, borderRadius: 999, paddingHorizontal: 13, paddingVertical: 7 },
  relPillOn: { backgroundColor: HT.secondary, borderColor: HT.secondary },
  photoBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: HT.border,
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 20
  },
  photoPreview: {},
  orderNum: { width: 26, height: 26, borderRadius: 13, backgroundColor: HT.p50, alignItems: "center", justifyContent: "center" },
  arrowBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: HT.canvas, alignItems: "center", justifyContent: "center" }
});
