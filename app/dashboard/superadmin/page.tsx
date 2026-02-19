import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { Shield, Building2, Users, Plus, ArrowRight } from "lucide-react";

export default async function SuperAdminPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase.from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    if (role !== "superadmin") redirect("/dashboard");

    const [companiesRes, membersRes, projectsRes] = await Promise.all([
        supabase.from("companies").select("id, name, status", { count: "exact" }),
        supabase.from("profiles").select("id, name, email, roles(role_name)", { count: "exact" }).order("created_at", { ascending: false }).limit(5),
        supabase.from("projects").select("id, name, status", { count: "exact" }).order("created_at", { ascending: false }).limit(5),
    ]);

    const companies = companiesRes.data ?? [];
    const members = membersRes.data ?? [];
    const projects = projectsRes.data ?? [];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header banner */}
            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">Insights</h1>
                        <p className="text-sm text-white/70">Full system control</p>
                    </div>
                </div>
                <p className="text-sm text-white/70 mt-2">
                    Manage all companies, users, and system-wide settings from this panel.
                </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "Companies", value: companiesRes.count ?? 0, icon: <Building2 className="w-5 h-5" />, color: "bg-amber-50 text-amber-600", href: "/dashboard/companies" },
                    { label: "Total Members", value: membersRes.count ?? 0, icon: <Users className="w-5 h-5" />, color: "bg-blue-50 text-blue-600", href: "/dashboard/members" },
                    { label: "Total Projects", value: projectsRes.count ?? 0, icon: <Shield className="w-5 h-5" />, color: "bg-violet-50 text-violet-600", href: "/dashboard/projects" },
                ].map(s => (
                    <Link key={s.label} href={s.href}
                        className="bg-white rounded-2xl border border-border p-5 flex items-start gap-4 hover:shadow-md hover:shadow-black/5 transition-all group">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>{s.icon}</div>
                        <div>
                            <p className="text-2xl font-bold text-foreground">{s.value}</p>
                            <p className="text-xs text-muted mt-0.5">{s.label}</p>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl border border-border p-5">
                <h2 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                        { label: "New Company", href: "/dashboard/companies/new", icon: <Building2 className="w-4 h-4" />, color: "bg-amber-50 text-amber-600" },
                        { label: "Add Member", href: "/dashboard/members/new", icon: <Users className="w-4 h-4" />, color: "bg-blue-50 text-blue-600" },
                        { label: "New Project", href: "/dashboard/projects/new", icon: <Shield className="w-4 h-4" />, color: "bg-violet-50 text-violet-600" },
                    ].map(a => (
                        <Link key={a.href} href={a.href}
                            className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${a.color}`}>{a.icon}</div>
                            <span className="text-sm font-medium text-muted group-hover:text-primary transition-colors">{a.label}</span>
                            <Plus className="w-3.5 h-3.5 text-muted-light ml-auto group-hover:text-primary transition-colors" />
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent companies */}
                <div className="bg-white rounded-2xl border border-border p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-foreground">Companies</h2>
                        <Link href="/dashboard/companies" className="text-xs text-primary font-medium flex items-center gap-1">
                            View all <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {companies.map(c => (
                            <Link key={c.id} href={`/dashboard/companies/${c.id}`}
                                className="flex items-center justify-between p-3 rounded-xl hover:bg-surface transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
                                        <Building2 className="w-3.5 h-3.5 text-amber-600" />
                                    </div>
                                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{c.name}</span>
                                </div>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>
                                    {c.status}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent members */}
                <div className="bg-white rounded-2xl border border-border p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-foreground">Recent Members</h2>
                        <Link href="/dashboard/members" className="text-xs text-primary font-medium flex items-center gap-1">
                            View all <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {members.map(m => (
                            <Link key={m.id} href={`/dashboard/members/${m.id}`}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors group">
                                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xs font-bold text-primary">{m.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{m.name}</p>
                                    <p className="text-xs text-muted-light truncate">{m.email}</p>
                                </div>
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">{(m.roles as any)?.role_name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
