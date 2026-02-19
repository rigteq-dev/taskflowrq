"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const STATUS_OPTIONS = ["not_started", "active", "on_hold", "pending", "completed", "cancelled"];

export default function EditProjectPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const [form, setForm] = useState({ name: "", description: "", status: "not_started", start_date: "", end_date: "" });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            const supabase = createClient();
            const { data } = await supabase.from("projects").select("*").eq("id", id).single();
            if (data) setForm({ name: data.name, description: data.description ?? "", status: data.status, start_date: data.start_date ?? "", end_date: data.end_date ?? "" });
            setFetching(false);
        };
        load();
    }, [id]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form.name.trim()) { setError("Project name is required."); return; }
        setLoading(true); setError("");
        const supabase = createClient();
        const { error: err } = await supabase.from("projects").update({
            name: form.name.trim(), description: form.description.trim() || null,
            status: form.status, start_date: form.start_date || null, end_date: form.end_date || null,
        }).eq("id", id);
        if (err) { setError(err.message); setLoading(false); return; }
        router.push(`/dashboard/projects/${id}`);
        router.refresh();
    };

    if (fetching) return <div className="flex items-center justify-center h-40"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

    return (
        <div className="max-w-xl animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
                <Link href={`/dashboard/projects/${id}`} className="p-2 rounded-xl hover:bg-surface text-muted transition-colors"><ArrowLeft className="w-4 h-4" /></Link>
                <PageHeader title="Edit Project" subtitle="Update project details" />
            </div>
            <div className="bg-white rounded-2xl border border-border p-6">
                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Project Name <span className="text-red-500">*</span></label>
                        <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                            className="w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                        <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            rows={3} className="w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all resize-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
                        <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                            className="w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light bg-white transition-all">
                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Start Date</label>
                            <input type="date" value={form.start_date} onChange={e => setForm(p => ({ ...p, start_date: e.target.value }))}
                                className="w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">End Date</label>
                            <input type="date" value={form.end_date} onChange={e => setForm(p => ({ ...p, end_date: e.target.value }))}
                                className="w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all" />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()} className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">Cancel</button>
                        <button type="submit" disabled={loading} className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
