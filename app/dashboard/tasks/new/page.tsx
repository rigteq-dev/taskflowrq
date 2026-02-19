"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { CheckSquare } from "lucide-react";

const STATUS_OPTIONS = ["not_started", "blocked", "in_progress", "in_review", "qa", "completed", "cancelled"];
const PRIORITY_OPTIONS = ["low", "medium", "high"];
const TYPE_OPTIONS = ["epic", "story", "task", "bug"];

interface Project { id: string; name: string; }
interface Member { id: string; name: string; }

export default function NewTaskPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const preselectedProject = searchParams.get("project") ?? "";

    const [form, setForm] = useState({
        project_id: preselectedProject, title: "", description: "",
        assigned_to: "", status: "not_started", priority: "medium",
        type: "task", points: "0",
    });
    const [projects, setProjects] = useState<Project[]>([]);
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;
            const { data: profile } = await supabase.from("profiles").select("company_id").eq("id", user.id).single();
            if (!profile) return;
            const [projRes, membRes] = await Promise.all([
                supabase.from("projects").select("id, name").eq("company_id", profile.company_id).eq("status", "active"),
                supabase.from("profiles").select("id, name").eq("company_id", profile.company_id).eq("status", "active"),
            ]);
            setProjects(projRes.data ?? []);
            setMembers(membRes.data ?? []);
        };
        load();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form.title.trim()) { setError("Task title is required."); return; }
        if (!form.project_id) { setError("Please select a project."); return; }
        setLoading(true); setError("");

        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { router.push("/login"); return; }

        const { error: err } = await supabase.from("tasks").insert({
            project_id: form.project_id,
            title: form.title.trim(),
            description: form.description.trim() || null,
            assigned_to: form.assigned_to || null,
            assigned_by: user.id,
            status: form.status,
            priority: form.priority,
            type: form.type,
            points: parseInt(form.points) || 0,
        });

        if (err) { setError(err.message); setLoading(false); return; }
        router.push(preselectedProject ? `/dashboard/projects/${preselectedProject}` : "/dashboard/tasks");
        router.refresh();
    };

    const inputCls = "w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all bg-white";

    return (
        <div className="max-w-xl animate-fade-in">
            <PageHeader title="New Task" subtitle="Add a task to a project" />
            <div className="bg-white rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-border">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <CheckSquare className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">Task Details</p>
                        <p className="text-xs text-muted">Fill in the information below</p>
                    </div>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Project <span className="text-red-500">*</span></label>
                        <select value={form.project_id} onChange={e => setForm(p => ({ ...p, project_id: e.target.value }))} className={inputCls}>
                            <option value="">Select a project</option>
                            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Task Title <span className="text-red-500">*</span></label>
                        <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                            placeholder="e.g. Design login screen" className={inputCls} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                        <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            rows={3} placeholder="Describe the task..." className={`${inputCls} resize-none`} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Assign To</label>
                        <select value={form.assigned_to} onChange={e => setForm(p => ({ ...p, assigned_to: e.target.value }))} className={inputCls}>
                            <option value="">Unassigned</option>
                            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Type</label>
                            <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className={inputCls}>
                                {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Priority</label>
                            <select value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))} className={inputCls}>
                                {PRIORITY_OPTIONS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Points</label>
                            <input type="number" min="0" value={form.points} onChange={e => setForm(p => ({ ...p, points: e.target.value }))} className={inputCls} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
                        <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} className={inputCls}>
                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</option>)}
                        </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()} className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">Cancel</button>
                        <button type="submit" disabled={loading} className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Creating..." : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
