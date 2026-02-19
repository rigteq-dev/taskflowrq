"use client";

import { Loader2 } from "lucide-react";

interface ActionButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "danger" | "ghost";
    size?: "sm" | "md";
    loading?: boolean;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
    icon?: React.ReactNode;
}

const VARIANTS = {
    primary: "bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-md hover:shadow-primary/15",
    secondary: "bg-white text-foreground border border-border hover:bg-surface",
    danger: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",
    ghost: "text-muted hover:bg-surface hover:text-foreground",
};

const SIZES = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
};

export default function ActionButton({
    children,
    onClick,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    icon,
}: ActionButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]}`}
        >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : icon}
            {children}
        </button>
    );
}
