"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import OrderNotifier from "@/components/admin/OrderNotifier";

export default function AdminShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-gray-50 min-h-screen text-gray-800">
      <OrderNotifier />
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col min-h-screen lg:h-screen lg:overflow-y-auto">
        <header className="bg-white border-b flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 sticky top-0 z-30 shadow-sm gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-2 text-gray-700 hover:bg-gray-100 active:scale-95 transition"
            >
              <Menu size={20} />
            </button>
            <h2 className="font-bold text-gray-500 uppercase text-[11px] sm:text-xs tracking-widest truncate">
              Eminabadi Admin Portal
            </h2>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-[10px] font-bold text-emerald-600 uppercase whitespace-nowrap">
              System Live
            </span>
          </div>
        </header>
        <main className="p-3 sm:p-5 md:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
