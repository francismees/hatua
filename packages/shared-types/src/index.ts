export type UUID = string;
export type ISODate = string;
export type ISODateTime = string;
export type TZSCents = number;

export type SchoolRole =
  | "director"
  | "lead_teacher"
  | "assistant_teacher"
  | "admin"
  | "gate"
  | "librarian";

export type InternalRole = "super_admin" | "billing_department" | "customer_success";

export type GuardianRelationship =
  | "mother"
  | "father"
  | "step_mother"
  | "step_father"
  | "grandmother"
  | "grandfather"
  | "aunt"
  | "uncle"
  | "godparent"
  | "sibling"
  | "family_friend"
  | "nanny_caregiver"
  | "other";

export type GuardianRole = "parent" | "guardian";

export type SubscriptionStatus =
  | "trial"
  | "active"
  | "in_grace"
  | "paused"
  | "cancelled"
  | "lapsed";

export type SubscriptionTier = "one_child" | "two_children" | "three_children" | "four_plus";

export type PaymentMethodType = "mpesa" | "tigo_pesa" | "airtel_money" | "halotel_pesa" | "bank";

export type ChildObjectType =
  | "text_observation"
  | "photo"
  | "work_scan"
  | "daily_report"
  | "routine_card"
  | "incident_report"
  | "health_concern"
  | "pickup_request"
  | "school_announcement"
  | "system_notification";

export type DevelopmentCategory =
  | "kindness"
  | "social_engagement"
  | "emotional_regulation"
  | "manners"
  | "participation"
  | "independence"
  | "language_and_literacy"
  | "numeracy_and_reasoning"
  | "creative_expression"
  | "motor_skills"
  | "hygiene_and_self_care"
  | "health_and_routine"
  | "general_observation";

export type PublishStatus = "draft" | "queued" | "published" | "archived" | "deleted";
export type PublishTrack = "hourly_queue" | "publish_now_to_feed" | "direct_message";

export type AttendanceStatus = "present" | "absent" | "late" | "picked_up" | "early_departure";

export interface AuditEvent {
  eventId: UUID;
  actorId: UUID;
  actorType: "guardian" | "staff" | "internal_admin" | "system";
  action: string;
  targetType: string;
  targetId: UUID;
  before?: unknown;
  after?: unknown;
  reason?: string;
  createdAt: ISODateTime;
}

export interface GuardianPermissions {
  viewDailyContent: boolean;
  viewBehaviourAndIncidentNotes: boolean;
  viewGrowthTracking: boolean;
  viewAttendance: boolean;
  viewSchoolAnnouncements: boolean;
  receiveNotifications: boolean;
  reactToContent: boolean;
  messageTeachers: boolean;
  manageHatuaSubscription: boolean;
  signPermissions: boolean;
  pickupChild: boolean;
  inviteOrModifyGuardians: boolean;
  removeGuardians: boolean;
  changeSubscriptionSettings: boolean;
}

export interface Family {
  familyId: UUID;
  billingStatus: SubscriptionStatus;
  createdAt: ISODateTime;
}

export interface Guardian {
  guardianId: UUID;
  relationship: GuardianRelationship;
  role: GuardianRole;
  displayName: string;
  phone?: string;
  email?: string;
  whatsappNumber?: string;
  notificationPreferences: Record<string, boolean>;
  createdAt: ISODateTime;
  removedAt?: ISODateTime;
}

export interface GuardianFamilyMembership {
  membershipId: UUID;
  familyId: UUID;
  guardianId: UUID;
  permissions: GuardianPermissions;
  invitedByGuardianId?: UUID;
  createdAt: ISODateTime;
}

export interface Child {
  childId: UUID;
  familyId: UUID;
  schoolId: UUID;
  classId: UUID;
  name: string;
  dateOfBirth: ISODate;
  enrolledAt: ISODate;
  withdrewAt?: ISODate;
}

export interface School {
  schoolId: UUID;
  name: string;
  location: string;
  certificationStatus: "not_certified" | "certified" | "pending" | "lapsed";
  createdAt: ISODateTime;
}

export interface Class {
  classId: UUID;
  schoolId: UUID;
  name: string;
  leadTeacherId?: UUID;
  assistantTeacherIds: UUID[];
  createdAt: ISODateTime;
}

export interface StaffMember {
  staffId: UUID;
  schoolId: UUID;
  name: string;
  email: string;
  role: SchoolRole;
  deactivatedAt?: ISODateTime;
}

export interface LessonPlanActivity {
  activityId: UUID;
  startTime: string;
  endTime: string;
  name: string;
  category?: string;
  leadTeacherId?: UUID;
  status: "planned" | "active" | "completed" | "cancelled";
}

export interface LessonPlanInstance {
  instanceId: UUID;
  classId: UUID;
  date: ISODate;
  templateId?: UUID;
  activities: LessonPlanActivity[];
  publishedToParentsAt?: ISODateTime;
  lastEditedAt: ISODateTime;
}

export interface ChildObject {
  objectId: UUID;
  contentType: ChildObjectType;
  childIds: UUID[];
  familyIds: UUID[];
  classId: UUID;
  schoolId: UUID;
  capturedByTeacherId?: UUID;
  lessonPlanActivityId?: UUID;
  capturedAt: ISODateTime;
  payload: Record<string, unknown>;
  category?: DevelopmentCategory;
  publishStatus: PublishStatus;
  publishTrack: PublishTrack;
  publishedAt?: ISODateTime;
  createdAt: ISODateTime;
}

export interface Subscription {
  subscriptionId: UUID;
  familyId: UUID;
  tier: SubscriptionTier;
  extraGuardianCount: number;
  monthlyAmountTzs: TZSCents;
  nextBillingDate?: ISODate;
  paymentMethod?: PaymentMethodType;
  status: SubscriptionStatus;
}

export type PickupAuthorisationType = "permanent" | "day_restricted" | "ad_hoc";
export type PickupContactType = "guardian_with_pickup" | "pickup_only";

export interface PickupContact {
  contactId: UUID;
  childId: UUID;
  familyId: UUID;
  name: string;
  relationship: string;
  phoneNumber: string;
  photoUrl: string;
  contactType: PickupContactType;
  authorisationType: PickupAuthorisationType;
  dayRestrictions?: string[];
  notes?: string;
  createdByGuardianId: UUID;
  createdAt: ISODateTime;
  expiresAt?: ISODateTime;
  isActive: boolean;
}

export interface PickupEvent {
  eventId: UUID;
  childId: UUID;
  pickupContactId: UUID;
  confirmedByStaffId: UUID;
  timestamp: ISODateTime;
  authorisationType: "pre_authorised" | "ad_hoc" | "real_time_parent_verified";
  notes?: string;
}

