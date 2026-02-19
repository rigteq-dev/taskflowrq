"use client";

export default function DashboardPreview() {
    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                        Everything your team needs,{" "}
                        <span className="text-primary">in one focused workspace</span>
                    </h2>
                    <p className="mt-4 text-muted text-base leading-relaxed">
                        A clean, intuitive dashboard designed to keep your team organized and
                        productive — without the clutter.
                    </p>
                </div>

                {/* Dashboard mockup */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Background glow */}
                    <div className="absolute -inset-8 bg-gradient-to-br from-primary/5 via-transparent to-purple-100/30 rounded-3xl blur-2xl pointer-events-none"></div>

                    <div className="relative bg-white rounded-2xl border border-border shadow-2xl overflow-hidden">
                        {/* Browser chrome */}
                        <div className="flex items-center gap-2 px-6 py-3.5 border-b border-border bg-surface">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="flex-1 flex justify-center">
                                <div className="px-6 py-1.5 bg-white rounded-lg text-xs text-muted-light border border-border flex items-center gap-2">
                                    <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    app.taskflow.io/dashboard
                                </div>
                            </div>
                        </div>

                        {/* App content */}
                        <div className="flex min-h-[420px]">
                            {/* Sidebar */}
                            <div className="w-56 border-r border-border bg-surface/40 p-4 flex flex-col">
                                {/* Logo */}
                                <div className="flex items-center gap-2 mb-6 px-2">
                                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                                        <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                                            <path d="M3 9L7.5 13.5L15 4.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-semibold text-foreground">TaskFlow</span>
                                </div>

                                {/* Nav items */}
                                <div className="space-y-0.5">
                                    {[
                                        { label: "Dashboard", active: true, icon: "📊" },
                                        { label: "Projects", active: false, icon: "📁" },
                                        { label: "My Tasks", active: false, icon: "✅" },
                                        { label: "Team", active: false, icon: "👥" },
                                        { label: "Calendar", active: false, icon: "📅" },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${item.active
                                                ? "bg-primary-light text-primary"
                                                : "text-muted hover:bg-surface-hover"
                                                }`}
                                        >
                                            <span className="text-sm">{item.icon}</span>
                                            {item.label}
                                        </div>
                                    ))}
                                </div>

                                {/* Divider */}
                                <div className="h-px bg-border my-4"></div>

                                {/* Projects */}
                                <div className="px-2 mb-2">
                                    <span className="text-[10px] font-semibold text-muted-light uppercase tracking-wider">
                                        Projects
                                    </span>
                                </div>
                                <div className="space-y-0.5">
                                    {[
                                        { label: "Website Redesign", color: "bg-blue-500" },
                                        { label: "Mobile App v2", color: "bg-purple-500" },
                                        { label: "Marketing Campaign", color: "bg-amber-500" },
                                    ].map((project) => (
                                        <div
                                            key={project.label}
                                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-muted hover:bg-surface-hover transition-colors"
                                        >
                                            <div className={`w-2 h-2 rounded-full ${project.color}`}></div>
                                            {project.label}
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom section */}
                                <div className="mt-auto pt-4 border-t border-border">
                                    <div className="flex items-center gap-2 px-2">
                                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-white">JD</span>
                                        </div>
                                        <div>
                                            <div className="text-xs font-medium text-foreground">John Davis</div>
                                            <div className="text-[10px] text-muted-light">Admin</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Main content */}
                            <div className="flex-1 p-6">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Dashboard</h3>
                                        <p className="text-xs text-muted-light">
                                            Welcome back, John. Here&apos;s your team&apos;s progress today.
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="px-3 py-1.5 bg-surface rounded-lg text-xs text-muted border border-border">
                                            Last 7 days
                                        </div>
                                        <div className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium">
                                            + New Task
                                        </div>
                                    </div>
                                </div>

                                {/* Stats row */}
                                <div className="grid grid-cols-4 gap-3 mb-6">
                                    {[
                                        { label: "Total Tasks", value: "68", change: "+12%", color: "text-green-500" },
                                        { label: "In Progress", value: "14", change: "+3%", color: "text-green-500" },
                                        { label: "Completed", value: "48", change: "+8%", color: "text-green-500" },
                                        { label: "Overdue", value: "6", change: "-2%", color: "text-red-500" },
                                    ].map((stat) => (
                                        <div key={stat.label} className="bg-surface rounded-xl p-3.5">
                                            <div className="text-[10px] text-muted-light mb-1">
                                                {stat.label}
                                            </div>
                                            <div className="flex items-end gap-2">
                                                <span className="text-xl font-bold text-foreground">
                                                    {stat.value}
                                                </span>
                                                <span className={`text-[10px] font-medium ${stat.color} mb-0.5`}>
                                                    {stat.change}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Task table preview */}
                                <div className="bg-surface rounded-xl border border-border overflow-hidden">
                                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                                        <span className="text-xs font-semibold text-foreground">Recent Tasks</span>
                                        <span className="text-[10px] text-primary font-medium">View all →</span>
                                    </div>
                                    <div className="divide-y divide-border">
                                        {[
                                            { task: "Design landing page components", status: "In Progress", assignee: "AK", priority: "High", priorityColor: "bg-red-100 text-red-600", statusColor: "bg-blue-100 text-blue-600" },
                                            { task: "Set up authentication system", status: "Done", assignee: "SM", priority: "Medium", priorityColor: "bg-yellow-100 text-yellow-700", statusColor: "bg-green-100 text-green-600" },
                                            { task: "Create API documentation", status: "To Do", assignee: "RJ", priority: "Low", priorityColor: "bg-slate-100 text-slate-600", statusColor: "bg-slate-100 text-slate-600" },
                                            { task: "Integrate payment gateway", status: "In Progress", assignee: "PL", priority: "High", priorityColor: "bg-red-100 text-red-600", statusColor: "bg-blue-100 text-blue-600" },
                                        ].map((row) => (
                                            <div key={row.task} className="flex items-center px-4 py-2.5 text-xs">
                                                <div className="flex-1 font-medium text-foreground">{row.task}</div>
                                                <div className="w-20">
                                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${row.statusColor}`}>
                                                        {row.status}
                                                    </span>
                                                </div>
                                                <div className="w-16 flex justify-center">
                                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                                                        <span className="text-[8px] font-bold text-primary">{row.assignee}</span>
                                                    </div>
                                                </div>
                                                <div className="w-16 text-right">
                                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${row.priorityColor}`}>
                                                        {row.priority}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
