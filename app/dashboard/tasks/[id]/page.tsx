import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { ArrowLeft, Edit, User, FolderKanban, MessageSquare, Calendar, Zap } from "lucide-react";
import DeleteTaskButton from "@/app/components/dashboard/DeleteTaskButton";
import CommentActions from "@/app/components/dashboard/CommentActions";

export default async function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase.from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;

    const { data: task } = await supabase
        .from("tasks")
        .select("*, projects!inner(name, company_id), assigned_to_profile:profiles!tasks_assigned_to_fkey(name, email), assigned_by_profile:profiles!tasks_assigned_by_fkey(name)")
        .eq("id", id)
        .single();

    if (!task) notFound();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((task.projects as any)?.company_id !== profile.company_id) notFound();

    const { data: comments } = await supabase
        .from("task_comments")
        .select("*, profiles(name)")
        .eq("task_id", id)
        .order("created_at", { ascending: false });

    const canManage = role === "superadmin" || role === "admin";
    const isAssignee = task.assigned_to === user.id;
    const isAssigner = task.assigned_by === user.id;
    const canEdit = canManage || isAssignee || isAssigner;
    const canDelete = canManage;

    return (
        <div className="space-y-6 animate-fade-in max-w-3xl">
            <div className="flex items-center gap-3">
                <Link href="/dashboard/tasks" className="p-2 rounded-xl hover:bg-surface text-muted transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <PageHeader
                    title={task.title}
                    action={
                        <div className="flex gap-2">
                            {canEdit && (
                                <Link href={`/dashboard/tasks/${id}/edit`}
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted border border-border px-3 py-2 rounded-xl hover:bg-surface transition-colors">
                                    <Edit className="w-3.5 h-3.5" /> Edit
                                </Link>
                            )}
                            {canDelete && <DeleteTaskButton taskId={id} />}
                        </div>
                    }
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main */}
                <div className="lg:col-span-2 space-y-5">
                    {/* Description */}
                    <div className="bg-white rounded-2xl border border-border p-5">
                        <h2 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">Description</h2>
                        {task.description ? (
                            <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{task.description}</p>
                        ) : (
                            <p className="text-sm text-muted-light italic">No description provided.</p>
                        )}
                    </div>

                    {/* Comments */}
                    <div className="bg-white rounded-2xl border border-border p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xs font-semibold text-muted uppercase tracking-wide flex items-center gap-2">
                                <MessageSquare className="w-3.5 h-3.5" /> Comments ({comments?.length ?? 0})
                            </h2>
                            <Link href={`/dashboard/tasks/${id}/comment`}
                                className="text-xs font-semibold text-primary hover:text-primary-hover transition-colors">
                                + Add Comment
                            </Link>
                        </div>

                        {!comments || comments.length === 0 ? (
                            <p className="text-sm text-muted-light text-center py-6">No comments yet. Be the first to comment.</p>
                        ) : (
                            <div className="space-y-4">
                                {comments.map((c) => {
                                    const isOwner = c.user_id === user.id;
                                    const canEditComment = isOwner;
                                    const canDeleteComment = isOwner || canManage;
                                    return (
                                        <div key={c.id} className="flex gap-3 group">
                                            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <User className="w-3.5 h-3.5 text-primary" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                                    <span className="text-xs font-semibold text-foreground">{(c.profiles as any)?.name ?? "Unknown"}</span>
                                                    <span className="text-[10px] text-muted-light">
                                                        {new Date(c.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                                                    </span>
                                                    {/* Edit / Delete actions — client component */}
                                                    {(canEditComment || canDeleteComment) && (
                                                        <CommentActions
                                                            commentId={c.id}
                                                            taskId={id}
                                                            initialText={c.comment}
                                                            canEdit={canEditComment}
                                                            canDelete={canDeleteComment}
                                                        />
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted leading-relaxed">{c.comment}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar meta */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
                        <h2 className="text-xs font-semibold text-muted uppercase tracking-wide">Details</h2>

                        {[
                            { label: "Status", content: <Badge value={task.status} /> },
                            { label: "Priority", content: <Badge value={task.priority} /> },
                            { label: "Type", content: <Badge value={task.type} /> },
                            {
                                label: "Project",
                                content: (
                                    <Link href={`/dashboard/projects/${task.project_id}`} className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                                        <FolderKanban className="w-3 h-3" />
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(task.projects as any)?.name}
                                    </Link>
                                )
                            },
                            {
                                label: "Assigned To",
                                content: (
                                    <span className="flex items-center gap-1.5 text-xs text-foreground">
                                        <User className="w-3 h-3 text-muted-light" />
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(task.assigned_to_profile as any)?.name ?? "Unassigned"}
                                    </span>
                                )
                            },
                            {
                                label: "Assigned By",
                                content: (
                                    <span className="flex items-center gap-1.5 text-xs text-foreground">
                                        <User className="w-3 h-3 text-muted-light" />
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(task.assigned_by_profile as any)?.name ?? "—"}
                                    </span>
                                )
                            },
                            {
                                label: "Points",
                                content: (
                                    <span className="flex items-center gap-1.5 text-xs text-foreground">
                                        <Zap className="w-3 h-3 text-amber-400" /> {task.points ?? 0} pts
                                    </span>
                                )
                            },
                            {
                                label: "Created",
                                content: (
                                    <span className="flex items-center gap-1.5 text-xs text-muted">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(task.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                    </span>
                                )
                            },
                        ].map(({ label, content }) => (
                            <div key={label}>
                                <p className="text-[10px] font-semibold text-muted-light uppercase tracking-wide mb-1">{label}</p>
                                {content}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
