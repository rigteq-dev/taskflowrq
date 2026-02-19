import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { FolderKanban, Plus, Calendar, ArrowRight } from "lucide-react";

export default async function ProjectsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*, roles(role_name)")
        .eq("id", user.id).single();
    if (!profile) redirect("/login");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;

    const { data: projects } = await supabase
        .from("projects")
        .select("*, tasks(id, status)")
        .eq("company_id", profile.company_id)
        .order("created_at", { ascending: false });

    const canCreate = role === "superadmin" || role === "admin";

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Projects"
                subtitle="All projects in your workspace"
                action={canCreate ? (
                    <Link href="/dashboard/projects/new"
                        className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-hover transition-colors shadow-sm">
                        <Plus className="w-4 h-4" /> New Project
                    </Link>
                ) : undefined}
            />

            {!projects || projects.length === 0 ? (
                <div className="bg-white rounded-2xl border border-border p-16 text-center">
                    <FolderKanban className="w-12 h-12 text-muted-light mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-foreground">No projects yet</h3>
                    <p className="text-sm text-muted mt-1">Create your first project to get started.</p>
                    {canCreate && (
                        <Link href="/dashboard/projects/new"
                            className="inline-flex items-center gap-2 mt-4 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-hover transition-colors">
                            <Plus className="w-4 h-4" /> Create Project
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {projects.map((project) => {
                        const tasks = (project.tasks as { id: string; status: string }[]) ?? [];
                        const total = tasks.length;
                        const done = tasks.filter(t => t.status === "completed").length;
                        const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                        return (
                            <div key={project.id} className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all duration-200 group flex flex-col">
                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <FolderKanban className="w-4.5 h-4.5 text-primary" />
                                    </div>
                                    <Badge value={project.status} />
                                </div>

                                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                    {project.name}
                                </h3>
                                {project.description && (
                                    <p className="text-xs text-muted mt-1 line-clamp-2">{project.description}</p>
                                )}

                                {/* Progress */}
                                <div className="mt-4">
                                    <div className="flex justify-between text-xs text-muted mb-1.5">
                                        <span>{done}/{total} tasks</span>
                                        <span>{pct}%</span>
                                    </div>
                                    <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                                    </div>
                                </div>

                                {/* Dates */}
                                {(project.start_date || project.end_date) && (
                                    <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-light">
                                        <Calendar className="w-3 h-3" />
                                        <span>
                                            {project.start_date ? new Date(project.start_date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—"}
                                            {" → "}
                                            {project.end_date ? new Date(project.end_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Ongoing"}
                                        </span>
                                    </div>
                                )}

                                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                                    <Link href={`/dashboard/projects/${project.id}`}
                                        className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                                        View Project <ArrowRight className="w-3 h-3" />
                                    </Link>
                                    {canCreate && (
                                        <div className="flex items-center gap-2">
                                            <Link href={`/dashboard/projects/${project.id}/edit`}
                                                className="text-xs text-muted hover:text-foreground transition-colors font-medium">Edit</Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
