"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { UserPlus } from "lucide-react";

interface Company { id: string; name: string; }

export default function NewMemberPage() {
    const router = useRouter();
    const [currentRole, setCurrentRole] = useState<string>("");
    const [currentCompanyId, setCurrentCompanyId] = useState<string>("");
    const [companies, setCompanies] = useState<Company[]>([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "member",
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
            setCurrentCompanyId(profile.company_id);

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
        if (!form.name.trim() || !form.email.trim() || !form.password) {
            setError("Name, email and password are required."); return;
        }
        if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
        if (!form.company_id) { setError("Please select a company."); return; }
        setLoading(true); setError("");

        const supabase = createClient();
        const { data: roleRow } = await supabase.from("roles").select("id").eq("role_name", form.role).single();
        if (!roleRow) { setError("Role not found."); setLoading(false); return; }

        const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
            email: form.email.trim(),
            password: form.password,
            options: { data: { name: form.name.trim() } },
        });
        if (signUpErr || !signUpData.user) { setError(signUpErr?.message ?? "Failed to create user."); setLoading(false); return; }

        const { error: profileErr } = await supabase.from("profiles").insert({
            id: signUpData.user.id,
            company_id: form.company_id,
            role_id: roleRow.id,
            name: form.name.trim(),
            email: form.email.trim(),
            status: "active",
        });
        if (profileErr) { setError(profileErr.message); setLoading(false); return; }

        router.push("/dashboard/members");
        router.refresh();
    };

    const inputCls = "w-full px-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all bg-white";
    const selectCls = inputCls;

    return (
        <div className="max-w-xl animate-fade-in">
            <PageHeader title="Add Member" subtitle="Invite a new member to your workspace" />
            <div className="bg-white rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-border">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <UserPlus className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">Member Details</p>
                        <p className="text-xs text-muted">New member will be added to the selected company</p>
                    </div>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Full Name <span className="text-red-500">*</span></label>
                        <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="John Doe" className={inputCls} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email <span className="text-red-500">*</span></label>
                        <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="member@company.com" className={inputCls} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Password <span className="text-red-500">*</span></label>
                        <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="Min. 6 characters" className={inputCls} />
                    </div>

                    {/* Company dropdown — only shown to superadmin */}
                    {currentRole === "superadmin" && (
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Company <span className="text-red-500">*</span></label>
                            <select
                                value={form.company_id}
                                onChange={e => setForm(p => ({ ...p, company_id: e.target.value }))}
                                className={selectCls}
                            >
                                <option value="">Select a company...</option>
                                {companies.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Role dropdown */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Role <span className="text-red-500">*</span></label>
                        <select
                            value={form.role}
                            onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                            className={selectCls}
                        >
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()} className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">Cancel</button>
                        <button type="submit" disabled={loading} className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Adding..." : "Add Member"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
