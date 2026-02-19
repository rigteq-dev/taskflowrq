import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { CheckSquare, Users } from "lucide-react";

export default async function MyTasksPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");

    const { data: tasks } = await supabase
        .from("tasks")
        .select("*, projects!inner(name, company_id), assigned_by_profile:profiles!tasks_assigned_by_fkey(name)")
        .eq("assigned_to", user.id)
        .eq("projects.company_id", profile.company_id)
        .order("created_at", { ascending: false });

    const allTasks = tasks ?? [];
    const notStarted = allTasks.filter(t => t.status === "not_started").length;
    const inProgress = allTasks.filter(t => t.status === "in_progress").length;
    const completed = allTasks.filter(t => t.status === "completed").length;

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader title="My Tasks" subtitle="Tasks assigned to you" />

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "Not Started", value: notStarted, color: "text-gray-600 bg-gray-50" },
                    { label: "In Progress", value: inProgress, color: "text-blue-600 bg-blue-50" },
                    { label: "Completed", value: completed, color: "text-emerald-600 bg-emerald-50" },
                ].map(s => (
                    <div key={s.label} className={`rounded-2xl border border-border p-4 text-center ${s.color}`}>
                        <p className="text-2xl font-bold">{s.value}</p>
                        <p className="text-xs font-medium mt-0.5 opacity-80">{s.label}</p>
                    </div>
                ))}
            </div>

            {allTasks.length === 0 ? (
                <div className="bg-white rounded-2xl border border-border p-16 text-center">
                    <CheckSquare className="w-12 h-12 text-muted-light mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-foreground">No tasks assigned to you</h3>
                    <p className="text-sm text-muted mt-1">Tasks assigned to you will appear here.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {allTasks.map((task) => (
                        <Link key={task.id} href={`/dashboard/tasks/${task.id}`}
                            className="flex items-center gap-4 bg-white rounded-2xl border border-border p-4 hover:shadow-md hover:shadow-black/5 transition-all group">
                            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${task.priority === "high" ? "bg-red-400" : task.priority === "medium" ? "bg-amber-400" : "bg-gray-300"}`} />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">{task.title}</p>
                                <div className="flex items-center gap-3 mt-1">
                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                    <span className="text-xs text-muted">{(task.projects as any)?.name}</span>
                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                    {(task.assigned_by_profile as any)?.name && (
                                        <span className="text-xs text-muted-light flex items-center gap-1">
                                            <Users className="w-3 h-3" />
                                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                            by {(task.assigned_by_profile as any).name}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <Badge value={task.priority} />
                                <Badge value={task.status} />
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
