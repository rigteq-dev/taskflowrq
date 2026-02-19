"use client";

import { Loader2 } from "lucide-react";

interface PrimaryButtonProps {
    children: React.ReactNode;
    type?: "button" | "submit" | "reset";
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    fullWidth?: boolean;
}

export default function PrimaryButton({
    children,
    type = "submit",
    loading = false,
    disabled = false,
    onClick,
    fullWidth = true,
}: PrimaryButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        ${fullWidth ? "w-full" : ""}
        inline-flex items-center justify-center gap-2
        px-6 py-3 text-sm font-semibold text-white
        bg-primary hover:bg-primary-hover
        rounded-xl transition-all duration-200
        shadow-sm hover:shadow-md hover:shadow-primary/15
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-sm
      `}
        >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
}
