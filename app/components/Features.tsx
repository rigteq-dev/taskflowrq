"use client";

import { FolderKanban, UserCheck, ShieldCheck, BarChart3 } from "lucide-react";

const features = [
    {
        icon: FolderKanban,
        title: "Project-Based Organization",
        description:
            "Group tasks under projects to keep work structured and easy to navigate across teams.",
    },
    {
        icon: UserCheck,
        title: "Task Assignment & Tracking",
        description:
            "Assign tasks to team members, set statuses, and follow progress from start to completion.",
    },
    {
        icon: ShieldCheck,
        title: "Role-Based Access Control",
        description:
            "Define Admin and Member roles to control who can create, edit, or manage projects.",
    },
    {
        icon: BarChart3,
        title: "Real-Time Progress Dashboard",
        description:
            "Get instant visibility into your team's workload, priorities, and completion metrics.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary-50 mb-5">
                        <span className="text-xs font-medium text-primary tracking-wide">
                            Core Features
                        </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                        Everything your team needs,{" "}
                        <span className="text-primary">nothing it doesn&apos;t</span>
                    </h2>
                    <p className="mt-4 text-muted text-base leading-relaxed">
                        TaskFlow gives you the essential tools to manage tasks and projects
                        without the complexity of bloated platforms.
                    </p>
                </div>

                {/* Feature cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                    {features.map((feature, i) => (
                        <div
                            key={feature.title}
                            className={`group relative bg-surface rounded-2xl p-6 border border-transparent hover:border-primary/10 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 animate-fade-in-up animation-delay-${(i + 1) * 100}`}
                        >
                            {/* Icon */}
                            <div className="w-11 h-11 rounded-xl bg-primary-light flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                                <feature.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                            </div>

                            <h3 className="text-base font-semibold text-foreground mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-muted leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
