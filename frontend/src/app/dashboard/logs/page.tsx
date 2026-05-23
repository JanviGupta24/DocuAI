"use client";

import { Sidebar } from "@/components/Sidebar";
import { History, ShieldCheck, Activity, Terminal } from "lucide-react";

export default function LogsPage() {
  const mockLogs = [
    { action: "Document Uploaded", detail: "research_paper_v2.pdf", time: "2 mins ago", status: "success" },
    { action: "Vector Index Created", detail: "doc_69fee554", time: "5 mins ago", status: "success" },
    { action: "Chat Session Started", detail: "Untitled Session", time: "12 mins ago", status: "success" },
    { action: "Ollama Inference", detail: "Query: What is RAG?", time: "13 mins ago", status: "success" },
    { action: "User Login", detail: "Session started", time: "45 mins ago", status: "success" },
  ];

  return (
    <div className="flex min-h-screen bg-surface-900 text-white">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 selection:bg-brand-primary/30">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
            <p className="mt-1 text-surface-400">Monitor local activity and system security</p>
          </div>

          <div className="glass-dark overflow-hidden rounded-3xl border border-white/5">
            <div className="border-b border-white/5 bg-white/5 px-6 py-4 flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-surface-300">Local Integrity Monitoring Active</span>
            </div>
            
            <div className="divide-y divide-white/5 font-mono">
              {mockLogs.map((log, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-5 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-800 text-surface-500">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-white">{log.action}</span>
                        <span className="text-[10px] text-surface-600">— {log.detail}</span>
                      </div>
                      <p className="mt-1 text-xs text-brand-primary/60">{log.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Activity className="h-4 w-4 text-emerald-500/50" />
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter">Verified</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white/5 px-6 py-4 text-center">
                <p className="text-[10px] text-surface-500 font-medium">Detailed audit logs are stored in your local encrypted database.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
