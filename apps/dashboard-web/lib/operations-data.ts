export const directorCommunications = {
  announcements: [
    {
      title: "Friday water play reminder",
      audience: "All Bumblebees families",
      channel: "WhatsApp + app inbox",
      status: "scheduled",
      sendAt: "Thu 16:00",
      body: "Pack a labelled towel and extra clothes."
    },
    {
      title: "Parent trial activation nudge",
      audience: "1 pending family",
      channel: "WhatsApp",
      status: "queued",
      sendAt: "Today 14:00",
      body: "Reminder with fallback invitation code."
    }
  ],
  metrics: {
    sentToday: 6,
    delivered: "100%",
    pending: 1
  }
};

export const directorSafeguarding = {
  incidents: [
    {
      child: "Aisha Mwangi",
      type: "Health note",
      status: "acknowledged",
      owner: "Sarah John",
      detail: "Mild cough noted after outdoor play. Parent acknowledged direct message."
    },
    {
      child: "Daniel Kato",
      type: "Pickup verification",
      status: "clear",
      owner: "Grace Mrema",
      detail: "No ad-hoc pickup requests active."
    }
  ],
  metrics: {
    openSensitiveThreads: 0,
    pendingAcknowledgements: 0,
    pickupAlerts: 0
  }
};

export const directorReports = {
  contentCoverage: [
    { label: "Bumblebees", value: "3 children covered", detail: "5 Feed items this week" },
    { label: "Butterflies", value: "1 child pending", detail: "Needs first weekly observation" }
  ],
  conversion: [
    { label: "Trial families", value: "2", detail: "Full access active" },
    { label: "Paid families", value: "1", detail: "Hatua subscription active" },
    { label: "Pending invite", value: "1", detail: "School follow-up recommended" }
  ]
};

export const directorSettings = {
  school: [
    { label: "School profile", value: "Bumblebees Nursery", detail: "Dar es Salaam, Masaki" },
    { label: "Certification", value: "Not certified", detail: "Certification is optional and not part of launch gating" },
    { label: "Content policy", value: "Director oversight disclosed", detail: "Sensitive content stays direct-message only" }
  ],
  launchControls: [
    "Teacher invitations require class assignment.",
    "Parent invitations use WhatsApp plus fallback codes.",
    "No school-fee or bursar features are enabled."
  ]
};

export const teacherInbox = {
  threads: [
    {
      family: "Maria Mwangi",
      child: "Aisha Mwangi",
      subject: "Counting activity",
      status: "unread",
      lastMessage: "Thank you, she talked about the baskets at home."
    },
    {
      family: "Neema Kato",
      child: "Daniel Kato",
      subject: "Friday water play",
      status: "replied",
      lastMessage: "Extra clothes are packed."
    }
  ]
};

export const teacherReports = {
  weekly: [
    { label: "Feed items", value: "5", detail: "Across Bumblebees this week" },
    { label: "Quiet children flagged", value: "0", detail: "Every child has at least one item" },
    { label: "Direct messages", value: "1", detail: "Sensitive health note handled outside Feed" }
  ],
  categories: [
    { label: "Numeracy and reasoning", value: "2" },
    { label: "Language and literacy", value: "2" },
    { label: "Creative expression", value: "1" }
  ]
};

export const internalBilling = {
  subscriptions: [
    {
      family: "Mwangi family",
      guardian: "Maria Mwangi",
      status: "trial",
      amount: "TZS 18,000",
      nextBilling: "15 June 2026",
      supportState: "No action"
    },
    {
      family: "Kato family",
      guardian: "Neema Kato",
      status: "active",
      amount: "TZS 18,000",
      nextBilling: "1 July 2026",
      supportState: "Paid"
    }
  ],
  attempts: [
    { family: "Kato family", provider: "M-Pesa", amount: "TZS 18,000", status: "succeeded", time: "Yesterday 09:12" },
    { family: "Mwangi family", provider: "Not selected", amount: "TZS 0", status: "trial", time: "12 days left" }
  ]
};

export const internalFamilies = [
  {
    family: "Mwangi family",
    guardian: "Maria Mwangi",
    childContext: "Aisha Mwangi · Bumblebees Nursery",
    billing: "Trial · 12 days left",
    boundary: "No child Feed browsing from internal admin"
  },
  {
    family: "Kato family",
    guardian: "Neema Kato",
    childContext: "Daniel Kato · Bumblebees Nursery",
    billing: "Active · M-Pesa",
    boundary: "Billing support only"
  }
];

export const internalSupport = [
  {
    ticket: "SUP-1001",
    family: "Mwangi family",
    category: "Payment method setup",
    status: "waiting_on_parent",
    summary: "Parent has not selected mobile money method before trial conversion."
  },
  {
    ticket: "SUP-1000",
    family: "Kato family",
    category: "Receipt request",
    status: "resolved",
    summary: "Receipt sent for Hatua subscription payment."
  }
];

export const internalAudit = [
  { actor: "Grace Mrema", action: "resent_parent_invitation", target: "Mwangi family", time: "Today 10:40" },
  { actor: "Hatua Billing", action: "viewed_subscription", target: "Kato family", time: "Yesterday 14:12" },
  { actor: "Sarah John", action: "published_child_object", target: "Aisha Mwangi", time: "Yesterday 09:42" }
];

export const internalSettings = [
  { label: "Internal access", value: "Super admin + billing support", detail: "Role gates must be enforced by Supabase RLS and app auth" },
  { label: "Impersonation", value: "Ticket-bound only", detail: "Requires reason, expiry, and audit event" },
  { label: "Billing boundary", value: "Hatua subscriptions only", detail: "No school tuition or fee invoice operations" }
];
