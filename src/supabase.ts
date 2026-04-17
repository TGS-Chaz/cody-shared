import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface CreateSupabaseClientOptions {
  url: string;
  anonKey: string;
  authStorageKey?: string;
}

/**
 * Create a Supabase client for a Cody product.
 * All three products connect to the same project, so the URL and key
 * are typically identical — but we accept them as parameters so each
 * product's env vars are the source of truth.
 */
export function createCodySupabaseClient(
  options: CreateSupabaseClientOptions
): SupabaseClient {
  return createClient(options.url, options.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      storageKey: options.authStorageKey ?? 'cody-auth',
    },
  });
}

export type { SupabaseClient };
