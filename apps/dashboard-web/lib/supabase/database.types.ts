export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      schools: {
        Row: {
          id: string;
          name: string;
          location: string;
          certification_status: string;
          branding: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          location: string;
          certification_status?: string;
          branding?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["schools"]["Insert"]>;
      };
      classes: {
        Row: {
          id: string;
          school_id: string;
          name: string;
          age_range: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          school_id: string;
          name: string;
          age_range?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["classes"]["Insert"]>;
      };
      staff_members: {
        Row: {
          id: string;
          school_id: string;
          auth_user_id: string | null;
          name: string;
          email: string;
          role: "director" | "lead_teacher" | "assistant_teacher" | "admin" | "gate" | "librarian";
          deactivated_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          school_id: string;
          auth_user_id?: string | null;
          name: string;
          email: string;
          role: "director" | "lead_teacher" | "assistant_teacher" | "admin" | "gate" | "librarian";
          deactivated_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["staff_members"]["Insert"]>;
      };
      teacher_class_assignments: {
        Row: {
          id: string;
          school_id: string;
          class_id: string;
          staff_id: string;
          role: "director" | "lead_teacher" | "assistant_teacher" | "admin" | "gate" | "librarian";
          starts_on: string;
          ends_on: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          school_id: string;
          class_id: string;
          staff_id: string;
          role: "director" | "lead_teacher" | "assistant_teacher" | "admin" | "gate" | "librarian";
          starts_on?: string;
          ends_on?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["teacher_class_assignments"]["Insert"]>;
      };
      families: {
        Row: {
          id: string;
          billing_status: "trial" | "active" | "in_grace" | "paused" | "cancelled" | "lapsed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          billing_status?: "trial" | "active" | "in_grace" | "paused" | "cancelled" | "lapsed";
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["families"]["Insert"]>;
      };
      guardians: {
        Row: {
          id: string;
          auth_user_id: string | null;
          display_name: string;
          relationship: string;
          phone: string | null;
          email: string | null;
          whatsapp_number: string | null;
          created_at: string;
          removed_at: string | null;
        };
        Insert: {
          id?: string;
          auth_user_id?: string | null;
          display_name: string;
          relationship: string;
          phone?: string | null;
          email?: string | null;
          whatsapp_number?: string | null;
          created_at?: string;
          removed_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["guardians"]["Insert"]>;
      };
      guardian_family_memberships: {
        Row: {
          id: string;
          family_id: string;
          guardian_id: string;
          role: "parent" | "guardian";
          permissions: Json;
          invited_by_guardian_id: string | null;
          created_at: string;
          removed_at: string | null;
        };
        Insert: {
          id?: string;
          family_id: string;
          guardian_id: string;
          role: "parent" | "guardian";
          permissions?: Json;
          invited_by_guardian_id?: string | null;
          created_at?: string;
          removed_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["guardian_family_memberships"]["Insert"]>;
      };
      children: {
        Row: {
          id: string;
          family_id: string;
          school_id: string;
          class_id: string;
          name: string;
          date_of_birth: string;
          enrolled_at: string;
          withdrew_at: string | null;
          medical_notes: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          family_id: string;
          school_id: string;
          class_id: string;
          name: string;
          date_of_birth: string;
          enrolled_at?: string;
          withdrew_at?: string | null;
          medical_notes?: Json;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["children"]["Insert"]>;
      };
      subscriptions: {
        Row: {
          id: string;
          family_id: string;
          tier: "one_child" | "two_children" | "three_children" | "four_plus";
          extra_guardian_count: number;
          monthly_amount_tzs: number;
          next_billing_date: string | null;
          payment_method: "mpesa" | "tigo_pesa" | "airtel_money" | "halotel_pesa" | "bank" | null;
          status: "trial" | "active" | "in_grace" | "paused" | "cancelled" | "lapsed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          family_id: string;
          tier: "one_child" | "two_children" | "three_children" | "four_plus";
          extra_guardian_count?: number;
          monthly_amount_tzs: number;
          next_billing_date?: string | null;
          payment_method?: "mpesa" | "tigo_pesa" | "airtel_money" | "halotel_pesa" | "bank" | null;
          status?: "trial" | "active" | "in_grace" | "paused" | "cancelled" | "lapsed";
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["subscriptions"]["Insert"]>;
      };
      invitation_codes: {
        Row: {
          id: string;
          school_id: string | null;
          family_id: string | null;
          child_id: string | null;
          staff_id: string | null;
          invited_guardian_relationship: string | null;
          code: string;
          channel: "whatsapp" | "sms" | "printed_code" | "email";
          status: "pending" | "accepted" | "expired" | "revoked";
          expires_at: string;
          accepted_at: string | null;
          created_by_staff_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          school_id?: string | null;
          family_id?: string | null;
          child_id?: string | null;
          staff_id?: string | null;
          invited_guardian_relationship?: string | null;
          code: string;
          channel: "whatsapp" | "sms" | "printed_code" | "email";
          status?: "pending" | "accepted" | "expired" | "revoked";
          expires_at: string;
          accepted_at?: string | null;
          created_by_staff_id?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["invitation_codes"]["Insert"]>;
      };
      notification_events: {
        Row: {
          id: string;
          school_id: string | null;
          family_id: string | null;
          guardian_id: string | null;
          child_id: string | null;
          channel: "whatsapp" | "push" | "sms" | "email";
          status: "queued" | "sent" | "delivered" | "read" | "failed" | "cancelled";
          template_key: string;
          deep_link: string | null;
          payload: Json;
          provider_reference: string | null;
          error_message: string | null;
          queued_at: string;
          sent_at: string | null;
          delivered_at: string | null;
          read_at: string | null;
        };
        Insert: {
          id?: string;
          school_id?: string | null;
          family_id?: string | null;
          guardian_id?: string | null;
          child_id?: string | null;
          channel: "whatsapp" | "push" | "sms" | "email";
          status?: "queued" | "sent" | "delivered" | "read" | "failed" | "cancelled";
          template_key: string;
          deep_link?: string | null;
          payload?: Json;
          provider_reference?: string | null;
          error_message?: string | null;
          queued_at?: string;
          sent_at?: string | null;
          delivered_at?: string | null;
          read_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["notification_events"]["Insert"]>;
      };
    };
  };
}

