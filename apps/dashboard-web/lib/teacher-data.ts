import { seedFamilies } from "./director-seed-data";

export type PublishTrack = "hourly_queue" | "publish_now_to_feed" | "direct_message";

export interface TeacherChild {
  id: string;
  familyId: string;
  name: string;
  className: string;
  attendance: "present" | "absent" | "late" | "not_marked";
  guardians: string[];
  contentToday: number;
  pickupStatus: "standard" | "restricted" | "pending_review";
}

export interface LessonActivity {
  id: string;
  time: string;
  title: string;
  focus: string;
  lead: string;
  capturePrompt: string;
  status: "done" | "current" | "upcoming";
}

export interface QueueItem {
  id: string;
  childNames: string[];
  title: string;
  type: "text_observation" | "photo" | "work_scan" | "daily_report";
  category: string;
  track: PublishTrack;
  status: "draft" | "queued" | "published";
  capturedAt: string;
  note: string;
}

export interface TeacherToday {
  schoolId: string;
  classId: string;
  teacherId: string;
  teacherName: string;
  className: string;
  attendanceMarked: number;
  rosterCount: number;
  queuedItems: number;
  publishedToday: number;
  lessonActivities: LessonActivity[];
  roster: TeacherChild[];
  queue: QueueItem[];
}

export const teacherToday: TeacherToday = {
  schoolId: "00000000-0000-4000-8000-000000000001",
  classId: "00000000-0000-4000-8000-000000000101",
  teacherId: "00000000-0000-4000-8000-000000000202",
  teacherName: "Sarah John",
  className: "Bumblebees",
  attendanceMarked: 2,
  rosterCount: 2,
  queuedItems: 1,
  publishedToday: 2,
  lessonActivities: [
    {
      id: "morning-circle",
      time: "08:30",
      title: "Morning circle",
      focus: "Language and confidence",
      lead: "Sarah John",
      capturePrompt: "Capture one child using a new greeting or sharing news.",
      status: "done"
    },
    {
      id: "counting-market",
      time: "10:00",
      title: "Counting market",
      focus: "Numeracy and reasoning",
      lead: "Sarah John",
      capturePrompt: "Look for counting, sorting, turn taking, and kind helping.",
      status: "current"
    },
    {
      id: "creative-work",
      time: "11:30",
      title: "Paint and pattern work",
      focus: "Creative expression",
      lead: "Mary Peter",
      capturePrompt: "Scan one work sample for each child who completes a pattern.",
      status: "upcoming"
    }
  ],
  roster: seedFamilies
    .filter((family) => family.className === "Bumblebees")
    .map((family, index) => ({
      id: family.childId,
      familyId: family.familyId,
      name: family.childName,
      className: family.className,
      attendance: index === 0 ? "present" : "late",
      guardians: family.guardians,
      contentToday: family.contentToday,
      pickupStatus: "standard"
    })),
  queue: [
    {
      id: "queue-001",
      childNames: ["Aisha Mwangi"],
      title: "Aisha counted market tokens independently",
      type: "text_observation",
      category: "Numeracy and reasoning",
      track: "hourly_queue",
      status: "queued",
      capturedAt: "10:14",
      note: "Aisha sorted five blue tokens, then helped Zara count her basket."
    },
    {
      id: "queue-002",
      childNames: ["Zara Said"],
      title: "Paint pattern ready for parent Feed",
      type: "work_scan",
      category: "Creative expression",
      track: "publish_now_to_feed",
      status: "published",
      capturedAt: "09:42",
      note: "Published as a celebratory work sample."
    }
  ]
};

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
