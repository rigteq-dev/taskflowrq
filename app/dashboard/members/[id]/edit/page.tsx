"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Role { id: string; role_name: string; }

export default function EditMemberPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const [form, setForm] = useState({ name: "", email: "", role_id: "", status: "active" });
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            const supabase = createClient();

            // Load available roles (exclude superadmin for safety)
            const { data: roleData } = await supabase
                .from("roles")
                .select("id, role_name")
                .in("role_name", ["admin", "member"]);
            setRoles(roleData ?? []);

            // Load member profile
            const { data } = await supabase
                .from("profiles")
                .select("name, email, role_id, status")
                .eq("id", id)
                .single();
            if (data) setForm({
                name: data.name,
                email: data.email,
                role_id: data.role_id,
                status: data.status ?? "active",
            });
            setFetching(false);
        };
        load();
    }, [id]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form.name.trim()) { setError("Name is required."); return; }
        if (!form.email.trim()) { setError("Email is required."); return; }
        if (!form.role_id) { setError("Role is required."); return; }
        setLoading(true); setError("");

        const supabase = createClient();
        const { error: err } = await supabase.from("profiles").update({
            name: form.name.trim(),
            email: form.email.trim(),
            role_id: form.role_id,
            status: form.status,
        }).eq("id", id);

        if (err) { setError(err.message); setLoading(false); return; }
        router.push(`/dashboard/members/${id}`);
        router.refresh();
    };

    const inputCls = "w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all bg-white";

    if (fetching) return (
        <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="max-w-xl animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
                <Link href={`/dashboard/members/${id}`} className="p-2 rounded-xl hover:bg-surface text-muted transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <PageHeader title="Edit Member" subtitle="Update member profile" />
            </div>
            <div className="bg-white rounded-2xl border border-border p-6">
                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Full Name <span className="text-red-500">*</span></label>
                        <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputCls} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email <span className="text-red-500">*</span></label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Role <span className="text-red-500">*</span></label>
                        <select
                            value={form.role_id}
                            onChange={e => setForm(p => ({ ...p, role_id: e.target.value }))}
                            className={inputCls}
                        >
                            <option value="">Select role...</option>
                            {roles.map(r => (
                                <option key={r.id} value={r.id}>
                                    {r.role_name.charAt(0).toUpperCase() + r.role_name.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
                        <select
                            value={form.status}
                            onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                            className={inputCls}
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()}
                            className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading}
                            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
