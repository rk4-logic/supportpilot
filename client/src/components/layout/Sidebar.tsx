import {
  Activity,
  BookOpen,
  ChevronDown,
  Headphones,
  LayoutDashboard,
  MessageSquare,
  Users,
} from "lucide-react";

import { NavLink } from "react-router";

const navigation = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard },
      { name: "Tickets", path: "/tickets", icon: MessageSquare },
      { name: "Customers", path: "/customers", icon: Users },
    ],
  },
  {
    label: "Workspace",
    items: [
      { name: "Knowledge Base", path: "/knowledge-base", icon: BookOpen },
      { name: "Analytics", path: "/analytics", icon: Activity },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-[#101828] text-white">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
          <Headphones size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">SupportPilot</h1>
          <p className="text-xs text-slate-400">Customer Support OS</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-7">
        {navigation.map((group) => (
          <div key={group.label} className="mb-8">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {group.label}
            </p>

            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} strokeWidth={1.8} />
                    {item.name}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-white/5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 text-sm font-semibold">
            JD
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">John Doe</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>

          <ChevronDown size={17} className="text-slate-400" />
        </button>
      </div>
    </aside>
  );
}