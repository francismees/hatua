import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { requireSupabaseEnv, requireSupabaseServiceRoleEnv } from "./env";

export function createSupabaseAnonServerClient() {
  const env = requireSupabaseEnv();

  return createClient<Database>(env.url, env.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}

export function createSupabaseServiceRoleClient() {
  const env = requireSupabaseServiceRoleEnv();

  return createClient<Database>(env.url, env.serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}

