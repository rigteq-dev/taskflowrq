"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { FolderKanban } from "lucide-react";

const STATUS_OPTIONS = ["not_started", "active", "on_hold", "pending", "completed", "cancelled"];

interface Company { id: string; name: string; }

export default function NewProjectPage() {
    const router = useRouter();
    const [currentRole, setCurrentRole] = useState<string>("");
    const [companies, setCompanies] = useState<Company[]>([]);
    const [form, setForm] = useState({
        name: "",
        description: "",
        status: "not_started",
        start_date: "",
        end_date: "",
        company_id: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) { router.push("/login"); return; }

            const { data: profile } = await supabase
                .from("profiles")
                .select("company_id, roles(role_name)")
                .eq("id", user.id)
                .single();
            if (!profile) return;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const role = (profile.roles as any)?.role_name as string;
            setCurrentRole(role);

            if (role === "superadmin") {
                const { data: cos } = await supabase.from("companies").select("id, name").order("name");
                setCompanies(cos ?? []);
                setForm(p => ({ ...p, company_id: cos?.[0]?.id ?? "" }));
            } else {
                setForm(p => ({ ...p, company_id: profile.company_id }));
            }
        };
        load();
    }, [router]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form.name.trim()) { setError("Project name is required."); return; }
        if (!form.company_id) { setError("Please select a company."); return; }
        setLoading(true); setError("");

        const supabase = createClient();
        const { error: err } = await supabase.from("projects").insert({
            company_id: form.company_id,
            name: form.name.trim(),
            description: form.description.trim() || null,
            status: form.status,
            start_date: form.start_date || null,
            end_date: form.end_date || null,
        });

        if (err) { setError(err.message); setLoading(false); return; }
        router.push("/dashboard/projects");
        router.refresh();
    };

    const inputCls = "w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all bg-white";

    return (
        <div className="max-w-xl animate-fade-in">
            <PageHeader title="New Project" subtitle="Create a new project for your team" />
            <div className="bg-white rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-border">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <FolderKanban className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">Project Details</p>
                        <p className="text-xs text-muted">Fill in the information below</p>
                    </div>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Project Name <span className="text-red-500">*</span></label>
                        <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                            placeholder="e.g. Website Redesign" className={inputCls} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                        <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            rows={3} placeholder="What is this project about?"
                            className={`${inputCls} resize-none`} />
                    </div>

                    {/* Company dropdown — only for superadmin */}
                    {currentRole === "superadmin" && (
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Company <span className="text-red-500">*</span></label>
                            <select
                                value={form.company_id}
                                onChange={e => setForm(p => ({ ...p, company_id: e.target.value }))}
                                className={inputCls}
                            >
                                <option value="">Select a company...</option>
                                {companies.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
                        <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                            className={inputCls}>
                            {STATUS_OPTIONS.map(s => (
                                <option key={s} value={s}>{s.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Start Date</label>
                            <input type="date" value={form.start_date} onChange={e => setForm(p => ({ ...p, start_date: e.target.value }))}
                                className={inputCls} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">End Date</label>
                            <input type="date" value={form.end_date} onChange={e => setForm(p => ({ ...p, end_date: e.target.value }))}
                                className={inputCls} />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()}
                            className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading}
                            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Creating..." : "Create Project"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
