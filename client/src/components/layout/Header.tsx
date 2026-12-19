import { Bell, Search, Plus } from "lucide-react";
import { useLocation } from "react-router";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/tickets": "Tickets",
  "/customers": "Customers",
  "/knowledge-base": "Knowledge Base",
  "/analytics": "Analytics",
};

export default function Header() {
  const location = useLocation();

  const title = pageTitles[location.pathname] ?? "SupportPilot";

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Welcome back, John. Here's what's happening today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            placeholder="Search anything..."
            className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-400">
            /
          </kbd>
        </div>

        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <button className="hidden items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 sm:flex">
          <Plus size={17} />
          New Ticket
        </button>
      </div>
    </header>
  );
}