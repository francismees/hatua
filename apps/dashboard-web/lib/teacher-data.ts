// Teacher web data now comes from the shared demo world (@hatua/demo-data).
// Function and type exports are preserved for the teacher pages and actions.
import { teacherWebToday } from "@hatua/demo-data";
import type { LessonActivity, QueueItem, TeacherChild, TeacherToday } from "@hatua/demo-data";

export type { LessonActivity, PublishTrack, QueueItem, TeacherChild, TeacherToday } from "@hatua/demo-data";

export const teacherToday: TeacherToday = teacherWebToday;

export function getTeacherToday(): TeacherToday {
  return teacherToday;
}

export function getTeacherRoster(): TeacherChild[] {
  return teacherToday.roster;
}

export function getTeacherQueue(): QueueItem[] {
  return teacherToday.queue;
}

export function getTeacherLessonActivities(): LessonActivity[] {
  return teacherToday.lessonActivities;
}
