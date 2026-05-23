"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { MessageSquare, Calendar, ChevronRight, Search, Trash2, Clock } from "lucide-react";
import client from "@/lib/api/client";
import { Button } from "@/components/ui/Button";

export default function ChatsHistoryPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const { data } = await client.get("/chat");
      setSessions(data.data);
    } catch (err) {
      console.error("Failed to fetch sessions", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-surface-900 text-white">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 selection:bg-brand-primary/30">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Chat Sessions</h1>
              <p className="mt-1 text-surface-400">Continue your previous conversations</p>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
              <input
                type="text"
                placeholder="Search chats..."
                className="h-11 w-64 rounded-xl border border-white/5 bg-white/5 pl-10 pr-4 text-sm transition-all focus:border-brand-primary/50 focus:outline-none focus:ring-2 focus:ring-brand-primary/10"
              />
            </div>
          </div>

          <div className="space-y-4">
            {sessions.length > 0 ? (
              sessions.map((session) => (
                <Link 
                  key={session._id} 
                  href={`/chat/${session._id}`}
                  className="group flex items-center justify-between glass-dark rounded-2xl border border-white/5 p-5 transition-all hover:bg-white/[0.04] hover:border-brand-primary/30 shadow-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <MessageSquare className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-surface-100 group-hover:text-white transition-colors">{session.title || "Untitled Session"}</h3>
                      <div className="mt-1 flex items-center space-x-3 text-xs text-surface-500 font-medium">
                        <span className="flex items-center">
                          <Calendar className="mr-1 h-3.5 w-3.5" />
                          {new Date(session.updatedAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3.5 w-3.5" />
                          {session.messages.length} messages
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 text-surface-500 hover:text-red-400">
                        <Trash2 className="h-5 w-5" />
                    </Button>
                    <ChevronRight className="h-5 w-5 text-surface-600 transition-transform group-hover:translate-x-1 group-hover:text-brand-primary" />
                  </div>
                </Link>
              ))
            ) : isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
                    <p className="text-surface-500 font-medium tracking-widest uppercase text-xs">Loading history...</p>
                </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="mb-6 rounded-full bg-white/5 p-8">
                  <MessageSquare className="h-12 w-12 text-surface-700" />
                </div>
                <h3 className="text-xl font-bold">No chats yet</h3>
                <p className="mt-2 text-surface-500 max-w-xs">Start a conversation by selecting a document from your dashboard.</p>
                <Link href="/dashboard" className="mt-8">
                    <Button size="sm">Go to Dashboard</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
