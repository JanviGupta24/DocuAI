"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { tokenStore } from "@/lib/auth/tokenStore";
import { useRouter } from "next/navigation";
import client from "@/lib/api/client";

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsLoggedIn(!!tokenStore.get());
  }, []);

  const handleLogout = async () => {
    try {
      await client.post("/auth/logout");
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      tokenStore.clear();
      setIsLoggedIn(false);
      router.push("/login");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">DocuMind<span className="text-brand-primary">AI</span></span>
        </Link>

        <div className="hidden items-center space-x-6 md:flex">
          <Link href="/#features" className="text-sm font-medium text-surface-400 transition-colors hover:text-white">Features</Link>
          <Link href="/#about" className="text-sm font-medium text-surface-400 transition-colors hover:text-white">About</Link>
          <div className="h-4 w-px bg-surface-800" />
          
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-white hover:text-brand-primary">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout} className="border-red-500/20 text-red-400 hover:bg-red-500/10">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-white hover:text-brand-primary">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
