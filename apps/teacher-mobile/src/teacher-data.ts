export type TeacherTab = "today" | "capture" | "class" | "queue";
export type PublishTrack = "hourly_queue" | "publish_now_to_feed" | "direct_message";

export interface TeacherChild {
  id: string;
  familyId: string;
  name: string;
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
  capturePrompt: string;
  status: "done" | "current" | "upcoming";
}

export interface QueueItem {
  id: string;
  childNames: string[];
  title: string;
  category: string;
  track: PublishTrack;
  syncStatus: "local_draft" | "queued_for_sync" | "synced";
  capturedAt: string;
  note: string;
}

export interface TeacherMobileHome {
  teacherName: string;
  schoolName: string;
  className: string;
  syncSummary: string;
  offlineItems: number;
  attendanceMarked: number;
  rosterCount: number;
  publishedToday: number;
  activities: LessonActivity[];
  roster: TeacherChild[];
  queue: QueueItem[];
}

export const teacherMobileHome: TeacherMobileHome = {
  teacherName: "Sarah John",
  schoolName: "Bumblebees Nursery",
  className: "Bumblebees",
  syncSummary: "Online · all critical items synced",
  offlineItems: 1,
  attendanceMarked: 2,
  rosterCount: 2,
  publishedToday: 2,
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
      id: "counting-market",
      time: "10:00",
      title: "Counting market",
      focus: "Numeracy and reasoning",
      capturePrompt: "Look for counting, sorting, turn taking, and kind helping.",
      status: "current"
    },
    {
      id: "creative-work",
      time: "11:30",
      title: "Paint and pattern work",
      focus: "Creative expression",
      capturePrompt: "Scan one work sample for each child who completes a pattern.",
      status: "upcoming"
    }
  ],
  roster: [
    {
      id: "00000000-0000-4000-8000-000000000701",
      familyId: "00000000-0000-4000-8000-000000000401",
      name: "Aisha Mwangi",
      attendance: "present",
      guardians: ["Maria Mwangi", "Daniel Mwangi"],
      contentToday: 2,
      pickupStatus: "standard"
    },
    {
      id: "00000000-0000-4000-8000-000000000702",
      familyId: "00000000-0000-4000-8000-000000000402",
      name: "Daniel Kato",
      attendance: "late",
      guardians: ["Neema Kato", "Bibi Anna"],
      contentToday: 1,
      pickupStatus: "standard"
    }
  ],
  queue: [
    {
      id: "local-001",
      childNames: ["Aisha Mwangi"],
      title: "Aisha counted market tokens independently",
      category: "Numeracy and reasoning",
      track: "hourly_queue",
      syncStatus: "queued_for_sync",
      capturedAt: "10:14",
      note: "Aisha sorted five blue tokens, then helped a friend count her basket."
    },
    {
      id: "synced-001",
      childNames: ["Daniel Kato"],
      title: "Daniel joined morning song",
      category: "Social engagement",
      track: "publish_now_to_feed",
      syncStatus: "synced",
      capturedAt: "09:05",
      note: "Published to Feed after quick review."
    }
  ]
};

export const teacherTabs: Array<{ id: TeacherTab; label: string }> = [
  { id: "today", label: "Today" },
  { id: "capture", label: "Capture" },
  { id: "class", label: "Class" },
  { id: "queue", label: "Queue" }
];
