import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { ArrowLeft, Building2, Mail, Users, FolderKanban, Edit, FileText } from "lucide-react";

export default async function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase.from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    if (role !== "superadmin") redirect("/dashboard");

    const { data: company } = await supabase.from("companies").select("*").eq("id", id).single();
    if (!company) notFound();

    const [membersRes, projectsRes] = await Promise.all([
        supabase.from("profiles").select("id, name, email, roles(role_name), status").eq("company_id", id).order("created_at"),
        supabase.from("projects").select("id, name, status").eq("company_id", id).order("created_at", { ascending: false }),
    ]);

    const members = membersRes.data ?? [];
    const projects = projectsRes.data ?? [];

    return (
        <div className="space-y-6 animate-fade-in max-w-4xl">
            <div className="flex items-center gap-3">
                <Link href="/dashboard/companies" className="p-2 rounded-xl hover:bg-surface text-muted transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <PageHeader
                    title={company.name}
                    action={
                        <Link href={`/dashboard/companies/${id}/edit`}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted border border-border px-3 py-2 rounded-xl hover:bg-surface transition-colors">
                            <Edit className="w-3.5 h-3.5" /> Edit
                        </Link>
                    }
                />
            </div>

            {/* Company info */}
            <div className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-start gap-4 mb-5 pb-5 border-b border-border">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                        <h2 className="text-base font-bold text-foreground">{company.name}</h2>
                        <Badge value={company.status ?? "active"} />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        company.owner_email && { icon: <Mail className="w-4 h-4" />, label: "Owner Email", value: company.owner_email },
                        company.description && { icon: <FileText className="w-4 h-4" />, label: "Description", value: company.description },
                    ].filter(Boolean).map((item, i) => item && (
                        <div key={i} className="flex items-start gap-3">
                            <span className="text-muted-light mt-0.5">{item.icon}</span>
                            <div>
                                <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide">{item.label}</p>
                                <p className="text-sm text-foreground mt-0.5">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Members */}
                <div className="bg-white rounded-2xl border border-border p-5">
                    <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
                        <Users className="w-4 h-4 text-primary" /> Members ({members.length})
                    </h2>
                    <div className="space-y-2">
                        {members.map((m) => (
                            <Link key={m.id} href={`/dashboard/members/${m.id}`}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group">
                                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xs font-bold text-primary">{m.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{m.name}</p>
                                    <p className="text-xs text-muted-light truncate">{m.email}</p>
                                </div>
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                <Badge value={(m.roles as any)?.role_name ?? "member"} />
                            </Link>
                        ))}
                        {members.length === 0 && <p className="text-sm text-muted-light text-center py-4">No members yet</p>}
                    </div>
                </div>

                {/* Projects */}
                <div className="bg-white rounded-2xl border border-border p-5">
                    <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
                        <FolderKanban className="w-4 h-4 text-primary" /> Projects ({projects.length})
                    </h2>
                    <div className="space-y-2">
                        {projects.map((p) => (
                            <Link key={p.id} href={`/dashboard/projects/${p.id}`}
                                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface transition-colors group">
                                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{p.name}</span>
                                <Badge value={p.status} />
                            </Link>
                        ))}
                        {projects.length === 0 && <p className="text-sm text-muted-light text-center py-4">No projects yet</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
