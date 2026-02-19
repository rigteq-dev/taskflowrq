const STATUS_STYLES: Record<string, string> = {
    // Project statuses
    not_started: "bg-gray-100 text-gray-600",
    active: "bg-emerald-100 text-emerald-700",
    on_hold: "bg-amber-100 text-amber-700",
    pending: "bg-blue-100 text-blue-700",
    completed: "bg-indigo-100 text-indigo-700",
    cancelled: "bg-red-100 text-red-700",
    // Task statuses
    blocked: "bg-red-100 text-red-700",
    in_progress: "bg-blue-100 text-blue-700",
    in_review: "bg-violet-100 text-violet-700",
    qa: "bg-orange-100 text-orange-700",
    // Priority
    low: "bg-gray-100 text-gray-600",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-red-100 text-red-700",
    // Role
    superadmin: "bg-violet-100 text-violet-700",
    admin: "bg-blue-100 text-blue-700",
    member: "bg-emerald-100 text-emerald-700",
};

const LABEL_MAP: Record<string, string> = {
    not_started: "Not Started",
    in_progress: "In Progress",
    in_review: "In Review",
    on_hold: "On Hold",
    superadmin: "Super Admin",
};

interface BadgeProps {
    value: string;
    className?: string;
}

export default function Badge({ value, className = "" }: BadgeProps) {
    const style = STATUS_STYLES[value] ?? "bg-gray-100 text-gray-600";
    const label = LABEL_MAP[value] ?? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${style} ${className}`}>
            {label}
        </span>
    );
}
