"use server";

import { redirect } from "next/navigation";
import { invitationCodePattern, validateRequiredText, validateTanzaniaPhoneNumber } from "@hatua/shared-validation";
import { isSupabaseServiceRoleConfigured } from "../../lib/supabase/env";
import { createSupabaseServiceRoleClient } from "../../lib/supabase/server";

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function assertValid(result: { ok: boolean; errors: string[] }) {
  if (!result.ok) {
    throw new Error(result.errors.join(" "));
  }
}

const pilotSchoolId = "00000000-0000-4000-8000-000000000001";
const pilotDirectorStaffId = "00000000-0000-4000-8000-000000000201";

type SupabaseWriteClient = {
  from: (table: string) => any;
};

function addDays(date: Date, days: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function toDateInputValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function generateInvitationCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}

async function insertInvitationCode(
  supabase: SupabaseWriteClient,
  values: {
    school_id?: string;
    family_id?: string;
    child_id?: string;
    staff_id?: string;
    invited_guardian_relationship?: string;
    channel: "whatsapp" | "sms" | "printed_code" | "email";
    expires_at: string;
    created_by_staff_id?: string;
  }
): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const code = generateInvitationCode();
    const { error } = await supabase.from("invitation_codes").insert({
      ...values,
      code,
      status: "pending"
    });

    if (!error) return code;
    if (error.code !== "23505") throw error;
  }

  throw new Error("Could not generate a unique invitation code.");
}

export async function inviteTeacherAction(formData: FormData) {
  const firstName = readString(formData, "firstName");
  const lastName = readString(formData, "lastName");
  const email = readString(formData, "email").toLowerCase();
  const role = readString(formData, "role");
  const classId = readString(formData, "classId");

  assertValid(validateRequiredText(firstName, "First name"));
  assertValid(validateRequiredText(lastName, "Last name"));
  assertValid(validateRequiredText(email, "School email"));
  assertValid(validateRequiredText(role, "Role"));
  assertValid(validateRequiredText(classId, "Class assignment"));

  if (!isSupabaseServiceRoleConfigured()) {
    redirect("/director/teachers?invited=1");
  }

  const supabase = createSupabaseServiceRoleClient() as unknown as SupabaseWriteClient;
  const { data: staffMember, error: staffError } = await supabase
    .from("staff_members")
    .insert({
      school_id: pilotSchoolId,
      name: `${firstName} ${lastName}`,
      email,
      role: role as "lead_teacher" | "assistant_teacher" | "admin"
    })
    .select("id")
    .single();

  if (staffError || !staffMember) throw staffError ?? new Error("Could not create teacher.");

  const staffId = (staffMember as unknown as { id: string }).id;
  const { error: assignmentError } = await supabase.from("teacher_class_assignments").insert({
    school_id: pilotSchoolId,
    class_id: classId,
    staff_id: staffId,
    role: role as "lead_teacher" | "assistant_teacher" | "admin"
  });

  if (assignmentError) throw assignmentError;

  await insertInvitationCode(supabase, {
    school_id: pilotSchoolId,
    staff_id: staffId,
    channel: "email",
    expires_at: addDays(new Date(), 14).toISOString(),
    created_by_staff_id: pilotDirectorStaffId
  });

  redirect("/director/teachers?invited=1");
}

export async function addChildAction(formData: FormData) {
  const childName = readString(formData, "childName");
  const dateOfBirth = readString(formData, "dateOfBirth");
  const classId = readString(formData, "classId");
  const parentName = readString(formData, "parentName");
  const parentPhone = readString(formData, "parentPhone");

  assertValid(validateRequiredText(childName, "Child name"));
  assertValid(validateRequiredText(dateOfBirth, "Date of birth"));
  assertValid(validateRequiredText(classId, "Class"));
  assertValid(validateRequiredText(parentName, "Parent name"));
  assertValid(validateTanzaniaPhoneNumber(parentPhone));

  if (!isSupabaseServiceRoleConfigured()) {
    redirect("/director/families?child_added=1");
  }

  const supabase = createSupabaseServiceRoleClient() as unknown as SupabaseWriteClient;
  const { data: family, error: familyError } = await supabase
    .from("families")
    .insert({ billing_status: "trial" })
    .select("id")
    .single();

  if (familyError || !family) throw familyError ?? new Error("Could not create family.");
  const familyId = (family as unknown as { id: string }).id;

  const { data: guardian, error: guardianError } = await supabase
    .from("guardians")
    .insert({
      display_name: parentName,
      relationship: "parent",
      phone: parentPhone,
      whatsapp_number: parentPhone
    })
    .select("id")
    .single();

  if (guardianError || !guardian) throw guardianError ?? new Error("Could not create guardian.");
  const guardianId = (guardian as unknown as { id: string }).id;

  const { error: membershipError } = await supabase.from("guardian_family_memberships").insert({
    family_id: familyId,
    guardian_id: guardianId,
    role: "parent",
    permissions: {
      can_view_feed: true,
      can_message_teacher: true,
      can_manage_subscription: true,
      can_manage_pickup_contacts: true
    }
  });

  if (membershipError) throw membershipError;

  const { data: child, error: childError } = await supabase
    .from("children")
    .insert({
      family_id: familyId,
      school_id: pilotSchoolId,
      class_id: classId,
      name: childName,
      date_of_birth: dateOfBirth
    })
    .select("id")
    .single();

  if (childError || !child) throw childError ?? new Error("Could not create child.");
  const childId = (child as unknown as { id: string }).id;

  const trialEndDate = addDays(new Date(), 15);
  const { error: subscriptionError } = await supabase.from("subscriptions").insert({
    family_id: familyId,
    tier: "one_child",
    monthly_amount_tzs: 18000,
    next_billing_date: toDateInputValue(trialEndDate),
    status: "trial"
  });

  if (subscriptionError) throw subscriptionError;

  const inviteCode = await insertInvitationCode(supabase, {
    school_id: pilotSchoolId,
    family_id: familyId,
    child_id: childId,
    invited_guardian_relationship: "parent",
    channel: "whatsapp",
    expires_at: addDays(new Date(), 7).toISOString(),
    created_by_staff_id: pilotDirectorStaffId
  });

  const { error: notificationError } = await supabase.from("notification_events").insert({
    school_id: pilotSchoolId,
    family_id: familyId,
    guardian_id: guardianId,
    child_id: childId,
    channel: "whatsapp",
    template_key: "parent_invitation",
    payload: {
      inviteCode,
      childName,
      parentName,
      phone: parentPhone,
      trialEndsOn: toDateInputValue(trialEndDate)
    }
  });

  if (notificationError) throw notificationError;

  redirect("/director/families?child_added=1");
}

export async function resendParentInvitationAction(formData: FormData) {
  const inviteCode = readString(formData, "inviteCode").toUpperCase();
  if (!invitationCodePattern.test(inviteCode)) {
    throw new Error("Invitation code should be 6 letters or numbers.");
  }

  if (!isSupabaseServiceRoleConfigured()) {
    redirect("/director/families?invite_resent=1");
  }

  const supabase = createSupabaseServiceRoleClient() as unknown as SupabaseWriteClient;
  const { data: invitation, error: invitationError } = await supabase
    .from("invitation_codes")
    .select("school_id, family_id, child_id")
    .eq("code", inviteCode)
    .eq("status", "pending")
    .single();

  if (invitationError || !invitation) throw invitationError ?? new Error("Invitation code was not found.");
  const invitationRow = invitation as unknown as { school_id: string | null; family_id: string | null; child_id: string | null };

  const { data: membership } = await supabase
    .from("guardian_family_memberships")
    .select("guardian_id")
    .eq("family_id", invitationRow.family_id ?? "")
    .is("removed_at", null)
    .limit(1)
    .maybeSingle();

  const { error: notificationError } = await supabase.from("notification_events").insert({
    school_id: invitationRow.school_id,
    family_id: invitationRow.family_id,
    guardian_id: membership ? (membership as unknown as { guardian_id: string }).guardian_id : null,
    child_id: invitationRow.child_id,
    channel: "whatsapp",
    template_key: "parent_invitation_resend",
    payload: {
      inviteCode
    }
  });

  if (notificationError) throw notificationError;

  redirect("/director/families?invite_resent=1");
}
