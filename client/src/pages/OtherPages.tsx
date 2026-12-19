import { BookOpen, Users, Activity } from "lucide-react";

import { customers } from "../data/mockData";

export function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your customer relationships.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Company</th>
              <th className="px-5 py-4">Tickets</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b border-slate-50">
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-slate-800">
                    {customer.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {customer.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {customer.company}
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {customer.totalTickets}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      customer.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function KnowledgeBasePage() {
  const articles = [
    "Getting started with SupportPilot",
    "How to manage customer tickets",
    "Understanding ticket priorities",
    "Managing your customer account",
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Knowledge Base
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Organize helpful documentation for your customers.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {articles.map((article, index) => (
          <div
            key={article}
            className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <BookOpen size={22} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                ARTICLE {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold text-slate-800">
                {article}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Documentation and support guidance for your users.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="mt-1 text-sm text-slate-500">
          Understand support performance and customer activity.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          { label: "Average response time", value: "12 min" },
          { label: "Resolution rate", value: "94.6%" },
          { label: "Customer satisfaction", value: "96.2%" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <Activity className="text-blue-600" size={22} />
            <p className="mt-5 text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <Users className="text-blue-600" />
          <h2 className="font-bold text-slate-900">
            Support performance
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          This analytics page currently uses sample metrics. Once the
          backend analytics endpoints are ready, we'll calculate these
          figures from actual ticket activity.
        </p>
      </div>
    </div>
  );
}