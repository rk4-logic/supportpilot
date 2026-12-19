import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import TicketTable from "../components/dashboard/TicketTable";
import { tickets } from "../data/mockData";

export default function TicketsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
        ticket.customer.toLowerCase().includes(search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || ticket.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Support Tickets
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage and track all customer support requests.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 md:w-80">
            <Search size={17} className="text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets..."
              className="w-full text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-slate-500" />

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending">Pending</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        <TicketTable tickets={filteredTickets} />

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Showing {filteredTickets.length} of {tickets.length} tickets
        </div>
      </div>
    </div>
  );
}