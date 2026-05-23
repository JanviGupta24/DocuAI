"use client";

import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Settings, Shield, User, Lock, Bell, Database } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-surface-900 text-white">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 selection:bg-brand-primary/30">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="mt-1 text-surface-400">Manage your account and platform preferences</p>
          </div>

          <div className="space-y-8">
            {/* Profile Section */}
            <section className="glass-dark rounded-3xl border border-white/5 p-8">
              <div className="mb-6 flex items-center space-x-3">
                <User className="h-6 w-6 text-brand-primary" />
                <h2 className="text-xl font-bold">Profile Information</h2>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Input label="Full Name" defaultValue="John Doe" />
                <Input label="Email Address" defaultValue="john@example.com" disabled />
              </div>
              <div className="mt-8">
                <Button size="sm">Save Changes</Button>
              </div>
            </section>

            {/* Security Section */}
            <section className="glass-dark rounded-3xl border border-white/5 p-8">
              <div className="mb-6 flex items-center space-x-3">
                <Shield className="h-6 w-6 text-brand-secondary" />
                <h2 className="text-xl font-bold">Security & Privacy</h2>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                  <div>
                    <h3 className="font-semibold">Local-First Encryption</h3>
                    <p className="text-sm text-surface-400 text-balance">All your documents are encrypted locally before being processed.</p>
                  </div>
                  <div className="h-6 w-12 rounded-full bg-brand-primary relative">
                    <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Ollama Connection</h3>
                    <p className="text-sm text-surface-400">Current status: Connected (llama3)</p>
                  </div>
                  <Button variant="outline" size="sm">Reconnect</Button>
                </div>
              </div>
            </section>

            {/* Danger Zone */}
            <section className="rounded-3xl border border-red-500/20 bg-red-500/5 p-8">
              <div className="mb-6 flex items-center space-x-3 text-red-400">
                <Lock className="h-6 w-6" />
                <h2 className="text-xl font-bold">Danger Zone</h2>
              </div>
              <p className="mb-6 text-sm text-surface-400">Deleting your account will permanently remove all your documents and chat history from this local instance.</p>
              <Button variant="ghost" className="text-red-400 hover:bg-red-500/10 hover:text-red-300">Delete Account</Button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
