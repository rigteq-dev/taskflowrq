import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { CheckSquare, Plus, Users } from "lucide-react";

export default async function TasksPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    const canManage = role === "superadmin" || role === "admin";

    const { data: tasks } = await supabase
        .from("tasks")
        .select("*, projects!inner(name, company_id), assigned_to_profile:profiles!tasks_assigned_to_fkey(name)")
        .eq("projects.company_id", profile.company_id)
        .order("created_at", { ascending: false });

    const allTasks = tasks ?? [];

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="All Tasks"
                subtitle={`${allTasks.length} task${allTasks.length !== 1 ? "s" : ""} in your workspace`}
                action={canManage ? (
                    <Link href="/dashboard/tasks/new"
                        className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-hover transition-colors shadow-sm">
                        <Plus className="w-4 h-4" /> New Task
                    </Link>
                ) : undefined}
            />

            {allTasks.length === 0 ? (
                <div className="bg-white rounded-2xl border border-border p-16 text-center">
                    <CheckSquare className="w-12 h-12 text-muted-light mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-foreground">No tasks yet</h3>
                    <p className="text-sm text-muted mt-1">Create your first task to get started.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-border overflow-hidden">
                    <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border bg-surface text-xs font-semibold text-muted uppercase tracking-wide">
                        <div className="col-span-4">Task</div>
                        <div className="col-span-2">Project</div>
                        <div className="col-span-2">Assigned To</div>
                        <div className="col-span-2">Priority</div>
                        <div className="col-span-2">Status</div>
                    </div>
                    <div className="divide-y divide-border">
                        {allTasks.map((task) => (
                            <Link key={task.id} href={`/dashboard/tasks/${task.id}`}
                                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-5 py-4 hover:bg-surface transition-colors group">
                                <div className="sm:col-span-4 flex items-center gap-3 min-w-0">
                                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${task.priority === "high" ? "bg-red-400" : task.priority === "medium" ? "bg-amber-400" : "bg-gray-300"}`} />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{task.title}</p>
                                        <p className="text-xs text-muted-light sm:hidden mt-0.5">
                                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                            {(task.projects as any)?.name}
                                        </p>
                                    </div>
                                </div>
                                <div className="sm:col-span-2 hidden sm:flex items-center">
                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                    <span className="text-xs text-muted truncate">{(task.projects as any)?.name}</span>
                                </div>
                                <div className="sm:col-span-2 hidden sm:flex items-center gap-1.5">
                                    <Users className="w-3 h-3 text-muted-light flex-shrink-0" />
                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                    <span className="text-xs text-muted truncate">{(task.assigned_to_profile as any)?.name ?? "Unassigned"}</span>
                                </div>
                                <div className="sm:col-span-2 hidden sm:flex items-center">
                                    <Badge value={task.priority} />
                                </div>
                                <div className="sm:col-span-2 flex items-center gap-2">
                                    <Badge value={task.status} />
                                    <Badge value={task.priority} className="sm:hidden" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
