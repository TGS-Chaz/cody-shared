import { SupabaseClient } from '@supabase/supabase-js';
export { SupabaseClient } from '@supabase/supabase-js';

interface CreateSupabaseClientOptions {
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
declare function createCodySupabaseClient(options: CreateSupabaseClientOptions): SupabaseClient;

export { type CreateSupabaseClientOptions, createCodySupabaseClient };
