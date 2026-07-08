// Canonical demo world - single source of truth for every Hatua surface.
//
// Two schools:
//   1. Jemadel Cuddles  - the hero school (first prospective client); richest data.
//      Every mobile-app flow and the director/teacher dashboards centre on it.
//   2. Bumblebees Nursery - second school (mirrors the Supabase pilot seed);
//      proves multi-tenancy on the internal admin surface.

export interface DemoStaff {
  id: string;
  name: string;
  shortName: string;
  initial: string;
  email: string;
  role: "director" | "lead_teacher" | "assistant_teacher";
  classNames: string[];
}

export interface DemoClass {
  id: string;
  name: string;
  ageRange: string;
  leadTeacher: string;
  assistantTeachers: string[];
}

export interface DemoGuardian {
  id: string;
  name: string;
  initial: string;
  relationship: string;
  access: "primary" | "full" | "view_only";
  phone: string;
  email?: string;
  canPickup: boolean;
}

export interface DemoChild {
  id: string;
  name: string;
  firstName: string;
  initial: string;
  className: string;
  familyId: string;
}

export interface DemoFamily {
  id: string;
  name: string;
  guardians: DemoGuardian[];
  subscription: {
    status: "trial" | "active" | "pending";
    amountTzs: number;
    trialDaysLeft?: number;
    nextBillingDate?: string;
    paymentMethod?: { provider: string; phone: string };
  };
  inviteStatus: "accepted" | "pending" | "not_sent";
  inviteCode?: string;
}

export interface DemoSchool {
  id: string;
  name: string;
  location: string;
  directorName: string;
  classes: DemoClass[];
  staff: DemoStaff[];
  children: DemoChild[];
  families: DemoFamily[];
}

// ─── Jemadel Cuddles - hero school ────────────────────────────────────────────

export const JEMADEL: DemoSchool = {
  id: "school-jemadel",
  name: "Jemadel Cuddles",
  location: "Dar es Salaam, Mikocheni",
  directorName: "Neema Joseph",
  classes: [
    {
      id: "jemadel-sunflowers",
      name: "Sunflowers",
      ageRange: "4-5 years",
      leadTeacher: "Sarah Komba",
      assistantTeachers: ["Peter Mushi"]
    },
    {
      id: "jemadel-sunbeams",
      name: "Sunbeams",
      ageRange: "2-3 years",
      leadTeacher: "Beatrice Ndono",
      assistantTeachers: []
    }
  ],
  staff: [
    {
      id: "jemadel-staff-neema",
      name: "Neema Joseph",
      shortName: "Mrs. Neema",
      initial: "N",
      email: "neema@jemadelcuddles.test",
      role: "director",
      classNames: ["School-wide"]
    },
    {
      id: "jemadel-staff-sarah",
      name: "Sarah Komba",
      shortName: "Ms. Sarah",
      initial: "S",
      email: "sarah@jemadelcuddles.test",
      role: "lead_teacher",
      classNames: ["Sunflowers"]
    },
    {
      id: "jemadel-staff-beatrice",
      name: "Beatrice Ndono",
      shortName: "Mrs. Ndono",
      initial: "B",
      email: "beatrice@jemadelcuddles.test",
      role: "lead_teacher",
      classNames: ["Sunbeams"]
    },
    {
      id: "jemadel-staff-peter",
      name: "Peter Mushi",
      shortName: "Mr. Peter",
      initial: "P",
      email: "peter@jemadelcuddles.test",
      role: "assistant_teacher",
      classNames: ["Sunflowers"]
    }
  ],
  children: [
    { id: "jemadel-child-leo", name: "Leo Mwangi", firstName: "Leo", initial: "L", className: "Sunflowers", familyId: "jemadel-family-mwangi" },
    { id: "jemadel-child-maya", name: "Maya Mwangi", firstName: "Maya", initial: "M", className: "Sunbeams", familyId: "jemadel-family-mwangi" },
    { id: "jemadel-child-amani", name: "Amani Hassan", firstName: "Amani", initial: "A", className: "Sunflowers", familyId: "jemadel-family-hassan" },
    { id: "jemadel-child-zawadi", name: "Zawadi Bakari", firstName: "Zawadi", initial: "Z", className: "Sunflowers", familyId: "jemadel-family-bakari" },
    { id: "jemadel-child-imani", name: "Imani Temu", firstName: "Imani", initial: "I", className: "Sunflowers", familyId: "jemadel-family-temu" },
    { id: "jemadel-child-baraka", name: "Baraka John", firstName: "Baraka", initial: "B", className: "Sunbeams", familyId: "jemadel-family-john" }
  ],
  families: [
    {
      id: "jemadel-family-mwangi",
      name: "Mwangi family",
      guardians: [
        {
          id: "jemadel-guardian-sarah-mwangi",
          name: "Sarah Mwangi",
          initial: "S",
          relationship: "Mother",
          access: "primary",
          phone: "+255 712 345 678",
          email: "sarah.mwangi@gmail.com",
          canPickup: true
        },
        {
          id: "jemadel-guardian-david",
          name: "David Mwangi",
          initial: "D",
          relationship: "Father",
          access: "full",
          phone: "+255 713 222 431",
          canPickup: true
        },
        {
          id: "jemadel-guardian-fatuma",
          name: "Fatuma Mwangi",
          initial: "F",
          relationship: "Grandmother",
          access: "view_only",
          phone: "+255 715 908 112",
          canPickup: false
        }
      ],
      subscription: {
        status: "trial",
        amountTzs: 25000,
        trialDaysLeft: 25,
        nextBillingDate: "1 November 2026",
        paymentMethod: { provider: "M-Pesa", phone: "+255 712 345 678" }
      },
      inviteStatus: "accepted"
    },
    {
      id: "jemadel-family-hassan",
      name: "Hassan family",
      guardians: [
        {
          id: "jemadel-guardian-amina",
          name: "Amina Hassan",
          initial: "A",
          relationship: "Mother",
          access: "primary",
          phone: "+255 714 118 764",
          canPickup: true
        }
      ],
      subscription: {
        status: "active",
        amountTzs: 25000,
        nextBillingDate: "1 November 2026",
        paymentMethod: { provider: "M-Pesa", phone: "+255 714 118 764" }
      },
      inviteStatus: "accepted"
    },
    {
      id: "jemadel-family-bakari",
      name: "Bakari family",
      guardians: [
        {
          id: "jemadel-guardian-grace-bakari",
          name: "Grace Bakari",
          initial: "G",
          relationship: "Mother",
          access: "primary",
          phone: "+255 716 553 290",
          canPickup: true
        }
      ],
      subscription: { status: "trial", amountTzs: 25000, trialDaysLeft: 5 },
      inviteStatus: "accepted"
    },
    {
      id: "jemadel-family-temu",
      name: "Temu family",
      guardians: [
        {
          id: "jemadel-guardian-josephine",
          name: "Josephine Temu",
          initial: "J",
          relationship: "Mother",
          access: "primary",
          phone: "+255 718 402 655",
          canPickup: true
        },
        {
          id: "jemadel-guardian-elias",
          name: "Elias Temu",
          initial: "E",
          relationship: "Father",
          access: "full",
          phone: "+255 718 402 656",
          canPickup: true
        }
      ],
      subscription: {
        status: "active",
        amountTzs: 25000,
        nextBillingDate: "1 November 2026",
        paymentMethod: { provider: "Tigo Pesa", phone: "+255 718 402 655" }
      },
      inviteStatus: "accepted"
    },
    {
      id: "jemadel-family-john",
      name: "John family",
      guardians: [],
      subscription: { status: "pending", amountTzs: 25000 },
      inviteStatus: "pending",
      inviteCode: "BARA26"
    }
  ]
};

// ─── Bumblebees Nursery - second school (mirrors the Supabase pilot seed) ─────

export const BUMBLEBEES: DemoSchool = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "Bumblebees Nursery",
  location: "Dar es Salaam, Masaki",
  directorName: "Grace Mrema",
  classes: [
    {
      id: "00000000-0000-4000-8000-000000000101",
      name: "Bumblebees",
      ageRange: "3-4 years",
      leadTeacher: "Sarah John",
      assistantTeachers: ["Mary Peter"]
    },
    {
      id: "00000000-0000-4000-8000-000000000102",
      name: "Butterflies",
      ageRange: "4-5 years",
      leadTeacher: "Not assigned",
      assistantTeachers: []
    }
  ],
  staff: [
    {
      id: "00000000-0000-4000-8000-000000000201",
      name: "Grace Mrema",
      shortName: "Mrs. Grace",
      initial: "G",
      email: "director@bumblebees.test",
      role: "director",
      classNames: ["School-wide"]
    },
    {
      id: "00000000-0000-4000-8000-000000000202",
      name: "Sarah John",
      shortName: "Ms. Sarah J.",
      initial: "S",
      email: "sarah@bumblebees.test",
      role: "lead_teacher",
      classNames: ["Bumblebees"]
    },
    {
      id: "00000000-0000-4000-8000-000000000203",
      name: "Mary Peter",
      shortName: "Ms. Mary",
      initial: "M",
      email: "mary@bumblebees.test",
      role: "assistant_teacher",
      classNames: ["Bumblebees"]
    }
  ],
  children: [
    {
      id: "00000000-0000-4000-8000-000000000701",
      name: "Aisha Mwangi",
      firstName: "Aisha",
      initial: "A",
      className: "Bumblebees",
      familyId: "00000000-0000-4000-8000-000000000401"
    },
    {
      id: "00000000-0000-4000-8000-000000000702",
      name: "Daniel Kato",
      firstName: "Daniel",
      initial: "D",
      className: "Bumblebees",
      familyId: "00000000-0000-4000-8000-000000000402"
    },
    {
      id: "00000000-0000-4000-8000-000000000703",
      name: "Zara Said",
      firstName: "Zara",
      initial: "Z",
      className: "Butterflies",
      familyId: "00000000-0000-4000-8000-000000000403"
    }
  ],
  families: [
    {
      id: "00000000-0000-4000-8000-000000000401",
      name: "Mwangi family (Bumblebees)",
      guardians: [
        {
          id: "bumblebees-guardian-maria",
          name: "Maria Mwangi",
          initial: "M",
          relationship: "Mother",
          access: "primary",
          phone: "+255 754 111 222",
          canPickup: true
        },
        {
          id: "bumblebees-guardian-daniel",
          name: "Daniel Mwangi",
          initial: "D",
          relationship: "Father",
          access: "full",
          phone: "+255 754 111 223",
          canPickup: true
        }
      ],
      subscription: { status: "trial", amountTzs: 18000, trialDaysLeft: 12, nextBillingDate: "15 June 2026" },
      inviteStatus: "accepted"
    },
    {
      id: "00000000-0000-4000-8000-000000000402",
      name: "Kato family",
      guardians: [
        {
          id: "bumblebees-guardian-neema",
          name: "Neema Kato",
          initial: "N",
          relationship: "Mother",
          access: "primary",
          phone: "+255 755 333 444",
          canPickup: true
        },
        {
          id: "bumblebees-guardian-anna",
          name: "Bibi Anna",
          initial: "B",
          relationship: "Grandmother",
          access: "view_only",
          phone: "+255 755 333 445",
          canPickup: true
        }
      ],
      subscription: {
        status: "active",
        amountTzs: 18000,
        nextBillingDate: "1 July 2026",
        paymentMethod: { provider: "M-Pesa", phone: "+255 755 333 444" }
      },
      inviteStatus: "accepted"
    },
    {
      id: "00000000-0000-4000-8000-000000000403",
      name: "Said family",
      guardians: [],
      subscription: { status: "pending", amountTzs: 18000 },
      inviteStatus: "pending",
      inviteCode: "ZARA26"
    }
  ]
};

export const DEMO_SCHOOLS: DemoSchool[] = [JEMADEL, BUMBLEBEES];

// Convenience identities used across surfaces
export const HERO_SCHOOL = JEMADEL;
export const HERO_TEACHER = JEMADEL.staff[1]; // Ms. Sarah (Sarah Komba)
export const HERO_ASSISTANT = JEMADEL.staff[3]; // Mr. Peter (Peter Mushi)
export const HERO_DIRECTOR = JEMADEL.staff[0]; // Neema Joseph
export const HERO_CLASS = JEMADEL.classes[0]; // Sunflowers
export const HERO_CHILD = JEMADEL.children[0]; // Leo Mwangi
export const HERO_PARENT = JEMADEL.families[0].guardians[0]; // Sarah Mwangi
export const HERO_FAMILY = JEMADEL.families[0]; // Mwangi family
