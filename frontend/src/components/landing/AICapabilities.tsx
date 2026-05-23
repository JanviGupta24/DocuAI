"use client";

import { motion } from "framer-motion";
import { 
  Zap, Brain, Search, 
  Terminal, Share2, Layers,
  Database, Shield, Cpu
} from "lucide-react";

const capabilities = [
  {
    title: "RAG Engine",
    detail: "Retrieval-Augmented Generation at its peak. Efficient, precise, and fast.",
    icon: Database,
  },
  {
    title: "Local LLMs",
    detail: "Support for Llama 3, Mistral, Gemma, and more via Ollama integration.",
    icon: Cpu,
  },
  {
    title: "Semantic Graph",
    detail: "Visualize relationships between your documents with our embedding graph.",
    icon: Share2,
  },
  {
    title: "Agentic Workflows",
    detail: "Let autonomous agents perform complex research and summarization tasks.",
    icon: Brain,
  },
];

export function AICapabilities() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#050816]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Capability Cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
             {capabilities.map((cap, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="p-8 rounded-3xl glass-morphism border-white/5 hover:border-brand-primary/30 transition-all group"
               >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-primary/10 transition-colors">
                     <cap.icon className="h-6 w-6 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{cap.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{cap.detail}</p>
               </motion.div>
             ))}
          </div>

          {/* Right: Technical Visualization */}
          <div className="flex-1 relative">
             <div className="relative glass-morphism rounded-[2.5rem] border border-white/10 p-10 overflow-hidden">
                <div className="absolute inset-0 bg-mesh opacity-20" />
                <div className="relative z-10">
                   <div className="flex items-center gap-4 mb-10">
                      <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center"><Terminal className="h-5 w-5 text-white" /></div>
                      <div>
                         <div className="text-sm font-bold">Local Inference Stats</div>
                         <div className="text-[10px] text-white/40 uppercase tracking-widest">Active Session</div>
                      </div>
                   </div>

                   <div className="space-y-8">
                      {[
                        { label: "Token Generation", value: "45 tok/s", progress: 85 },
                        { label: "Vector Search", value: "1.2ms", progress: 95 },
                        { label: "Memory Usage", value: "4.2 GB", progress: 40 },
                      ].map((stat, i) => (
                        <div key={i}>
                           <div className="flex justify-between text-sm mb-2">
                              <span className="text-white/60">{stat.label}</span>
                              <span className="font-mono text-brand-secondary">{stat.value}</span>
                           </div>
                           <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${stat.progress}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                              />
                           </div>
                        </div>
                      ))}
                   </div>

                   <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 border-dashed">
                      <div className="flex items-center gap-3 text-xs text-white/40 font-mono">
                         <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         system_ready: all_modules_loaded
                      </div>
                      <div className="mt-4 flex gap-2">
                         <div className="h-2 w-16 bg-white/10 rounded" />
                         <div className="h-2 w-24 bg-white/10 rounded" />
                         <div className="h-2 w-8 bg-brand-primary/40 rounded" />
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Floating Orbs */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-secondary/20 blur-[60px] rounded-full" />
             <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-primary/20 blur-[60px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
