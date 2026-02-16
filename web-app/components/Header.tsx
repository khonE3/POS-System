"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "@/components/providers/SidebarProvider";

export function Header() {
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white/80 px-6 backdrop-blur-md dark:bg-zinc-900/80 dark:border-zinc-800">
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
        >
          <Menu size={20} />
        </button>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Overview</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-zinc-900 dark:text-white">Admin User</p>
            <p className="text-xs text-zinc-500">Owner</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>
    </header>
  );
}
