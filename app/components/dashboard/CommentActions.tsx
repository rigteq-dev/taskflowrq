"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Pencil, Trash2, Check, X } from "lucide-react";

interface CommentActionsProps {
    commentId: string;
    taskId: string;
    initialText: string;
    canEdit: boolean;
    canDelete: boolean;
}

export default function CommentActions({ commentId, taskId, initialText, canEdit, canDelete }: CommentActionsProps) {
    const router = useRouter();
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(initialText);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    const handleSave = async () => {
        if (!text.trim()) return;
        setSaving(true); setError("");
        const supabase = createClient();
        const { error: err } = await supabase.from("task_comments").update({ comment: text.trim() }).eq("id", commentId);
        setSaving(false);
        if (err) { setError(err.message); return; }
        setEditing(false);
        router.refresh();
    };

    const handleDelete = async () => {
        if (!confirm("Delete this comment?")) return;
        setDeleting(true);
        const supabase = createClient();
        await supabase.from("task_comments").delete().eq("id", commentId);
        router.refresh();
    };

    if (editing) {
        return (
            <div className="w-full mt-1">
                <textarea
                    value={text}
                    onChange={e => setText(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    autoFocus
                />
                {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                <div className="flex gap-2 mt-2">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50"
                    >
                        <Check className="w-3 h-3" /> {saving ? "Saving..." : "Save"}
                    </button>
                    <button
                        onClick={() => { setEditing(false); setText(initialText); }}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-muted border border-border rounded-lg hover:bg-surface transition-colors"
                    >
                        <X className="w-3 h-3" /> Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {canEdit && (
                <button
                    onClick={() => setEditing(true)}
                    title="Edit comment"
                    className="p-1 rounded-md text-muted-light hover:text-primary hover:bg-primary/5 transition-colors"
                >
                    <Pencil className="w-3 h-3" />
                </button>
            )}
            {canDelete && (
                <button
                    onClick={handleDelete}
                    disabled={deleting}
                    title="Delete comment"
                    className="p-1 rounded-md text-muted-light hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                    <Trash2 className="w-3 h-3" />
                </button>
            )}
        </div>
    );
}
