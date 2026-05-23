"use client";

import { Sidebar } from "@/components/Sidebar";
import { Compass, Sparkles, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ExplorePage() {
  return (
    <div className="flex min-h-screen bg-surface-900 text-white">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 selection:bg-brand-primary/30">
        <div className="mx-auto max-w-4xl h-full flex flex-col items-center justify-center text-center">
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-brand-primary/20 blur-[60px] animate-pulse rounded-full" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-primary/10 text-brand-primary">
              <Compass className="h-12 w-12" />
            </div>
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Document Discovery</h1>
          <p className="mt-6 max-w-lg text-lg text-surface-400 leading-relaxed">
            We're building a semantic exploration engine to help you find hidden connections across your entire library. 
            Automated cross-referencing and knowledge graph visualization are coming soon.
          </p>
          
          <div className="mt-12 flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <Sparkles className="h-4 w-4 text-brand-secondary" />
            <span className="text-xs font-bold uppercase tracking-widest text-surface-300">Phase 2: Semantic Mapping</span>
          </div>
        </div>
      </main>
    </div>
  );
}
