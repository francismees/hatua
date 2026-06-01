export interface SupabaseEnv {
  url: string;
  anonKey: string;
  serviceRoleKey?: string;
  projectRef?: string;
}

export function getSupabaseEnv(): SupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return {
    url,
    anonKey,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    projectRef: process.env.SUPABASE_PROJECT_REF
  };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}

export function isSupabaseServiceRoleConfigured(): boolean {
  return Boolean(getSupabaseEnv()?.serviceRoleKey);
}

export function requireSupabaseEnv(): SupabaseEnv {
  const env = getSupabaseEnv();

  if (!env) {
    throw new Error("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }

  return env;
}

export function requireSupabaseServiceRoleEnv(): Required<Pick<SupabaseEnv, "url" | "serviceRoleKey">> {
  const env = getSupabaseEnv();

  if (!env?.serviceRoleKey) {
    throw new Error("Supabase service role is not configured. Add SUPABASE_SERVICE_ROLE_KEY for server-side setup actions.");
  }

  return {
    url: env.url,
    serviceRoleKey: env.serviceRoleKey
  };
}
