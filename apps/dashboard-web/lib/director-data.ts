import { isSupabaseServiceRoleConfigured } from "./supabase/env";
import { createSupabaseServiceRoleClient } from "./supabase/server";
import {
  seedClasses,
  seedFamilies,
  seedOverview,
  seedSchool,
  seedTeachers
} from "./director-seed-data";

export type SetupStatus = "complete" | "attention" | "pending" | "blocked";

export interface SchoolSummary {
  id: string;
  name: string;
  location: string;
  activeSubscriptions: number;
  parentSatisfaction: string;
  attendanceToday: string;
  contentPostedToday: number;
  familyCount: number;
  childrenCount: number;
  teacherCount: number;
}

export interface SetupItem {
  id: string;
  title: string;
  description: string;
  status: SetupStatus;
  time: string;
  href: string;
}

export interface AttentionItem {
  title: string;
  detail: string;
  tone: "warning" | "info" | "success";
  href: string;
}

export interface ClassSummary {
  id: string;
  name: string;
  ageRange: string;
  leadTeacher: string;
  assistantTeachers: string[];
  enrolledChildren: number;
  contentToday: number;
  queuedItems: number;
  attendance: string;
  parentActivation: string;
}

export interface TeacherSummary {
  id: string;
  name: string;
  email: string;
  role: "Director" | "Lead Teacher" | "Assistant Teacher";
  classAssignments: string[];
  activation: "active" | "invited" | "not_invited";
  contentToday: number;
  lastActive: string;
}

export interface ChildFamilySummary {
  childId: string;
  childName: string;
  className: string;
  familyId: string;
  guardians: string[];
  subscriptionStatus: "trial" | "active" | "pending";
  parentInviteStatus: "accepted" | "pending" | "not_sent";
  inviteCode?: string;
  contentToday: number;
}

export interface DirectorOverview {
  school: SchoolSummary;
  setupItems: SetupItem[];
  attentionItems: AttentionItem[];
  launchCards: Array<{
    title: string;
    body: string;
    action: string;
    href: string;
  }>;
}

interface RawClassAssignment {
  class_id: string;
  staff_id?: string;
  role: string;
  staff_members?: { name: string } | null;
  classes?: { name: string } | null;
}

interface RawSchool {
  id: string;
  name: string;
  location: string;
}

interface RawClass {
  id: string;
  name: string;
  age_range: string | null;
}

interface RawChild {
  id: string;
  name: string;
  family_id: string;
  class_id?: string;
  classes?: { name: string } | null;
}

interface RawStaff {
  id: string;
  name: string;
  email: string;
  role: string;
  deactivated_at: string | null;
}

interface RawMembership {
  family_id: string;
  guardians: { display_name: string } | null;
}

interface RawSubscription {
  family_id: string;
  status: string;
}

interface RawInvitation {
  family_id: string | null;
  child_id: string | null;
  code: string;
  status: string;
}

const pilotSchoolId = "00000000-0000-4000-8000-000000000001";

// Demo mode (default): serve the coherent Jemadel Cuddles world from @hatua/demo-data
// on every surface. Set HATUA_DEMO_MODE=live to query Supabase instead (beta path).
const useLiveData = () => process.env.HATUA_DEMO_MODE === "live" && isSupabaseServiceRoleConfigured();

function roleLabel(role: string): TeacherSummary["role"] {
  if (role === "director") return "Director";
  if (role === "lead_teacher") return "Lead Teacher";
  return "Assistant Teacher";
}

async function fetchSchoolSummary(): Promise<SchoolSummary> {
  if (!useLiveData()) return seedSchool;

  const supabase = createSupabaseServiceRoleClient();
  const { data: school, error: schoolError } = await supabase
    .from("schools")
    .select("id, name, location")
    .eq("id", pilotSchoolId)
    .single();

  if (schoolError || !school) return seedSchool;
  const schoolRow = school as unknown as RawSchool;

  const [{ count: childCount }, { count: teacherCount }, { count: familyCount }, { count: activeSubscriptions }] =
    await Promise.all([
      supabase.from("children").select("id", { count: "exact", head: true }).eq("school_id", schoolRow.id),
      supabase.from("staff_members").select("id", { count: "exact", head: true }).eq("school_id", schoolRow.id).is("deactivated_at", null),
      supabase.from("families").select("id", { count: "exact", head: true }),
      supabase.from("subscriptions").select("id", { count: "exact", head: true }).in("status", ["trial", "active"])
    ]);

  return {
    id: schoolRow.id,
    name: schoolRow.name,
    location: schoolRow.location,
    activeSubscriptions: activeSubscriptions ?? 0,
    parentSatisfaction: "4.6",
    attendanceToday: "94%",
    contentPostedToday: 18,
    familyCount: familyCount ?? 0,
    childrenCount: childCount ?? 0,
    teacherCount: teacherCount ?? 0
  };
}

export async function getDirectorOverview(): Promise<DirectorOverview> {
  if (!useLiveData()) return seedOverview;

  const [school, classes, families] = await Promise.all([
    fetchSchoolSummary(),
    getDirectorClasses(),
    getDirectorFamilies()
  ]);

  const pendingInvites = families.filter((family) => family.parentInviteStatus === "pending").length;
  const completeClasses = classes.length > 0;
  const hasTeachers = school.teacherCount > 0;
  const hasChildren = school.childrenCount > 0;

  return {
    ...seedOverview,
    school,
    setupItems: [
      { ...seedOverview.setupItems[0], status: "complete", time: "Done" },
      {
        ...seedOverview.setupItems[1],
        status: completeClasses ? "complete" : "blocked",
        time: completeClasses ? `${classes.length} classes` : "No classes"
      },
      {
        ...seedOverview.setupItems[2],
        status: hasTeachers ? "complete" : "blocked",
        time: hasTeachers ? `${school.teacherCount} active staff` : "No teachers"
      },
      {
        ...seedOverview.setupItems[3],
        status: hasChildren ? "complete" : "blocked",
        time: hasChildren ? `${school.childrenCount} children` : "No children"
      },
      {
        ...seedOverview.setupItems[4],
        status: pendingInvites > 0 ? "attention" : "complete",
        time: pendingInvites > 0 ? `${pendingInvites} pending invite${pendingInvites === 1 ? "" : "s"}` : "All connected"
      },
      seedOverview.setupItems[5]
    ]
  };
}

export async function getDirectorClasses(): Promise<ClassSummary[]> {
  if (!useLiveData()) return seedClasses;

  const supabase = createSupabaseServiceRoleClient();
  const { data: classes, error } = await supabase
    .from("classes")
    .select("id, name, age_range")
    .eq("school_id", pilotSchoolId)
    .order("name");

  if (error || !classes) return seedClasses;
  const classRows = classes as unknown as RawClass[];

  const [teacherRows, childRows] = await Promise.all([
    supabase
      .from("teacher_class_assignments")
      .select("class_id, role, staff_members(name)")
      .eq("school_id", pilotSchoolId),
    supabase.from("children").select("id, class_id").eq("school_id", pilotSchoolId)
  ]);

  const assignmentRows = (teacherRows.data ?? []) as unknown as RawClassAssignment[];
  const childRowsData = (childRows.data ?? []) as unknown as Array<Pick<RawChild, "id" | "class_id">>;

  return classRows.map((classItem) => {
    const assignments = assignmentRows.filter((assignment) => assignment.class_id === classItem.id);
    const lead = assignments.find((assignment) => assignment.role === "lead_teacher");
    const assistants = assignments.filter((assignment) => assignment.role === "assistant_teacher");
    const enrolledChildren = childRowsData.filter((child) => child.class_id === classItem.id).length;

    return {
      id: classItem.id,
      name: classItem.name,
      ageRange: classItem.age_range ?? "Not set",
      leadTeacher: lead?.staff_members?.name ?? "Not assigned",
      assistantTeachers: assistants.map((assignment) => assignment.staff_members?.name).filter(Boolean) as string[],
      enrolledChildren,
      contentToday: 0,
      queuedItems: 0,
      attendance: enrolledChildren > 0 ? "Ready to mark" : "No children",
      parentActivation: enrolledChildren > 0 ? `${enrolledChildren} child records` : "No families"
    };
  });
}

export function getClassOptions(): Array<{ label: string; value: string }> {
  return seedClasses.map((classItem) => ({
    label: classItem.name,
    value: classItem.id
  }));
}

export async function getClassOptionsAsync(): Promise<Array<{ label: string; value: string }>> {
  const classes = await getDirectorClasses();

  return classes.map((classItem) => ({
    label: classItem.name,
    value: classItem.id
  }));
}

export async function getDirectorTeachers(): Promise<TeacherSummary[]> {
  if (!useLiveData()) return seedTeachers;

  const supabase = createSupabaseServiceRoleClient();
  const { data: staff, error } = await supabase
    .from("staff_members")
    .select("id, name, email, role, deactivated_at")
    .eq("school_id", pilotSchoolId)
    .order("name");

  if (error || !staff) return seedTeachers;
  const staffRows = staff as unknown as RawStaff[];

  const { data: assignments } = await supabase
    .from("teacher_class_assignments")
    .select("class_id, role, staff_id, classes(name)")
    .eq("school_id", pilotSchoolId);

  return staffRows.map((member) => {
    const memberAssignments = ((assignments ?? []) as unknown as RawClassAssignment[]).filter(
      (assignment) => assignment.staff_id === member.id
    );

    return {
      id: member.id,
      name: member.name,
      email: member.email,
      role: roleLabel(member.role),
      classAssignments:
        member.role === "director"
          ? ["School-wide"]
          : memberAssignments.map((assignment) => assignment.classes?.name).filter(Boolean) as string[],
      activation: member.deactivated_at ? "not_invited" : "active",
      contentToday: 0,
      lastActive: member.deactivated_at ? "Deactivated" : "Ready"
    };
  });
}

export async function getDirectorFamilies(): Promise<ChildFamilySummary[]> {
  if (!useLiveData()) return seedFamilies;

  const supabase = createSupabaseServiceRoleClient();
  const { data: children, error } = await supabase
    .from("children")
    .select("id, name, family_id, class_id, classes(name)")
    .eq("school_id", pilotSchoolId)
    .order("name");

  if (error || !children) return seedFamilies;
  const childRows = children as unknown as RawChild[];

  const familyIds = childRows.map((child) => child.family_id);
  const childIds = childRows.map((child) => child.id);

  const [memberships, subscriptions, invitations] = await Promise.all([
    supabase
      .from("guardian_family_memberships")
      .select("family_id, guardians(display_name)")
      .in("family_id", familyIds),
    supabase.from("subscriptions").select("family_id, status").in("family_id", familyIds),
    supabase.from("invitation_codes").select("family_id, child_id, code, status").in("child_id", childIds)
  ]);

  const membershipRows = (memberships.data ?? []) as unknown as RawMembership[];
  const subscriptionRows = (subscriptions.data ?? []) as RawSubscription[];
  const invitationRows = (invitations.data ?? []) as RawInvitation[];

  return childRows.map((child) => {
    const guardians = membershipRows
      .filter((membership) => membership.family_id === child.family_id)
      .map((membership) => membership.guardians?.display_name)
      .filter(Boolean) as string[];
    const subscription = subscriptionRows.find((row) => row.family_id === child.family_id);
    const invitation = invitationRows.find((row) => row.child_id === child.id && row.status === "pending");

    return {
      childId: child.id,
      childName: child.name,
      className: child.classes?.name ?? "Unassigned",
      familyId: child.family_id,
      guardians,
      subscriptionStatus: subscription?.status === "active" ? "active" : subscription?.status === "trial" ? "trial" : "pending",
      parentInviteStatus: guardians.length > 0 ? "accepted" : invitation ? "pending" : "not_sent",
      inviteCode: invitation?.code,
      contentToday: 0
    };
  });
}

export function getPilotSchool(): SchoolSummary {
  return seedSchool;
}
