"use client";

import { useState, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PageHeader from "@/app/components/dashboard/PageHeader";
import { ArrowLeft, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function AddCommentPage() {
    const router = useRouter();
    const params = useParams();
    const taskId = params.id as string;
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!comment.trim()) { setError("Comment cannot be empty."); return; }
        setLoading(true); setError("");

        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { router.push("/login"); return; }

        const { error: err } = await supabase.from("task_comments").insert({
            task_id: taskId,
            user_id: user.id,
            comment: comment.trim(),
        });

        if (err) { setError(err.message); setLoading(false); return; }
        router.push(`/dashboard/tasks/${taskId}`);
        router.refresh();
    };

    return (
        <div className="max-w-lg animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
                <Link href={`/dashboard/tasks/${taskId}`} className="p-2 rounded-xl hover:bg-surface text-muted transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <PageHeader title="Add Comment" subtitle="Leave a comment on this task" />
            </div>

            <div className="bg-white rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-border">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">New Comment</p>
                        <p className="text-xs text-muted">Your comment will be visible to all team members</p>
                    </div>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Comment <span className="text-red-500">*</span></label>
                        <textarea
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                            rows={5}
                            placeholder="Write your comment here..."
                            className="w-full px-4 py-3 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all resize-none"
                        />
                        <p className="text-xs text-muted-light mt-1">{comment.length} characters</p>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => router.back()}
                            className="flex-1 px-4 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:bg-surface transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading}
                            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-colors disabled:opacity-50 shadow-sm">
                            {loading ? "Posting..." : "Post Comment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
