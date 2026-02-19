import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PageHeader from "@/app/components/dashboard/PageHeader";
import Badge from "@/app/components/dashboard/Badge";
import { Users, Plus, Mail, UserCog } from "lucide-react";

export default async function MembersPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles").select("*, roles(role_name)").eq("id", user.id).single();
    if (!profile) redirect("/login");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (profile.roles as any)?.role_name as string;
    const canManage = role === "superadmin" || role === "admin";

    const { data: members } = await supabase
        .from("profiles")
        .select("*, roles(role_name)")
        .eq("company_id", profile.company_id)
        .order("created_at", { ascending: false });

    const allMembers = members ?? [];

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Team Members"
                subtitle={`${allMembers.length} member${allMembers.length !== 1 ? "s" : ""} in your workspace`}
                action={canManage ? (
                    <Link href="/dashboard/members/new"
                        className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-hover transition-colors shadow-sm">
                        <Plus className="w-4 h-4" /> Add Member
                    </Link>
                ) : undefined}
            />

            {allMembers.length === 0 ? (
                <div className="bg-white rounded-2xl border border-border p-16 text-center">
                    <Users className="w-12 h-12 text-muted-light mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-foreground">No members yet</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {allMembers.map((member) => {
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        const memberRole = (member.roles as any)?.role_name as string;
                        const isMe = member.id === user.id;
                        return (
                            <div key={member.id} className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <UserCog className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p className="text-sm font-semibold text-foreground truncate">{member.name}</p>
                                            {isMe && <span className="text-[10px] font-semibold bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">You</span>}
                                        </div>
                                        <div className="flex items-center gap-1.5 mt-1">
                                            <Mail className="w-3 h-3 text-muted-light flex-shrink-0" />
                                            <p className="text-xs text-muted truncate">{member.email}</p>
                                        </div>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Badge value={memberRole} />
                                            <Badge value={member.status ?? "active"} />
                                        </div>
                                    </div>
                                </div>

                                {canManage && !isMe && (
                                    <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                                        <Link href={`/dashboard/members/${member.id}`}
                                            className="flex-1 text-center text-xs font-medium text-muted hover:text-foreground py-1.5 rounded-lg hover:bg-surface transition-colors">
                                            View
                                        </Link>
                                        <Link href={`/dashboard/members/${member.id}/edit`}
                                            className="flex-1 text-center text-xs font-medium text-primary hover:text-primary-hover py-1.5 rounded-lg hover:bg-primary/5 transition-colors">
                                            Edit
                                        </Link>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
