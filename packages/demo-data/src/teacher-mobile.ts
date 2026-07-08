// Teacher mobile app content - Ms. Sarah's (Sarah Komba) day with the Sunflowers class
// at Jemadel Cuddles. Coherent with the parent app: what she queues/publishes here is
// exactly what Sarah Mwangi sees in Leo's feed.

import { HERO_CLASS, HERO_SCHOOL, HERO_TEACHER, JEMADEL } from "./schools";

export type AttendanceStatus = "present" | "late" | "absent" | "picked_up" | "not_marked";
export type QueueStatus = "local_draft" | "queued_for_sync" | "queued" | "published";
export type CaptureKind = "photo" | "text" | "work_scan" | "voice";

export interface TeacherRosterChild {
  id: string;
  avatarKey?: string;
  name: string;
  firstName: string;
  initial: string;
  attendance: AttendanceStatus;
  contentToday: number;
  pickupNote?: string;
  guardians: string[];
}

export interface TeacherActivity {
  id: string;
  time: string;
  title: string;
  focus: string;
  capturePrompt: string;
  status: "done" | "current" | "upcoming";
}

export interface TeacherQueueItem {
  id: string;
  mediaKey?: string;
  childNames: string[];
  title: string;
  kind: CaptureKind;
  category: string;
  track: "Hourly queue" | "Publish to Feed" | "Direct message";
  status: QueueStatus;
  capturedAt: string;
  note: string;
}

export interface TeacherInboxThread {
  guardian: string;
  avatarKey?: string;
  guardianInitial: string;
  child: string;
  preview: string;
  time: string;
  unread?: boolean;
}

const sunflowers = JEMADEL.children.filter((c) => c.className === HERO_CLASS.name);

export const teacherMobile = {
  teacher: {
    avatarKey: "avatars/jemadel-staff-sarah",
    name: HERO_TEACHER.name,
    shortName: HERO_TEACHER.shortName,
    initial: HERO_TEACHER.initial,
    role: `Lead Teacher · ${HERO_CLASS.name}`,
    email: HERO_TEACHER.email
  },
  school: {
    name: HERO_SCHOOL.name,
    className: HERO_CLASS.name,
    classLabel: `${HERO_CLASS.name} (${HERO_CLASS.ageRange})`
  },
  today: {
    dateLabel: "Wednesday, 21 October",
    attendanceMarked: 3,
    rosterCount: sunflowers.length,
    queuedItems: 2,
    publishedToday: 2,
    offlineItems: 1
  },
  activities: [
    {
      id: "morning-circle",
      time: "08:30",
      title: "Morning circle",
      focus: "Language and confidence",
      capturePrompt: "Capture one child using a new greeting or sharing news.",
      status: "done"
    },
    {
      id: "building-blocks",
      time: "10:00",
      title: "Building blocks studio",
      focus: "Fine motor and reasoning",
      capturePrompt: "Look for balancing, counting layers, and patient rebuilding.",
      status: "current"
    },
    {
      id: "garden-time",
      time: "11:30",
      title: "Garden watering",
      focus: "Nature and counting",
      capturePrompt: "Capture children counting leaves or caring for seedlings.",
      status: "upcoming"
    },
    {
      id: "story-time",
      time: "14:00",
      title: "Afternoon story",
      focus: "Listening and recall",
      capturePrompt: "Note children who retell part of the story unprompted.",
      status: "upcoming"
    }
  ] as TeacherActivity[],
  roster: [
    {
      id: "jemadel-child-leo",
      avatarKey: "avatars/jemadel-child-leo",
      name: "Leo Mwangi",
      firstName: "Leo",
      initial: "L",
      attendance: "present",
      contentToday: 2,
      guardians: ["Sarah Mwangi", "David Mwangi"]
    },
    {
      id: "jemadel-child-amani",
      avatarKey: "avatars/jemadel-child-amani",
      name: "Amani Hassan",
      firstName: "Amani",
      initial: "A",
      attendance: "present",
      contentToday: 1,
      guardians: ["Amina Hassan"]
    },
    {
      id: "jemadel-child-zawadi",
      avatarKey: "avatars/jemadel-child-zawadi",
      name: "Zawadi Bakari",
      firstName: "Zawadi",
      initial: "Z",
      attendance: "late",
      contentToday: 0,
      guardians: ["Grace Bakari"]
    },
    {
      id: "jemadel-child-imani",
      avatarKey: "avatars/jemadel-child-imani",
      name: "Imani Temu",
      firstName: "Imani",
      initial: "I",
      attendance: "not_marked",
      contentToday: 0,
      pickupNote: "Aunt collects on Wednesdays",
      guardians: ["Josephine Temu", "Elias Temu"]
    }
  ] as TeacherRosterChild[],
  queue: [
    {
      id: "queue-leo-tower",
      mediaKey: "child-objects/jemadel-obj-leo-tower/cover",
      childNames: ["Leo Mwangi"],
      title: "Leo built a tall tower today!",
      kind: "photo",
      category: "Creative Play",
      track: "Publish to Feed",
      status: "published",
      capturedAt: "10:30",
      note: "Great focus and patience balancing the blocks. He counted each layer as he went."
    },
    {
      id: "queue-amani-story",
      childNames: ["Amani Hassan"],
      title: "Amani retold the clever hare story",
      kind: "text",
      category: "Language",
      track: "Hourly queue",
      status: "queued",
      capturedAt: "09:20",
      note: "Recalled three story events in order and used full sentences."
    },
    {
      id: "queue-group-garden",
      mediaKey: "child-objects/jemadel-obj-leo-garden/cover",
      childNames: ["Leo Mwangi", "Zawadi Bakari"],
      title: "Garden seedling count",
      kind: "photo",
      category: "Nature & Numeracy",
      track: "Hourly queue",
      status: "queued_for_sync",
      capturedAt: "11:42",
      note: "Counted six new leaves on the bean seedlings together."
    },
    {
      id: "queue-imani-note",
      childNames: ["Imani Temu"],
      title: "Quiet morning, settled after drop-off",
      kind: "text",
      category: "Wellbeing",
      track: "Direct message",
      status: "local_draft",
      capturedAt: "08:45",
      note: "Needed a few minutes with the comfort bear; joined circle happily after."
    }
  ] as TeacherQueueItem[],
  inbox: [
    {
      guardian: "Sarah Mwangi",
      avatarKey: "avatars/jemadel-guardian-sarah-mwangi",
      guardianInitial: "S",
      child: "Leo Mwangi",
      preview: "Thanks for the reminder! We'll make sure to find something yellow.",
      time: "11:15 AM",
      unread: true
    },
    {
      guardian: "Amina Hassan",
      avatarKey: "avatars/jemadel-guardian-amina",
      guardianInitial: "A",
      child: "Amani Hassan",
      preview: "Amani was so excited about the story this morning!",
      time: "9:48 AM",
      unread: true
    },
    {
      guardian: "Josephine Temu",
      avatarKey: "avatars/jemadel-guardian-josephine",
      guardianInitial: "J",
      child: "Imani Temu",
      preview: "Her aunt Rehema will collect her today as usual.",
      time: "Yesterday"
    }
  ] as TeacherInboxThread[]
};

export type TeacherMobile = typeof teacherMobile;

export function getTeacherMobile(): TeacherMobile {
  return teacherMobile;
}
