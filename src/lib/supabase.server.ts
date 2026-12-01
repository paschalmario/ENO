import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only Supabase client for saving collaboration enquiries.
// It uses the service role key, so import it only from server code
// (inside a server function handler), never from a component.
//
// Set these in your host's environment variables or a local .env file:
//   SUPABASE_URL=https://<your-project>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY=<service role / secret key>
// Then run supabase/migrations/0001_collaboration_enquiries.sql once in the
// Supabase SQL editor to create the table.

let client: SupabaseClient | undefined;

export function getSupabaseAdmin(): SupabaseClient {
  if (client) return client;
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) {
    const missing = [!url && "SUPABASE_URL", !key && "SUPABASE_SERVICE_ROLE_KEY"].filter(Boolean);
    throw new Error(`Enquiry storage is not configured. Missing: ${missing.join(", ")}.`);
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
