"use client";

import { Building2, ListTodo, Rocket } from "lucide-react";

const steps = [
    {
        icon: Building2,
        step: "01",
        title: "Create your workspace",
        description:
            "Set up your company workspace in seconds. Name it, invite your team, and you're ready to go.",
    },
    {
        icon: ListTodo,
        step: "02",
        title: "Add projects & assign tasks",
        description:
            "Create projects, break work into tasks, assign team members, and set priorities with ease.",
    },
    {
        icon: Rocket,
        step: "03",
        title: "Track progress & deliver",
        description:
            "Monitor task statuses in real time, track team output, and complete work faster together.",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="py-16 lg:py-24"
            style={{ background: "var(--gradient-subtle)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary-50 mb-5">
                        <span className="text-xs font-medium text-primary tracking-wide">
                            How It Works
                        </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                        Up and running in{" "}
                        <span className="text-primary">three simple steps</span>
                    </h2>
                    <p className="mt-4 text-muted text-base leading-relaxed">
                        No steep learning curve. No complex configuration. Start managing
                        tasks in minutes.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
                    {/* Connecting line (desktop) */}
                    <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px border-t-2 border-dashed border-primary/15"></div>

                    {steps.map((step, i) => (
                        <div
                            key={step.step}
                            className={`text-center relative animate-fade-in-up animation-delay-${(i + 1) * 200}`}
                        >
                            {/* Step number circle */}
                            <div className="relative inline-flex mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/10 flex items-center justify-center shadow-sm relative z-10">
                                    <step.icon className="w-7 h-7 text-primary" />
                                </div>
                                {/* Step badge */}
                                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center z-20 shadow-sm">
                                    {step.step}
                                </div>
                            </div>

                            <h3 className="text-lg font-semibold text-foreground mb-2">
                                {step.title}
                            </h3>
                            <p className="text-sm text-muted leading-relaxed max-w-xs mx-auto">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
