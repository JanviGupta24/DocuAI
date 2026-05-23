"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Files, 
  MessageSquare, 
  Settings, 
  LogOut, 
  FileText,
  Compass,
  History
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import client from "@/lib/api/client";
import { tokenStore } from "@/lib/auth/tokenStore";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await client.post("/auth/logout");
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      tokenStore.clear();
      router.push("/login");
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Files, label: "Documents", href: "/dashboard/documents" },
    { icon: MessageSquare, label: "Chat Sessions", href: "/dashboard/chats" },
    { icon: Compass, label: "Explore", href: "/dashboard/explore" },
    { icon: History, label: "Audit Logs", href: "/dashboard/logs" },
  ];

  return (
    <div className="flex h-screen w-64 flex-col border-r border-white/5 bg-surface-950/50 backdrop-blur-xl">
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">DocuMind<span className="text-brand-primary">AI</span></span>
        </Link>
      </div>

      <div className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                isActive 
                  ? "bg-brand-primary/10 text-brand-primary" 
                  : "text-surface-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "mr-3 h-5 w-5 transition-colors",
                isActive ? "text-brand-primary" : "text-surface-500 group-hover:text-surface-300"
              )} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="space-y-1 border-t border-white/5 p-3">
        <Link
          href="/dashboard/settings"
          className="group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-surface-400 transition-all hover:bg-white/5 hover:text-white"
        >
          <Settings className="mr-3 h-5 w-5 text-surface-500 group-hover:text-surface-300" />
          Settings
        </Link>
        <button
          className="group flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300"
          onClick={handleLogout}
        >
          <LogOut className="mr-3 h-5 w-5 text-red-500/50 group-hover:text-red-400" />
          Logout
        </button>
      </div>
    </div>
  );
}
