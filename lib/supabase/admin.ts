import { createClient } from "@supabase/supabase-js";

/**
 * Supabase Admin client using the Service Role Key.
 * ⚠️  NEVER expose this on the client side.
 * Use ONLY in server-side scripts, seed files, and API routes.
 */
export function createAdminClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !serviceKey) {
        throw new Error(
            "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables.\n" +
            "Add SUPABASE_SERVICE_ROLE_KEY to your .env.local file.\n" +
            "You can find it in: Supabase Dashboard → Project Settings → API → service_role key"
        );
    }

    return createClient(url, serviceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    });
}
