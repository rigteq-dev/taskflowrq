"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Creates a new company using the admin (service-role) client to bypass RLS.
 * Only callable by a logged-in superadmin.
 */
export async function createCompany(payload: {
    name: string;
    owner_email: string;
    description: string | null;
}): Promise<{ error: string } | undefined> {
    // Verify caller is superadmin
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Not authenticated." };

    const { data: profile } = await supabase
        .from("profiles")
        .select("*, roles(role_name)")
        .eq("id", user.id)
        .single();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const roleName = (profile?.roles as any)?.role_name as string;
    if (roleName !== "superadmin") return { error: "Only superadmin can create companies." };

    // Use admin client to bypass RLS
    const admin = createAdminClient();
    const { error } = await admin.from("companies").insert({
        name: payload.name,
        owner_email: payload.owner_email,
        description: payload.description,
        status: "active",
    });

    if (error) return { error: error.message };
}
