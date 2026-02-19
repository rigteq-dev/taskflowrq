import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { Shield, User } from "lucide-react";
import Badge from "@/app/components/dashboard/Badge";

export default async function SettingsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*, roles(role_name), companies(name, owner_email, description)")
        .eq("id", user.id)
        .single();
    if (!profile) redirect("/login");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const company = profile.companies as any;

    return (
        <div className="space-y-6 animate-fade-in max-w-2xl">
            <PageHeader title="Settings" subtitle="Manage your account and workspace" />

            {/* Profile info */}
            <div className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="text-sm font-semibold text-foreground">Your Profile</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { label: "Name", value: profile.name },
                        { label: "Email", value: profile.email },
                    ].map(({ label, value }) => (
                        <div key={label}>
                            <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide mb-1">{label}</p>
                            <p className="text-sm text-foreground">{value}</p>
                        </div>
                    ))}
                    <div>
                        <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide mb-1">Role</p>
                        <Badge value={role} />
                    </div>
                    <div>
                        <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide mb-1">Status</p>
                        <Badge value={profile.status ?? "active"} />
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-light">To update your profile details, contact your administrator.</p>
                </div>
            </div>

            {/* Company info */}
            {company && (
                <div className="bg-white rounded-2xl border border-border p-5">
                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                            <Shield className="w-4 h-4 text-amber-600" />
                        </div>
                        <h2 className="text-sm font-semibold text-foreground">Your Company</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { label: "Company Name", value: company.name },
                            { label: "Owner Email", value: company.owner_email ?? "—" },
                            { label: "Description", value: company.description ?? "—" },
                        ].map(({ label, value }) => (
                            <div key={label}>
                                <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide mb-1">{label}</p>
                                <p className="text-sm text-foreground">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Security */}
            <div className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                    <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center">
                        <Shield className="w-4 h-4 text-violet-600" />
                    </div>
                    <h2 className="text-sm font-semibold text-foreground">Security</h2>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface">
                        <div>
                            <p className="text-sm font-medium text-foreground">Password</p>
                            <p className="text-xs text-muted">Managed by Supabase Auth</p>
                        </div>
                        <span className="text-xs text-muted-light">••••••••</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface">
                        <div>
                            <p className="text-sm font-medium text-foreground">Account Status</p>
                            <p className="text-xs text-muted">Your account is active</p>
                        </div>
                        <Badge value={profile.status ?? "active"} />
                    </div>
                </div>
                <p className="text-xs text-muted-light mt-4">To change your password, use the forgot password flow on the login page.</p>
            </div>
        </div>
    );
}
