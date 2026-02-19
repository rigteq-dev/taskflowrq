import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*, roles(role_name), companies(name)")
        .eq("id", user.id)
        .single();

    if (!profile) redirect("/login");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const roleName = (profile.roles as any)?.role_name as string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const companyName = (profile.companies as any)?.name as string;

    return (
        <DashboardShell
            userName={profile.name}
            userEmail={profile.email}
            roleName={roleName}
            companyName={companyName}
        >
            {children}
        </DashboardShell>
    );
}
