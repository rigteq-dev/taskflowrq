import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { ProfileWithRole } from "@/lib/types/database";

/**
 * Returns the currently authenticated user's profile with role.
 * Redirects to /login if the user is not authenticated.
 * Use in Server Components and Route Handlers.
 */
export async function requireAuth(): Promise<{
    userId: string;
    email: string;
    profile: ProfileWithRole;
}> {
    const supabase = await createClient();

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*, roles(*)")
        .eq("id", user.id)
        .single();

    if (profileError || !profile) {
        // Profile missing — sign out and redirect
        await supabase.auth.signOut();
        redirect("/login");
    }

    return {
        userId: user.id,
        email: user.email!,
        profile: profile as ProfileWithRole,
    };
}

/**
 * Returns the current user's role name, or null if not authenticated.
 * Non-redirecting — safe to use in layouts.
 */
export async function getCurrentRole(): Promise<string | null> {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data } = await supabase
        .from("profiles")
        .select("roles(role_name)")
        .eq("id", user.id)
        .single();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (data?.roles as any)?.role_name ?? null;
}
