import Link from "next/link";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen flex">
            {/* Left Brand Panel — hidden on mobile */}
            <div
                className="hidden lg:flex lg:w-[45%] xl:w-[40%] relative flex-col justify-between p-10 xl:p-14 overflow-hidden"
                style={{
                    background: "linear-gradient(160deg, #EEF2FF 0%, #E0E7FF 40%, #F5F3FF 100%)",
                }}
            >
                {/* Decorative shapes */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/3 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 rounded-full translate-y-1/3 -translate-x-1/4"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/5 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/[0.03] rounded-full"></div>

                {/* Top — Logo */}
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M3 9L7.5 13.5L15 4.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-xl font-semibold text-foreground tracking-tight">
                            TaskFlow
                        </span>
                    </Link>
                </div>

                {/* Center — Tagline & illustration */}
                <div className="relative z-10 flex-1 flex flex-col justify-center -mt-10">
                    <h2 className="text-3xl xl:text-4xl font-bold text-foreground tracking-tight leading-tight">
                        Simple task
                        <br />
                        management for
                        <br />
                        <span className="text-primary">focused teams.</span>
                    </h2>
                    <p className="mt-4 text-base text-muted leading-relaxed max-w-sm">
                        Organize projects, assign tasks, and track progress — all from one calm, focused workspace.
                    </p>

                    {/* Floating mini-card illustration */}
                    <div className="mt-10 max-w-xs">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 shadow-lg shadow-primary/5 p-5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-foreground">Sprint 4 Progress</div>
                                    <div className="text-[10px] text-muted-light">3 of 5 tasks complete</div>
                                </div>
                            </div>
                            {/* Progress bar */}
                            <div className="h-1.5 bg-primary-light rounded-full overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: "60%" }}></div>
                            </div>
                            {/* Mini tasks */}
                            <div className="mt-3.5 space-y-2">
                                {[
                                    { label: "Design dashboard wireframe", done: true },
                                    { label: "Set up auth endpoints", done: true },
                                    { label: "Create API docs", done: true },
                                    { label: "Build notification system", done: false },
                                    { label: "User onboarding flow", done: false },
                                ].map((task) => (
                                    <div key={task.label} className="flex items-center gap-2">
                                        <div className={`w-3.5 h-3.5 rounded flex-shrink-0 flex items-center justify-center ${task.done ? "bg-primary" : "border border-border"}`}>
                                            {task.done && (
                                                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className={`text-[11px] ${task.done ? "text-muted line-through" : "text-foreground"}`}>
                                            {task.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom — Trust info */}
                <div className="relative z-10">
                    <p className="text-xs text-muted-light">
                        Trusted by 500+ teams worldwide
                    </p>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex-1 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-16 bg-white">
                <div className="w-full max-w-md">
                    {/* Mobile logo — shown only on small screens */}
                    <div className="lg:hidden mb-10">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                                    <path d="M3 9L7.5 13.5L15 4.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold text-foreground tracking-tight">
                                TaskFlow
                            </span>
                        </Link>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
