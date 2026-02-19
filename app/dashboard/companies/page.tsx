import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { Building2, Plus, Users, FolderKanban, ArrowRight, Edit } from "lucide-react";

export default async function CompaniesPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase.from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    if (role !== "superadmin") redirect("/dashboard");

    const { data: companies } = await supabase
        .from("companies")
        .select("*, profiles(id), projects(id)")
        .order("created_at", { ascending: false });

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Companies"
                subtitle={`${companies?.length ?? 0} registered companies`}
                action={
                    <Link href="/dashboard/companies/new"
                        className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-hover transition-colors shadow-sm">
                        <Plus className="w-4 h-4" /> New Company
                    </Link>
                }
            />

            {!companies || companies.length === 0 ? (
                <div className="bg-white rounded-2xl border border-border p-16 text-center">
                    <Building2 className="w-12 h-12 text-muted-light mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-foreground">No companies yet</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {companies.map((company) => {
                        const memberCount = (company.profiles as { id: string }[])?.length ?? 0;
                        const projectCount = (company.projects as { id: string }[])?.length ?? 0;
                        return (
                            <div key={company.id} className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                                        <Building2 className="w-5 h-5 text-amber-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-semibold text-foreground truncate">{company.name}</h3>
                                        <Badge value={company.status ?? "active"} className="mt-1" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="bg-surface rounded-xl p-3 text-center">
                                        <p className="text-lg font-bold text-foreground">{memberCount}</p>
                                        <p className="text-xs text-muted flex items-center justify-center gap-1 mt-0.5"><Users className="w-3 h-3" /> Members</p>
                                    </div>
                                    <div className="bg-surface rounded-xl p-3 text-center">
                                        <p className="text-lg font-bold text-foreground">{projectCount}</p>
                                        <p className="text-xs text-muted flex items-center justify-center gap-1 mt-0.5"><FolderKanban className="w-3 h-3" /> Projects</p>
                                    </div>
                                </div>

                                <div className="flex gap-2 pt-3 border-t border-border">
                                    <Link href={`/dashboard/companies/${company.id}`}
                                        className="flex-1 text-center text-xs font-semibold text-primary hover:text-primary-hover py-1.5 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-1">
                                        View <ArrowRight className="w-3 h-3" />
                                    </Link>
                                    <Link href={`/dashboard/companies/${company.id}/edit`}
                                        className="flex-1 text-center text-xs font-medium text-muted hover:text-foreground py-1.5 rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-1">
                                        <Edit className="w-3 h-3" /> Edit
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
