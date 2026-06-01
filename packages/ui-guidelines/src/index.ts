export const requiredThreadDisclosure =
  "Visible to school director for safeguarding.";

export const publishingTrackGuidance = {
  hourly_queue: {
    label: "Daily moment",
    description: "Regular class content reviewed in the hourly queue before parents see it.",
    feedEligible: true,
    sensitiveEligible: false
  },
  publish_now_to_feed: {
    label: "Special moment",
    description: "Celebratory breakthrough content that can appear in the Feed immediately.",
    feedEligible: true,
    sensitiveEligible: false
  },
  direct_message: {
    label: "Private message",
    description: "Sensitive communication for incidents, illness, pickup, or behavioural concerns. Never appears in the Feed.",
    feedEligible: false,
    sensitiveEligible: true
  }
} as const;

export const sensitiveActionRules = {
  incidentReportRequiresConfirmation: true,
  healthConcernRequiresConfirmation: true,
  parentCallRequiresGuardianConfirmation: true,
  unpublishRequiresReason: true,
  internalAdminManualBillingActionsRequireMfa: true,
  supportImpersonationRequiresReason: true
} as const;

export const copyRules = {
  distinguishHatuaSubscriptionFromSchoolTuition: true,
  avoidGuiltLanguage: true,
  avoidDarkPatternUrgency: true,
  neverShowSensitiveContentInFeed: true,
  noSchoolFeeSurface: true
} as const;

