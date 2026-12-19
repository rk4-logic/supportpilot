import type { TicketTableProps } from "../../types";

const statusStyles: Record<string, string> = {
  Open: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Pending: "bg-orange-50 text-orange-700",
  Resolved: "bg-emerald-50 text-emerald-700",
};

const priorityStyles: Record<string, string> = {
  Low: "text-slate-500",
  Medium: "text-blue-600",
  High: "text-orange-600",
  Urgent: "text-red-600",
};

export default function TicketTable({ tickets }: TicketTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
            <th className="px-5 py-4 font-semibold">Ticket</th>
            <th className="px-5 py-4 font-semibold">Customer</th>
            <th className="px-5 py-4 font-semibold">Priority</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Assignee</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <tr
              key={ticket.id}
              className="border-b border-slate-50 transition hover:bg-slate-50"
            >
              <td className="px-5 py-4">
                <p className="text-xs font-medium text-blue-600">
                  {ticket.id}
                </p>
                <p className="mt-1 max-w-64 truncate text-sm font-semibold text-slate-800">
                  {ticket.subject}
                </p>
              </td>

              <td className="px-5 py-4">
                <p className="text-sm font-medium text-slate-700">
                  {ticket.customer}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {ticket.email}
                </p>
              </td>

              <td className="px-5 py-4">
                <span
                  className={`text-xs font-semibold ${priorityStyles[ticket.priority]}`}
                >
                  {ticket.priority}
                </span>
              </td>

              <td className="px-5 py-4">
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[ticket.status]}`}
                >
                  {ticket.status}
                </span>
              </td>

              <td className="px-5 py-4 text-sm text-slate-600">
                {ticket.assignee}
              </td>
            </tr>
          ))}

          {tickets.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="px-5 py-12 text-center text-sm text-slate-500"
              >
                No tickets found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}