import {
    CheckCircle2,
    Clock3,
    MessageSquare,
    Users,
    ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import TicketTable from "../components/dashboard/TicketTable";
import { tickets } from "../data/mockData";

const metrics = [
    {
        title: "Total Tickets",
        value: "1,284",
        change: "+12.5%",
        description: "Compared to last month",
        icon: MessageSquare,
        color: "bg-blue-50 text-blue-600",
    },
    {
        title: "Open Tickets",
        value: "248",
        change: "+8.2%",
        description: "Currently awaiting support",
        icon: Clock3,
        color: "bg-amber-50 text-amber-600",
    },
    {
        title: "Resolved Tickets",
        value: "936",
        change: "+18.4%",
        description: "Successfully completed",
        icon: CheckCircle2,
        color: "bg-emerald-50 text-emerald-600",
    },
    {
        title: "Total Customers",
        value: "3,642",
        change: "+5.6%",
        description: "Registered customers",
        icon: Users,
        color: "bg-violet-50 text-violet-600",
    },
];

const weeklyData = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 68 },
    { day: "Wed", value: 54 },
    { day: "Thu", value: 85 },
    { day: "Fri", value: 62 },
    { day: "Sat", value: 38 },
    { day: "Sun", value: 72 },
];

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <section className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Good afternoon
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Here's an overview of your customer support activity.
                    </p>
                </div>

                <button className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    Last 7 days
                </button>
            </section>

            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                    <StatCard key={metric.title} {...metric} />
                ))}
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-slate-900">Ticket Overview</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Weekly ticket activity
                            </p>
                        </div>

                        <span className="text-sm font-semibold text-emerald-600">
                            +14.8%
                        </span>
                    </div>

                    <div className="mt-8 flex h-56 items-end justify-between gap-4">
                        {weeklyData.map((item) => (
                            <div
                                key={item.day}
                                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                            >
                                <div
                                    className="w-full max-w-12 rounded-t-md bg-blue-500 transition hover:bg-blue-700"
                                    style={{ height: `${item.value}%` }}
                                    title={`${item.value} tickets`}
                                />
                                <span className="text-xs text-slate-400">{item.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="font-bold text-slate-900">Ticket Distribution</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Current ticket status
                    </p>

                    <div className="mt-8 space-y-6">
                        {[
                            { name: "Resolved", value: 72, color: "bg-emerald-500" },
                            { name: "Open", value: 19, color: "bg-blue-500" },
                            { name: "Pending", value: 9, color: "bg-amber-500" },
                        ].map((item) => (
                            <div key={item.name}>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-slate-600">{item.name}</span>
                                    <span className="font-semibold text-slate-800">
                                        {item.value}%
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 rounded-lg bg-blue-50 p-4">
                        <p className="text-sm font-semibold text-blue-900">
                            Great progress!
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-blue-700">
                            Your team has resolved most of the incoming support tickets.
                        </p>
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                    <div>
                        <h2 className="font-bold text-slate-900">Recent Tickets</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Latest customer support requests
                        </p>
                    </div>

                    <a
                        href="/tickets"
                        className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                        View all <ArrowUpRight size={16} />
                    </a>
                </div>

                <TicketTable tickets={tickets.slice(0, 5)} />
            </section>
        </div>
    );
}