"use server";

import { redirect } from "next/navigation";
import { validateRequiredText } from "@hatua/shared-validation";
import { isSupabaseServiceRoleConfigured } from "../../lib/supabase/env";
import { createSupabaseServiceRoleClient } from "../../lib/supabase/server";
import { teacherToday, type PublishTrack } from "../../lib/teacher-data";

type SupabaseWriteClient = {
  from: (table: string) => any;
};

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function assertValid(result: { ok: boolean; errors: string[] }) {
  if (!result.ok) {
    throw new Error(result.errors.join(" "));
  }
}

function selectedChildren(formData: FormData) {
  const ids = formData.getAll("childId").filter((value): value is string => typeof value === "string");
  return teacherToday.roster.filter((child) => ids.includes(child.id));
}

export async function captureObservationAction(formData: FormData) {
  const title = readString(formData, "title");
  const note = readString(formData, "note");
  const category = readString(formData, "category");
  const publishTrack = readString(formData, "publishTrack") as PublishTrack;
  const children = selectedChildren(formData);

  assertValid(validateRequiredText(title, "Title"));
  assertValid(validateRequiredText(note, "Observation"));
  assertValid(validateRequiredText(category, "Development category"));

  if (children.length === 0) {
    throw new Error("Select at least one child.");
  }

  if (!isSupabaseServiceRoleConfigured()) {
    redirect("/teacher/content?captured=1");
  }

  const supabase = createSupabaseServiceRoleClient() as unknown as SupabaseWriteClient;
  const { error } = await supabase.from("child_objects").insert({
    content_type: "text_observation",
    child_ids: children.map((child) => child.id),
    family_ids: children.map((child) => child.familyId),
    class_id: teacherToday.classId,
    school_id: teacherToday.schoolId,
    captured_by_teacher_id: teacherToday.teacherId,
    captured_at: new Date().toISOString(),
    payload: {
      title,
      note,
      childNames: children.map((child) => child.name)
    },
    category,
    publish_track: publishTrack,
    publish_status: publishTrack === "publish_now_to_feed" ? "published" : "queued",
    published_at: publishTrack === "publish_now_to_feed" ? new Date().toISOString() : null
  });

  if (error) throw error;

  redirect("/teacher/content?captured=1");
}

export async function markAttendanceAction(formData: FormData) {
  const childId = readString(formData, "childId");
  const status = readString(formData, "status");

  assertValid(validateRequiredText(childId, "Child"));
  assertValid(validateRequiredText(status, "Attendance status"));

  if (!isSupabaseServiceRoleConfigured()) {
    redirect("/teacher/class?attendance=1");
  }

  const supabase = createSupabaseServiceRoleClient() as unknown as SupabaseWriteClient;
  const { error } = await supabase.from("attendance_records").upsert(
    {
      school_id: teacherToday.schoolId,
      class_id: teacherToday.classId,
      child_id: childId,
      date: new Date().toISOString().slice(0, 10),
      status,
      marked_by_staff_id: teacherToday.teacherId
    },
    { onConflict: "child_id,date" }
  );

  if (error) throw error;

  redirect("/teacher/class?attendance=1");
}
