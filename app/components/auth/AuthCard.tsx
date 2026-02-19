interface AuthCardProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
    return (
        <div className="w-full max-w-md mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    {title}
                </h1>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                    {subtitle}
                </p>
            </div>

            {/* Card content */}
            <div className="space-y-5">
                {children}
            </div>
        </div>
    );
}
