// Parent mobile app content — Sarah Mwangi's view of Leo's day at Jemadel Cuddles.

import { HERO_CHILD, HERO_CLASS, HERO_FAMILY, HERO_PARENT, HERO_SCHOOL, HERO_TEACHER, JEMADEL } from "./schools";

export type SceneType = "outdoor" | "art" | "blocks" | "circle" | "lunch" | "garden";

export interface ParentStoryCircle {
  label: string;
  state: "new" | "seen";
  type: SceneType;
}

export interface ParentStorySlide {
  mediaKey: string;
  caption?: string;
}

export interface ParentStory {
  id: string;
  label: string;
  state: "new" | "seen";
  thumbKey: string;
  chip: string;
  title: string;
  body: string;
  teacher: string;
  teacherInitial: string;
  teacherAvatarKey?: string;
  classLabel: string;
  postedAt: string;
  slides: ParentStorySlide[];
}

export interface ParentFeedCard {
  type: SceneType;
  mediaKey?: string;
  chip: string;
  title: string;
  teacher: string;
  teacherInitial: string;
  time: string;
  activity: string;
  text: string;
}

export interface ParentHeroStory {
  type: SceneType;
  mediaKey?: string;
  chip: string;
  title: string;
  teacher: string;
  teacherInitial: string;
  timeAgo: string;
  activity: string;
  classLabel: string;
  postedAt: string;
  body: string;
}

export interface ParentDevArea {
  iconKey: "language" | "social" | "fineMotor" | "creativity";
  title: string;
  sub: string;
  focus: string;
  progress: number;
  note: string;
}

export interface ParentMilestone {
  iconKey: "star" | "language" | "award";
  label: string;
  title: string;
  date: string;
  teacher: string;
}

export interface ParentInboxItem {
  type: "message" | "pickup" | "announcement" | "billing" | "system";
  avatar?: string;
  avatarKey?: string;
  name: string;
  time: string;
  preview: string;
  unread?: boolean;
}

export interface ParentThreadMessage {
  from: "teacher" | "parent";
  text: string;
  time: string;
  read?: boolean;
}

export interface ParentScheduleEvent {
  date: string;
  day: string;
  title: string;
  type: "fun" | "meeting" | "term" | "holiday";
}

export interface ParentAnnouncement {
  title: string;
  date: string;
  preview: string;
  unread?: boolean;
}

export interface ParentPickupContact {
  name: string;
  avatarKey?: string;
  role: string;
  relation: string;
  initial: string;
  canPickup: boolean;
  primary?: boolean;
}

export interface ParentGuardianRow {
  name: string;
  avatarKey?: string;
  role: string;
  initial: string;
  primary?: boolean;
}

export interface ParentAuditEntry {
  iconKey: "invite" | "accepted" | "permissions" | "shared";
  text: string;
  date: string;
}

export interface ParentBillingHistoryRow {
  date: string;
  amount: string;
  status: "Upcoming" | "Trial" | "Paid";
}

const teacherShort = HERO_TEACHER.shortName; // "Ms. Sarah"
const assistantShort = "Mrs. Ndono";
const childFirst = HERO_CHILD.firstName; // "Leo"

export const parentApp = {
  school: {
    name: HERO_SCHOOL.name,
    classLabel: `${HERO_CLASS.name} (Pre-K)`,
    className: HERO_CLASS.name,
    teacher: teacherShort,
    teacherInitial: HERO_TEACHER.initial,
    teacherAvatarKey: "avatars/jemadel-staff-sarah",
    entranceKey: "schools/school-jemadel/entrance"
  },
  parent: {
    name: HERO_PARENT.name,
    firstName: "Sarah",
    initial: HERO_PARENT.initial,
    email: HERO_PARENT.email ?? "",
    phone: HERO_PARENT.phone,
    avatarKey: "avatars/jemadel-guardian-sarah-mwangi"
  },
  child: {
    name: HERO_CHILD.name,
    firstName: childFirst,
    initial: HERO_CHILD.initial,
    classLabel: `Pre-K · ${HERO_CLASS.name} Class`,
    avatarKey: "avatars/jemadel-child-leo"
  },
  siblings: [
    { name: "Leo Mwangi", classLabel: "Pre-K · Sunflowers Class", initial: "L", avatarKey: "avatars/jemadel-child-leo" },
    { name: "Maya Mwangi", classLabel: "Toddler · Sunbeams Class", initial: "M", avatarKey: "avatars/jemadel-child-maya" }
  ],
  subscription: {
    status: "Free Trial",
    trialDaysLeft: HERO_FAMILY.subscription.trialDaysLeft ?? 25,
    trialEnds: HERO_FAMILY.subscription.nextBillingDate ?? "1 November 2026",
    monthly: "TZS 25,000 / mo",
    method: HERO_FAMILY.subscription.paymentMethod ?? { provider: "M-Pesa", phone: HERO_PARENT.phone },
    history: [
      { date: "Nov 1, 2026", amount: "TZS 25,000", status: "Upcoming" },
      { date: "Oct 1, 2026", amount: "TZS 0", status: "Trial" },
      { date: "Sep 1, 2026", amount: "TZS 0", status: "Trial" }
    ] as ParentBillingHistoryRow[]
  },
  feed: {
    stories: [
      {
        id: "jemadel-obj-leo-tower",
        label: "Today",
        state: "new",
        thumbKey: "child-objects/jemadel-obj-leo-tower/slide-04",
        chip: "Creative Play",
        title: `${childFirst} built a tall tower today!`,
        body: "He showed great focus and patience while balancing the blocks. A wonderful moment of fine motor skill development — he counted each layer as he went.",
        teacher: teacherShort,
        teacherInitial: HERO_TEACHER.initial,
        teacherAvatarKey: "avatars/jemadel-staff-sarah",
        classLabel: `${teacherShort} · ${HERO_CLASS.name} Class`,
        postedAt: "Today, 10:30 AM",
        slides: [
          { mediaKey: "child-objects/jemadel-obj-leo-tower/slide-01", caption: "One block at a time — building the base." },
          { mediaKey: "child-objects/jemadel-obj-leo-tower/slide-02", caption: "Total focus. He counted every layer as he went." },
          { mediaKey: "child-objects/jemadel-obj-leo-tower/slide-03", caption: "The tower stands — almost as tall as Leo!" },
          { mediaKey: "child-objects/jemadel-obj-leo-tower/slide-04", caption: "So proud — a big fine-motor milestone." }
        ]
      },
      {
        id: "jemadel-obj-leo-garden",
        label: "Yesterday",
        state: "seen",
        thumbKey: "child-objects/jemadel-obj-leo-garden/cover",
        chip: "Outdoor Play",
        title: "Morning in the garden",
        body: `${childFirst} watered the bean seedlings and counted six new leaves all by himself. Gentle hands and careful counting — our little gardener.`,
        teacher: assistantShort,
        teacherInitial: "N",
        teacherAvatarKey: "avatars/jemadel-staff-beatrice",
        classLabel: `${assistantShort} · ${HERO_CLASS.name} Class`,
        postedAt: "Yesterday, 10:42 AM",
        slides: [
          { mediaKey: "child-objects/jemadel-obj-leo-garden/cover", caption: "Watering the bean seedlings with Zawadi." },
          { mediaKey: "child-objects/jemadel-obj-letter-tracing/cover", caption: "Then writing practice — tracing the letter L." }
        ]
      },
      {
        id: "jemadel-obj-circle-time",
        label: "Mon",
        state: "seen",
        thumbKey: "child-objects/jemadel-obj-circle-time/cover",
        chip: "Language",
        title: "Circle time storytelling",
        body: `During the story about the clever hare, ${childFirst} pointed out every animal by name.`,
        teacher: teacherShort,
        teacherInitial: HERO_TEACHER.initial,
        teacherAvatarKey: "avatars/jemadel-staff-sarah",
        classLabel: `${teacherShort} · ${HERO_CLASS.name} Class`,
        postedAt: "Monday, 9:15 AM",
        slides: [
          { mediaKey: "child-objects/jemadel-obj-circle-time/cover", caption: "Story time — the clever hare." },
          { mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", caption: "Then straight to the construction corner." }
        ]
      }
    ] as ParentStory[],
    hero: {
      mediaKey: "child-objects/jemadel-obj-leo-tower/cover",
      type: "art",
      chip: "Creative Play",
      title: `${childFirst} built a tall tower today!`,
      teacher: teacherShort,
      teacherInitial: HERO_TEACHER.initial,
      timeAgo: "2 hours ago",
      activity: "Building blocks",
      classLabel: `${teacherShort} · ${HERO_CLASS.name} Class`,
      postedAt: "Today, 10:30 AM",
      body: "He showed great focus and patience while balancing the blocks. A wonderful moment of fine motor skill development — he counted each layer as he went."
    } as ParentHeroStory,
    earlier: [
      {
        type: "outdoor",
        mediaKey: "child-objects/jemadel-obj-leo-garden/cover",
        chip: "Outdoor Play",
        title: "Morning in the garden",
        teacher: assistantShort,
        teacherInitial: "N",
        time: "10:42 AM",
        activity: "Outdoor play",
        text: `${childFirst} watered the bean seedlings and counted six new leaves all by himself.`
      },
      {
        type: "circle",
        mediaKey: "child-objects/jemadel-obj-circle-time/cover",
        chip: "Language",
        title: "Circle time storytelling",
        teacher: teacherShort,
        teacherInitial: HERO_TEACHER.initial,
        time: "9:15 AM",
        activity: "Circle time",
        text: `During the story about the clever hare, ${childFirst} pointed out every animal by name.`
      }
    ] as ParentFeedCard[]
  },
  growth: {
    highlight: {
      title: "Growing Confidence",
      body: `${childFirst} has been showing incredible initiative during morning circle time, volunteering to lead the weather song twice this week!`,
      observedBy: `Observed by ${teacherShort}`,
      period: "Oct 12–16"
    },
    devAreas: [
      {
        iconKey: "language",
        title: "Language",
        sub: "Expressive & Receptive",
        focus: "Expanding vocabulary",
        progress: 72,
        note: `${childFirst} is using full sentences to describe his artwork.`
      },
      {
        iconKey: "social",
        title: "Social Skills",
        sub: "Collaboration & Empathy",
        focus: "Peer play",
        progress: 58,
        note: "Practising block play with friends."
      },
      {
        iconKey: "fineMotor",
        title: "Fine Motor",
        sub: "Hand & Finger Control",
        focus: "Pencil grip",
        progress: 65,
        note: "Holding crayon with tripod grip."
      },
      {
        iconKey: "creativity",
        title: "Creativity",
        sub: "Art & Expression",
        focus: "Self-expression",
        progress: 80,
        note: "Choosing colours intentionally."
      }
    ] as ParentDevArea[],
    recentMilestones: [
      { iconKey: "star", label: "Fine Motor Skills", title: "First Letter Tracing", date: "Oct 15", teacher: teacherShort },
      { iconKey: "language", label: "Language", title: "Twenty-word count", date: "Oct 12", teacher: teacherShort },
      { iconKey: "award", label: "Social Skills", title: "Led morning circle song", date: "Oct 10", teacher: assistantShort }
    ] as ParentMilestone[],
    allMilestones: [
      { iconKey: "award", label: "Fine Motor Skills", title: "First Letter Tracing", date: "Oct 15", teacher: teacherShort },
      { iconKey: "award", label: "Language", title: "Counted to twenty independently", date: "Oct 12", teacher: teacherShort },
      { iconKey: "award", label: "Social Skills", title: "Led morning circle song", date: "Oct 10", teacher: assistantShort },
      { iconKey: "award", label: "Creativity", title: "Mixed primary colours to make orange", date: "Oct 3", teacher: teacherShort },
      { iconKey: "award", label: "Language", title: "Used a full sentence unprompted", date: "Sep 28", teacher: assistantShort },
      { iconKey: "award", label: "Fine Motor", title: "Tied a simple bow", date: "Sep 20", teacher: teacherShort }
    ] as ParentMilestone[],
    milestoneDetail: {
      mediaKey: "child-objects/jemadel-obj-letter-tracing/cover" as string | undefined,
      chip: "Fine Motor Skills",
      title: "First Letter Tracing",
      date: "October 15, 2026",
      teacher: teacherShort,
      teacherInitial: HERO_TEACHER.initial,
      note: `${childFirst} showed wonderful concentration today during our writing station activities. He successfully held his pencil with a proper tripod grip and traced the 'L' for his name completely independently. He was so proud to show his friends!`
    },
    devAreaDetail: {
      title: "Fine Motor Skills",
      sub: "Hand & Finger Control",
      progress: 65,
      focus: "Pencil grip and letter formation",
      milestonesThisTerm: 3,
      observations: [
        { date: "Oct 15", note: "Traced first letter independently.", teacher: teacherShort },
        { date: "Oct 10", note: "Used scissors to cut along a straight line.", teacher: teacherShort },
        { date: "Oct 5", note: "Threaded 8 beads onto a lace without help.", teacher: assistantShort },
        { date: "Sep 28", note: "Built a 10-block tower with careful placement.", teacher: teacherShort }
      ]
    }
  },
  inbox: {
    items: [
      {
        type: "message",
        avatar: HERO_TEACHER.initial,
        avatarKey: "avatars/jemadel-staff-sarah",
        name: teacherShort,
        time: "10:42 AM",
        preview: "He went down very easily today! Sleeping soundly right now.",
        unread: true
      },
      {
        type: "pickup",
        name: "Pickup Notice",
        time: "9:50 AM",
        preview: `Request to authorise Fatuma Mwangi to collect ${childFirst} today at 4:00 PM.`,
        unread: true
      },
      {
        type: "announcement",
        name: HERO_SCHOOL.name,
        time: "8:30 AM",
        preview: "Reminder: Tomorrow is Wear Yellow Day for our sunshine theme week.",
        unread: true
      },
      {
        type: "billing",
        name: "Hatua Subscription",
        time: "Yesterday",
        preview: "Your free trial ends in 25 days. Set up mobile money to continue."
      },
      {
        type: "message",
        avatar: "N",
        avatarKey: "avatars/jemadel-staff-beatrice",
        name: assistantShort,
        time: "Mon",
        preview: `${childFirst} did such a wonderful job in the garden this morning.`
      },
      {
        type: "system",
        name: "System",
        time: "Mon",
        preview: "Your family settings were updated successfully."
      }
    ] as ParentInboxItem[],
    thread: {
      teacher: teacherShort,
      teacherAvatarKey: "avatars/jemadel-staff-sarah",
      teacherRole: `${HERO_CLASS.name} Class Teacher · Online`,
      messages: [
        {
          from: "teacher",
          text: 'Hello! Just a quick reminder that tomorrow is "Wear Yellow Day" for our sunshine theme week. We hope Leo has something bright to wear!',
          time: "10:42 AM"
        },
        {
          from: "parent",
          text: "Thanks for the reminder! We'll make sure to find something yellow. How is Leo doing with his nap today?",
          time: "11:15 AM",
          read: true
        },
        {
          from: "teacher",
          text: "He went down very easily today! Sleeping soundly right now. We'll update the growth notes this afternoon.",
          time: "11:22 AM"
        }
      ] as ParentThreadMessage[],
      quickReplies: ["Ask about today's nap", "Request schedule", "Running late", "All good, thanks!"]
    },
    announcementDetail: {
      title: "Wear Yellow Day — Tomorrow",
      postedAt: "Today · 8:30 AM",
      body: `Dear ${HERO_CLASS.name} families,\n\nTomorrow is our special "Wear Yellow Day" as part of our sunshine and warmth theme week. We'd love all the children to come in something bright and sunny.\n\nDon't worry if yellow isn't in the wardrobe — any warm colour is very welcome. We'll be doing sunshine-themed art and songs throughout the day.`,
      footer: `${HERO_SCHOOL.name} · ${teacherShort}, Class Teacher`
    },
    incident: {
      title: "Minor fall during outdoor play",
      reportedAt: `Today · 11:15 AM · ${teacherShort}`,
      body: `${childFirst} had a small trip during outdoor play at approximately 11:00 AM. He scraped his left knee on the paving. First aid was applied — the area was cleaned and a small plaster was put in place.\n\n${childFirst} settled quickly and rejoined his friends within a few minutes. He is comfortable and in good spirits. No further medical attention is required, but please check the area this evening.`,
      reportedBy: teacherShort,
      severity: "Minor"
    }
  },
  schoolHub: {
    announcements: [
      {
        title: "Wear Yellow Day — Tomorrow",
        date: "Today",
        preview: 'Tomorrow is our special "Wear Yellow Day" as part of our sunshine theme week.',
        unread: true
      },
      {
        title: "Parent Meeting — 28 October",
        date: "Monday",
        preview: `We warmly invite all ${HERO_CLASS.name} parents to join us for our mid-term catch-up.`
      },
      {
        title: "Holiday dates confirmed",
        date: "Oct 10",
        preview: "Term ends Friday 8 November. Term 2 begins Monday 13 January 2027."
      },
      {
        title: "New fire drill — 20 October",
        date: "Oct 8",
        preview: "We will be conducting our routine fire drill on Monday 20 October at 10:00 AM."
      }
    ] as ParentAnnouncement[],
    termLabel: `Term 1: 9 September – 8 November 2026 · ${HERO_CLASS.name} Class`,
    schedule: [
      { date: "22 Oct", day: "Wed", title: "Wear Yellow Day", type: "fun" },
      { date: "28 Oct", day: "Tue", title: "Parent Mid-Term Meeting", type: "meeting" },
      { date: "8 Nov", day: "Fri", title: "Last day of Term 1", type: "term" },
      { date: "11 Nov", day: "Mon", title: "School closed — Remembrance", type: "holiday" },
      { date: "13 Jan", day: "Mon", title: "First day of Term 2", type: "term" }
    ] as ParentScheduleEvent[],
    pickupContacts: [
      { name: "Sarah Mwangi", role: "Mother", relation: "Primary account", initial: "S", canPickup: true, primary: true, avatarKey: "avatars/jemadel-guardian-sarah-mwangi" },
      { name: "David Mwangi", role: "Father", relation: "Full access", initial: "D", canPickup: true, avatarKey: "avatars/jemadel-guardian-david" },
      { name: "Fatuma Mwangi", role: "Grandmother", relation: "View only", initial: "F", canPickup: false, avatarKey: "avatars/jemadel-guardian-fatuma" }
    ] as ParentPickupContact[],
    pickupRequest: {
      contactAvatarKey: "avatars/jemadel-guardian-fatuma",
      contactName: "Fatuma Mwangi",
      contactRelation: "Grandmother · Authorised contact",
      contactInitial: "F",
      requestedBy: `${teacherShort} (Gate)`,
      time: "4:02 PM"
    },
    guardians: [
      { name: "You (Mother)", role: "Primary Account · Full Access", initial: "Y", primary: true, avatarKey: "avatars/jemadel-guardian-sarah-mwangi" },
      { name: "David Mwangi", role: "Father · Full Access", initial: "D", avatarKey: "avatars/jemadel-guardian-david" },
      { name: "Fatuma Mwangi", role: "Grandmother · View Only", initial: "F", avatarKey: "avatars/jemadel-guardian-fatuma" }
    ] as ParentGuardianRow[],
    audit: [
      { iconKey: "invite", text: "You invited Fatuma Mwangi as Grandmother", date: "Oct 14, 2:10 PM" },
      { iconKey: "accepted", text: "Fatuma Mwangi accepted the invitation", date: "Oct 14, 3:45 PM" },
      { iconKey: "permissions", text: "You changed David Mwangi's permissions", date: "Oct 12, 9:30 AM" },
      { iconKey: "shared", text: `You shared ${childFirst}'s milestone with the family circle`, date: "Oct 10, 4:12 PM" },
      { iconKey: "invite", text: "You invited David Mwangi as Father", date: "Sep 5, 11:00 AM" }
    ] as ParentAuditEntry[]
  }
};

export type ParentApp = typeof parentApp;
export type ParentChildId = "leo" | "maya";

// ─── Maya's view (Toddler · Sunbeams · Mrs. Ndono) ───────────────────────────
// Child-scoped content that swaps when the parent switches profiles.

const mayaChild = {
  name: "Maya Mwangi",
  firstName: "Maya",
  initial: "M",
  classLabel: "Toddler · Sunbeams Class",
  avatarKey: "avatars/jemadel-child-maya"
};

const mayaSchool = {
  ...parentApp.school,
  classLabel: "Sunbeams (Toddler)",
  className: "Sunbeams",
  teacher: assistantShort,
  teacherInitial: "N",
  teacherAvatarKey: "avatars/jemadel-staff-beatrice"
};

const mayaFeed = {
  stories: [
    {
      id: "jemadel-obj-maya-texture",
      label: "Today",
      state: "new",
      thumbKey: "child-objects/jemadel-obj-blocks-corner/cover",
      chip: "Sensory Play",
      title: "Maya explored the texture table today!",
      body: "She squished the play dough, patted the dry beans, and told us the cotton was \"soft soft\" — two words together, all on her own.",
      teacher: assistantShort,
      teacherInitial: "N",
      teacherAvatarKey: "avatars/jemadel-staff-beatrice",
      classLabel: `${assistantShort} · Sunbeams Class`,
      postedAt: "Today, 11:15 AM",
      slides: [
        { mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", caption: "Little hands, big discoveries at the texture table." },
        { mediaKey: "schools/school-jemadel/classroom", caption: "The Sunbeams room in full flow this morning." }
      ]
    },
    {
      id: "jemadel-obj-maya-garden",
      label: "Yesterday",
      state: "seen",
      thumbKey: "child-objects/jemadel-obj-leo-garden/cover",
      chip: "Outdoor Play",
      title: "Herb garden sniff walk",
      body: "Maya smelled the mint and basil leaves, wrinkled her nose at the rosemary, and giggled every single time.",
      teacher: assistantShort,
      teacherInitial: "N",
      teacherAvatarKey: "avatars/jemadel-staff-beatrice",
      classLabel: `${assistantShort} · Sunbeams Class`,
      postedAt: "Yesterday, 10:05 AM",
      slides: [
        { mediaKey: "child-objects/jemadel-obj-leo-garden/cover", caption: "Out among the seedlings and herbs." }
      ]
    },
    {
      id: "jemadel-obj-maya-painting",
      label: "Mon",
      state: "seen",
      thumbKey: "child-objects/jemadel-obj-amani-painting/cover",
      chip: "Creativity",
      title: "First finger painting",
      body: "Blue, then yellow, then everywhere. Maya's first proper painting session was a joyful mess.",
      teacher: assistantShort,
      teacherInitial: "N",
      teacherAvatarKey: "avatars/jemadel-staff-beatrice",
      classLabel: `${assistantShort} · Sunbeams Class`,
      postedAt: "Monday, 10:20 AM",
      slides: [
        { mediaKey: "child-objects/jemadel-obj-amani-painting/cover", caption: "Paint on paper, paint on fingers, joy everywhere." }
      ]
    }
  ] as ParentStory[],
  hero: {
    type: "circle",
    mediaKey: "child-objects/jemadel-obj-blocks-corner/cover",
    chip: "Sensory Play",
    title: "Maya explored the texture table today!",
    teacher: assistantShort,
    teacherInitial: "N",
    timeAgo: "1 hour ago",
    activity: "Sensory play",
    classLabel: `${assistantShort} · Sunbeams Class`,
    postedAt: "Today, 11:15 AM",
    body: "She squished the play dough, patted the dry beans, and told us the cotton was \"soft soft\" — two words together, all on her own. A lovely burst of language during sensory time."
  } as ParentHeroStory,
  earlier: [
    {
      type: "garden",
      mediaKey: "child-objects/jemadel-obj-leo-garden/cover",
      chip: "Outdoor Play",
      title: "Herb garden sniff walk",
      teacher: assistantShort,
      teacherInitial: "N",
      time: "10:05 AM",
      activity: "Outdoor play",
      text: "Maya smelled the mint and basil leaves, wrinkled her nose at the rosemary, and giggled every single time."
    },
    {
      type: "lunch",
      mediaKey: "schools/school-jemadel/classroom",
      chip: "Independence",
      title: "Snack time, all by herself",
      teacher: assistantShort,
      teacherInitial: "N",
      time: "9:30 AM",
      activity: "Snack time",
      text: "Maya held her cup with both hands and finished her mango pieces using the little fork — no help needed today."
    }
  ] as ParentFeedCard[]
};

const mayaGrowth = {
  highlight: {
    title: "Finding Her Words",
    body: "Maya has started joining two words together this week — \"more juice\", \"soft soft\", \"Maya do\". Her little sentences are arriving right on time and full of personality!",
    observedBy: `Observed by ${assistantShort}`,
    period: "Oct 12–16"
  },
  devAreas: [
    {
      iconKey: "language",
      title: "Early Language",
      sub: "First Words & Phrases",
      focus: "Two-word phrases",
      progress: 45,
      note: "Joining words: \"more juice\", \"Maya do\"."
    },
    {
      iconKey: "social",
      title: "Social & Play",
      sub: "Sharing & Turn-Taking",
      focus: "Parallel play",
      progress: 50,
      note: "Plays happily alongside Baraka at the block basket."
    },
    {
      iconKey: "fineMotor",
      title: "Motor Skills",
      sub: "Big & Small Movements",
      focus: "Climbing & spoon grip",
      progress: 62,
      note: "Climbed the play frame ladder unassisted."
    },
    {
      iconKey: "creativity",
      title: "Curiosity",
      sub: "Exploring & Discovering",
      focus: "Sensory exploration",
      progress: 58,
      note: "Investigates every texture basket thoroughly."
    }
  ] as ParentDevArea[],
  recentMilestones: [
    { iconKey: "star", label: "Early Language", title: "First two-word sentence", date: "Oct 14", teacher: assistantShort },
    { iconKey: "award", label: "Motor Skills", title: "Climbed the play frame", date: "Oct 11", teacher: assistantShort },
    { iconKey: "award", label: "Independence", title: "Used a spoon all by herself", date: "Oct 8", teacher: assistantShort }
  ] as ParentMilestone[],
  allMilestones: [
    { iconKey: "award", label: "Early Language", title: "First two-word sentence", date: "Oct 14", teacher: assistantShort },
    { iconKey: "award", label: "Motor Skills", title: "Climbed the play frame", date: "Oct 11", teacher: assistantShort },
    { iconKey: "award", label: "Independence", title: "Used a spoon all by herself", date: "Oct 8", teacher: assistantShort },
    { iconKey: "award", label: "Social & Play", title: "First turn-taking game", date: "Sep 30", teacher: assistantShort },
    { iconKey: "award", label: "Early Language", title: "Named five animals", date: "Sep 22", teacher: assistantShort }
  ] as ParentMilestone[],
  milestoneDetail: {
    mediaKey: undefined as string | undefined,
    chip: "Early Language",
    title: "First Two-Word Sentence",
    date: "October 14, 2026",
    teacher: assistantShort,
    teacherInitial: "N",
    note: "During snack time Maya lifted her cup and said \"more juice\" — clear as a bell. She spent the rest of the morning trying out new pairs: \"soft soft\", \"Maya do\". We celebrated every one with her."
  },
  devAreaDetail: {
    title: "Early Language",
    sub: "First Words & Phrases",
    progress: 45,
    focus: "Two-word phrases and naming",
    milestonesThisTerm: 2,
    observations: [
      { date: "Oct 14", note: "Said \"more juice\" — her first two-word sentence.", teacher: assistantShort },
      { date: "Oct 9", note: "Named five animals in the picture book.", teacher: assistantShort },
      { date: "Oct 2", note: "Waved and said \"bye bye teacher\" at pickup.", teacher: assistantShort },
      { date: "Sep 25", note: "Pointed and named \"ball\" and \"cup\" unprompted.", teacher: assistantShort }
    ]
  }
};

// Registry for the child switcher (Instagram-style profile switching).
export const parentChildren = [
  { id: "leo" as const, ...parentApp.child, accent: "leo" as const },
  { id: "maya" as const, ...mayaChild, accent: "maya" as const }
];

export function getParentApp(childId: ParentChildId = "leo"): ParentApp {
  if (childId === "maya") {
    return {
      ...parentApp,
      child: mayaChild,
      school: mayaSchool,
      feed: mayaFeed,
      growth: mayaGrowth
    };
  }
  return parentApp;
}

export { JEMADEL as parentSchool };
