"use client";

import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div
                    className="relative rounded-3xl overflow-hidden px-8 py-14 sm:px-16 sm:py-16 text-center"
                    style={{ background: "var(--gradient-cta)" }}
                >
                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
                    <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/20 rounded-full"></div>
                    <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-white/10 rounded-full"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                            Start Managing Your Team
                            <br />
                            the Smart Way
                        </h2>
                        <p className="mt-5 text-base sm:text-lg text-white/70 max-w-md mx-auto leading-relaxed">
                            Join thousands of teams already using TaskFlow to ship work faster
                            and stay organized.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary text-sm font-semibold rounded-xl hover:bg-white/90 transition-all duration-200 shadow-lg shadow-black/10"
                            >
                                Start Free Today
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                        <p className="mt-4 text-xs text-white/50">
                            No credit card required · Free forever plan available
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
