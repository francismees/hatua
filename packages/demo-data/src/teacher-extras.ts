// Extended teacher-web data for the directive build: the This Week lesson grid and templates,
// the class-wide homework assignments with per-family done state, the content archive (search
// and filter over the week's captures), and the Today open-action-items row. Additive.

// ─── This Week lesson plan grid ───────────────────────────────────────────────────
export interface LessonBlockLite {
  time: string;
  title: string;
  focus: string;
}
export interface LessonWeekDay {
  day: string;
  label: string;
  isToday: boolean;
  blocks: LessonBlockLite[];
}

const CORE_DAY: LessonBlockLite[] = [
  { time: "08:30", title: "Morning circle", focus: "Language and confidence" },
  { time: "10:00", title: "Building blocks studio", focus: "Fine motor and reasoning" },
  { time: "11:30", title: "Garden watering", focus: "Nature and counting" },
  { time: "14:00", title: "Afternoon story", focus: "Listening and recall" }
];

export const lessonWeek: LessonWeekDay[] = [
  { day: "Mon", label: "Monday", isToday: false, blocks: CORE_DAY },
  { day: "Tue", label: "Tuesday", isToday: false, blocks: [{ time: "08:30", title: "Morning circle", focus: "Language" }, { time: "10:00", title: "Painting corner", focus: "Creativity" }, { time: "11:30", title: "Outdoor play", focus: "Gross motor" }, { time: "14:00", title: "Music and movement", focus: "Rhythm" }] },
  { day: "Wed", label: "Wednesday", isToday: true, blocks: CORE_DAY },
  { day: "Thu", label: "Thursday", isToday: false, blocks: [{ time: "08:30", title: "Morning circle", focus: "Language" }, { time: "10:00", title: "Number play", focus: "Early maths" }, { time: "11:30", title: "Garden watering", focus: "Nature" }, { time: "14:00", title: "Story and rest", focus: "Listening" }] },
  { day: "Fri", label: "Friday", isToday: false, blocks: [{ time: "08:30", title: "Morning circle", focus: "Language" }, { time: "10:00", title: "Wear Yellow Day art", focus: "Creativity and theme" }, { time: "11:30", title: "Sunshine songs", focus: "Music" }, { time: "14:00", title: "Show and tell", focus: "Confidence" }] }
];

export function getLessonWeek(): LessonWeekDay[] {
  return lessonWeek;
}

export interface LessonTemplate {
  id: string;
  name: string;
  isDefault: boolean;
  blocks: LessonBlockLite[];
}

export const lessonTemplates: LessonTemplate[] = [
  { id: "tpl-standard", name: "Standard Sunflowers day", isDefault: true, blocks: CORE_DAY },
  { id: "tpl-rainy", name: "Rainy day (indoor)", isDefault: false, blocks: [{ time: "08:30", title: "Morning circle", focus: "Language" }, { time: "10:00", title: "Indoor obstacle course", focus: "Gross motor" }, { time: "11:30", title: "Craft corner", focus: "Creativity" }, { time: "14:00", title: "Story and puppets", focus: "Listening" }] },
  { id: "tpl-theme", name: "Theme day", isDefault: false, blocks: [{ time: "08:30", title: "Theme introduction", focus: "Language and theme" }, { time: "10:00", title: "Theme art", focus: "Creativity" }, { time: "11:30", title: "Theme songs", focus: "Music" }, { time: "14:00", title: "Show and tell", focus: "Confidence" }] }
];

export function getLessonTemplates(): LessonTemplate[] {
  return lessonTemplates;
}

// ─── Homework assignments with per-family state ──────────────────────────────────
export interface TeacherHomeworkAssignment {
  id: string;
  title: string;
  instructions: string;
  dueLabel: string;
  assignedAt: string;
  families: { child: string; guardian: string; done: boolean }[];
}

export const teacherHomework: TeacherHomeworkAssignment[] = [
  {
    id: "hw-sunflowers-yellow",
    title: "Find three yellow objects at home",
    instructions: "For Wear Yellow Day tomorrow, help your child find three yellow things at home and talk about each one.",
    dueLabel: "Due tomorrow",
    assignedAt: "Today, 9:10 AM",
    families: [
      { child: "Leo Mwangi", guardian: "Sarah Mwangi", done: true },
      { child: "Amani Hassan", guardian: "Amina Hassan", done: false },
      { child: "Zawadi Bakari", guardian: "Grace Bakari", done: false },
      { child: "Imani Temu", guardian: "Josephine Temu", done: true }
    ]
  }
];

export function getTeacherHomework(): TeacherHomeworkAssignment[] {
  return teacherHomework;
}

// ─── Content archive (search + filter) ───────────────────────────────────────────
export type ArchiveType = "photo" | "work_scan" | "voice" | "text";

export interface ArchiveItem {
  id: string;
  title: string;
  childName: string;
  type: ArchiveType;
  category: string;
  teacher: string;
  date: string;
  note: string;
  reactions: number;
  mediaKey?: string;
}

export const contentArchive: ArchiveItem[] = [
  { id: "ar-1", title: "Leo built a tall tower", childName: "Leo Mwangi", type: "photo", category: "Creative Play", teacher: "Sarah Komba", date: "Oct 21", note: "Great focus balancing the blocks.", reactions: 3, mediaKey: "child-objects/jemadel-obj-leo-tower/cover" },
  { id: "ar-2", title: "Amani retold the clever hare story", childName: "Amani Hassan", type: "text", category: "Language", teacher: "Sarah Komba", date: "Oct 21", note: "Recalled three story events in order.", reactions: 2 },
  { id: "ar-3", title: "Garden seedling count", childName: "Leo Mwangi", type: "photo", category: "Nature", teacher: "Beatrice Ndono", date: "Oct 18", note: "Counted six new leaves.", reactions: 4, mediaKey: "child-objects/jemadel-obj-leo-garden/cover" },
  { id: "ar-4", title: "Tracing the letter L", childName: "Leo Mwangi", type: "work_scan", category: "Writing", teacher: "Sarah Komba", date: "Oct 15", note: "Careful pencil control.", reactions: 1, mediaKey: "child-objects/jemadel-obj-letter-tracing/cover" },
  { id: "ar-5", title: "Maya's finger painting", childName: "Maya Mwangi", type: "photo", category: "Creative Play", teacher: "Beatrice Ndono", date: "Oct 20", note: "Explored red and yellow.", reactions: 5, mediaKey: "child-objects/jemadel-obj-amani-painting/cover" },
  { id: "ar-6", title: "Circle time favourites", childName: "Amani Hassan", type: "photo", category: "Language", teacher: "Beatrice Ndono", date: "Oct 11", note: "Loved the clever hare tale.", reactions: 2, mediaKey: "child-objects/jemadel-obj-circle-time/cover" },
  { id: "ar-7", title: "Pattern building", childName: "Zawadi Bakari", type: "photo", category: "Reasoning", teacher: "Sarah Komba", date: "Sep 29", note: "Copied a repeating pattern.", reactions: 1, mediaKey: "child-objects/jemadel-obj-blocks-corner/cover" },
  { id: "ar-8", title: "Voice note: nap update", childName: "Maya Mwangi", type: "voice", category: "Care", teacher: "Beatrice Ndono", date: "Oct 14", note: "Settled easily for her nap.", reactions: 0 },
  { id: "ar-9", title: "Imani shared the crayons", childName: "Imani Temu", type: "text", category: "Social and Play", teacher: "Sarah Komba", date: "Oct 17", note: "Lovely turn taking today.", reactions: 3 },
  { id: "ar-10", title: "Leo's first tower sketch", childName: "Leo Mwangi", type: "work_scan", category: "Creative Play", teacher: "Sarah Komba", date: "Sep 24", note: "Planned a wide base.", reactions: 2, mediaKey: "child-objects/jemadel-obj-leo-tower/slide-01" }
];

export function getContentArchive(): ArchiveItem[] {
  return contentArchive;
}

// ─── Today open action items ───────────────────────────────────────────────────
export interface TeacherActionItem {
  label: string;
  count: number;
  href: string;
}

export function getTeacherActionItems(): TeacherActionItem[] {
  return [
    { label: "Drafts awaiting review", count: 2, href: "/teacher/content" },
    { label: "Unread messages", count: 1, href: "/teacher/inbox" },
    { label: "Pending acknowledgements", count: 1, href: "/teacher/inbox" }
  ];
}

// ─── Attendance week grid (class) ─────────────────────────────────────────────────
export interface AttendanceWeek {
  days: string[];
  rows: { child: string; marks: ("present" | "late" | "absent" | "none")[] }[];
  hint: string;
}

export const attendanceWeek: AttendanceWeek = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  rows: [
    { child: "Leo Mwangi", marks: ["present", "present", "present", "none", "none"] },
    { child: "Amani Hassan", marks: ["present", "late", "present", "none", "none"] },
    { child: "Zawadi Bakari", marks: ["late", "present", "late", "none", "none"] },
    { child: "Imani Temu", marks: ["present", "present", "none", "none", "none"] }
  ],
  hint: "Zawadi Bakari has been late twice this week."
};

export function getAttendanceWeek(): AttendanceWeek {
  return attendanceWeek;
}
