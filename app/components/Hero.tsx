"use client";

import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
    return (
        <section
            className="relative pt-28 pb-14 lg:pt-32 lg:pb-20 overflow-hidden"
            style={{ background: "var(--gradient-hero)" }}
        >
            {/* Subtle decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left content */}
                    <div className="max-w-xl">
                        {/* Badge */}
                        <div className="animate-fade-in-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary-50 mb-6">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-[pulse-soft_2s_ease-in-out_infinite]"></div>
                            <span className="text-xs font-medium text-primary tracking-wide">
                                Built for growing teams
                            </span>
                        </div>

                        <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.15] tracking-tight">
                            Simple Task Management{" "}
                            <span className="text-primary">for Growing Teams</span>
                        </h1>

                        <p className="animate-fade-in-up animation-delay-200 mt-5 text-lg text-muted leading-relaxed max-w-md">
                            Assign tasks, organize projects, and track progress from one clean
                            and focused dashboard.
                        </p>

                        {/* CTA Buttons */}
                        <div className="animate-fade-in-up animation-delay-300 mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-primary/20"
                            >
                                Start Free
                                <ArrowRight className="w-4 h-4" />
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-foreground rounded-xl border border-border hover:bg-surface-hover transition-all duration-200"
                            >
                                <Play className="w-4 h-4 text-muted" />
                                View Demo
                            </a>
                        </div>

                        {/* Trust indicators */}
                        <div className="animate-fade-in-up animation-delay-400 mt-10 flex items-center gap-6">
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-xs text-muted">Free forever plan</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-xs text-muted">No credit card</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-xs text-muted">Setup in 2 min</span>
                            </div>
                        </div>
                    </div>

                    {/* Right side — Dashboard illustration */}
                    <div className="animate-slide-in-right animation-delay-300 relative hidden lg:block">
                        <div className="animate-float">
                            <DashboardIllustration />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function DashboardIllustration() {
    return (
        <div className="relative">
            {/* Shadow / glow behind */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-purple-200/20 rounded-3xl blur-2xl"></div>

            <div className="relative bg-white rounded-2xl border border-border shadow-xl overflow-hidden">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-surface">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="px-4 py-1 bg-white rounded-md text-[10px] text-muted-light border border-border">
                            app.taskflow.io/dashboard
                        </div>
                    </div>
                </div>

                {/* Dashboard content */}
                <div className="flex">
                    {/* Sidebar */}
                    <div className="w-44 border-r border-border bg-surface/50 p-3 space-y-1">
                        {[
                            { label: "Dashboard", active: true },
                            { label: "Projects", active: false },
                            { label: "My Tasks", active: false },
                            { label: "Team", active: false },
                            { label: "Settings", active: false },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className={`px-3 py-1.5 rounded-md text-[11px] font-medium ${item.active
                                    ? "bg-primary-light text-primary"
                                    : "text-muted-light hover:bg-surface-hover"
                                    }`}
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>

                    {/* Main area */}
                    <div className="flex-1 p-4 min-w-0">
                        {/* Top cards */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            {[
                                { label: "In Progress", value: "12", color: "bg-blue-500" },
                                { label: "Completed", value: "48", color: "bg-green-500" },
                                { label: "Team Members", value: "8", color: "bg-purple-500" },
                            ].map((stat) => (
                                <div key={stat.label} className="bg-surface rounded-lg p-3">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <div className={`w-1.5 h-1.5 rounded-full ${stat.color}`}></div>
                                        <span className="text-[9px] text-muted-light">{stat.label}</span>
                                    </div>
                                    <span className="text-lg font-bold text-foreground">{stat.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Kanban columns */}
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                {
                                    title: "To Do",
                                    color: "bg-slate-400",
                                    tasks: [
                                        { name: "Design system update", progress: 25 },
                                        { name: "API integration", progress: 35 },
                                    ],
                                },
                                {
                                    title: "In Progress",
                                    color: "bg-blue-500",
                                    tasks: [
                                        { name: "Dashboard UI", progress: 65 },
                                        { name: "Auth module", progress: 48 },
                                    ],
                                },
                                {
                                    title: "Done",
                                    color: "bg-green-500",
                                    tasks: [
                                        { name: "User onboarding", progress: 100 },
                                        { name: "Database schema", progress: 100 },
                                    ],
                                },
                            ].map((col) => (
                                <div key={col.title} className="space-y-1.5">
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${col.color}`}></div>
                                        <span className="text-[10px] font-semibold text-foreground">
                                            {col.title}
                                        </span>
                                        <span className="text-[9px] text-muted-light ml-auto">
                                            {col.tasks.length}
                                        </span>
                                    </div>
                                    {col.tasks.map((task) => (
                                        <div
                                            key={task.name}
                                            className="bg-white border border-border rounded-md p-2"
                                        >
                                            <span className="text-[10px] text-foreground font-medium leading-tight block">
                                                {task.name}
                                            </span>
                                            <div className="flex items-center gap-1 mt-1.5">
                                                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary-light to-primary-50 border border-primary/20"></div>
                                                <div className="h-0.5 flex-1 bg-surface rounded-full">
                                                    <div
                                                        className="h-full bg-primary/40 rounded-full"
                                                        style={{
                                                            width: `${task.progress}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
