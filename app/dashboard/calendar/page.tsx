"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import PageHeader from "@/app/components/dashboard/PageHeader";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

interface Task { id: string; title: string; status: string; priority: string; }
interface TaskMap { [dateStr: string]: Task[]; }

const PRIORITY_COLOR: Record<string, string> = {
    high: "bg-red-100 text-red-600",
    medium: "bg-amber-100 text-amber-700",
    low: "bg-slate-100 text-slate-600",
};

export default function CalendarPage() {
    const today = new Date();
    const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() });
    const [taskMap, setTaskMap] = useState<TaskMap>({});

    useEffect(() => {
        const load = async () => {
            const supabase = createClient();
            const { data } = await supabase
                .from("tasks")
                .select("id, title, status, priority, created_at")
                .order("created_at");
            if (!data) return;
            const map: TaskMap = {};
            data.forEach(t => {
                const d = new Date(t.created_at);
                const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
                if (!map[key]) map[key] = [];
                map[key].push(t);
            });
            setTaskMap(map);
        };
        load();
    }, []);

    const firstDay = new Date(current.year, current.month, 1).getDay();
    const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();
    const prev = () => setCurrent(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 });
    const next = () => setCurrent(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 });
    const isToday = (d: number) => d === today.getDate() && current.month === today.getMonth() && current.year === today.getFullYear();

    const cells: (number | null)[] = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    // pad to full rows
    while (cells.length % 7 !== 0) cells.push(null);

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader title="Calendar" subtitle="Your tasks at a glance" />

            <div className="bg-white rounded-2xl border border-border overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                            <Calendar className="w-4 h-4 text-blue-500" />
                        </div>
                        <h2 className="text-base font-semibold text-foreground">
                            {MONTHS[current.month]} {current.year}
                        </h2>
                    </div>
                    <div className="flex items-center gap-1">
                        <button onClick={prev} className="p-2 rounded-lg hover:bg-surface text-muted transition-colors">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrent({ year: today.getFullYear(), month: today.getMonth() })}
                            className="px-3 py-1.5 text-xs font-medium text-primary bg-primary/8 rounded-lg hover:bg-primary/15 transition-colors"
                        >
                            Today
                        </button>
                        <button onClick={next} className="p-2 rounded-lg hover:bg-surface text-muted transition-colors">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 border-b border-border">
                    {DAYS.map(d => (
                        <div key={d} className="py-3 text-center text-[11px] font-semibold text-muted-light uppercase tracking-wide">
                            {d}
                        </div>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-7">
                    {cells.map((day, idx) => {
                        const key = day ? `${current.year}-${current.month}-${day}` : null;
                        const tasks = key ? (taskMap[key] ?? []) : [];
                        const active = day ? isToday(day) : false;
                        return (
                            <div
                                key={idx}
                                className={`min-h-[88px] p-2 border-b border-r border-border last:border-r-0 ${!day ? "bg-surface/40" : "hover:bg-surface/50 transition-colors"
                                    } ${idx % 7 === 6 ? "border-r-0" : ""}`}
                            >
                                {day && (
                                    <>
                                        <span className={`inline-flex items-center justify-center w-6 h-6 text-xs font-semibold rounded-full mb-1 ${active
                                                ? "bg-primary text-white"
                                                : "text-foreground"
                                            }`}>
                                            {day}
                                        </span>
                                        <div className="space-y-0.5">
                                            {tasks.slice(0, 2).map(t => (
                                                <div key={t.id} className={`px-1.5 py-0.5 rounded text-[10px] font-medium truncate ${PRIORITY_COLOR[t.priority] ?? "bg-gray-100 text-gray-600"}`}>
                                                    {t.title}
                                                </div>
                                            ))}
                                            {tasks.length > 2 && (
                                                <div className="text-[10px] text-muted-light px-1">+{tasks.length - 2} more</div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="px-6 py-3 border-t border-border flex items-center gap-4">
                    <span className="text-xs text-muted-light">Priority:</span>
                    {[["high", "bg-red-100 text-red-600"], ["medium", "bg-amber-100 text-amber-700"], ["low", "bg-slate-100 text-slate-600"]].map(([label, cls]) => (
                        <span key={label} className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${cls}`}>{label}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
