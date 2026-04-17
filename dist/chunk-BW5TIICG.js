// src/supabase.ts
import { createClient } from "@supabase/supabase-js";
function createCodySupabaseClient(options) {
  return createClient(options.url, options.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      storageKey: options.authStorageKey ?? "cody-auth"
    }
  });
}

export {
  createCodySupabaseClient
};
