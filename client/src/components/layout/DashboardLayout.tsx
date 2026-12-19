import { Outlet } from "react-router";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar />

      <div className="min-h-screen pl-64">
        <Header />

        <main className="mx-auto max-w-[1600px] p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}