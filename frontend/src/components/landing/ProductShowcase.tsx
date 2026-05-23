"use client";

import { motion } from "framer-motion";
import { 
  FileText, Search, MessageSquare, 
  BarChart3, Settings, Shield,
  Terminal, Share2, Layers
} from "lucide-react";

export function ProductShowcase() {
  return (
    <section id="demo" className="py-24 relative overflow-hidden bg-surface-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            A Dashboard Designed for <br />
            <span className="text-gradient">Deep Research.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            Everything you need to master your document collections. 
            Local inference, semantic search, and multi-document analysis in one seamless interface.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Main Dashboard Container */}
          <div className="glass-morphism rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl bg-[#0a0f1f]/80">
            <div className="flex h-[600px]">
              {/* Sidebar */}
              <div className="w-64 border-r border-white/5 p-6 hidden md:flex flex-col gap-8">
                <div className="flex items-center gap-3 px-2">
                   <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
                      <FileText className="h-4 w-4 text-white" />
                   </div>
                   <span className="font-bold text-sm">DocuMind</span>
                </div>

                <div className="space-y-1">
                   {[
                     { icon: Search, label: "Global Search", active: false },
                     { icon: FileText, label: "Documents", active: true },
                     { icon: MessageSquare, label: "AI Chats", active: false },
                     { icon: BarChart3, label: "Analytics", active: false },
                   ].map((item, i) => (
                     <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-colors cursor-pointer ${item.active ? "bg-white/5 text-brand-primary" : "text-white/40 hover:text-white hover:bg-white/5"}`}>
                        <item.icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                     </div>
                   ))}
                </div>

                <div className="mt-auto space-y-4">
                   <div className="p-4 rounded-2xl bg-brand-primary/10 border border-brand-primary/20">
                      <div className="text-[10px] uppercase tracking-wider text-brand-primary font-bold mb-1">Local Model</div>
                      <div className="text-xs font-bold mb-2">Llama 3 (8B)</div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <div className="w-2/3 h-full bg-brand-primary" />
                      </div>
                   </div>
                   <div className="flex items-center gap-3 px-3 py-2 text-white/40">
                      <Settings className="h-4 w-4" />
                      <span className="text-sm font-medium">Settings</span>
                   </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col min-w-0">
                 {/* Header */}
                 <div className="h-16 border-b border-white/5 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <span className="text-sm font-bold">Research_Papers_2024.pdf</span>
                       <div className="px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20 text-[10px] text-green-500 font-mono">INDEXED</div>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40"><Share2 className="h-4 w-4" /></div>
                       <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40"><Settings className="h-4 w-4" /></div>
                    </div>
                 </div>

                 {/* Content Grid */}
                 <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-hidden">
                    {/* Left: Document View */}
                    <div className="glass rounded-2xl p-6 border-white/5 flex flex-col gap-4 overflow-hidden relative">
                       <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Document Analysis</span>
                          <Layers className="h-3 w-3 text-white/20" />
                       </div>
                       <div className="space-y-3">
                          <div className="h-3 w-3/4 bg-white/5 rounded" />
                          <div className="h-3 w-full bg-white/5 rounded" />
                          <div className="h-3 w-5/6 bg-white/5 rounded" />
                          <div className="h-3 w-full bg-white/5 rounded" />
                          <div className="h-3 w-4/5 bg-brand-primary/20 rounded border border-brand-primary/30" />
                          <div className="h-3 w-full bg-white/5 rounded" />
                          <div className="h-3 w-3/4 bg-white/5 rounded" />
                       </div>
                       <div className="mt-auto pt-4 border-t border-white/5">
                          <div className="text-[10px] font-bold text-white/20 mb-2">EXTRACTED CITATIONS</div>
                          <div className="flex gap-2">
                             <div className="px-2 py-1 rounded bg-white/5 text-[9px] font-mono">[12]</div>
                             <div className="px-2 py-1 rounded bg-white/5 text-[9px] font-mono">[45]</div>
                             <div className="px-2 py-1 rounded bg-white/5 text-[9px] font-mono">[89]</div>
                          </div>
                       </div>
                    </div>

                    {/* Right: AI Assistant */}
                    <div className="flex flex-col gap-4 overflow-hidden">
                       <div className="flex-1 glass-morphism rounded-2xl p-6 border-brand-primary/20 flex flex-col gap-4">
                          <div className="flex items-center gap-2 mb-2">
                             <div className="w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center"><MessageSquare className="h-3 w-3 text-white" /></div>
                             <span className="text-xs font-bold">DocuMind Assistant</span>
                          </div>
                          <div className="text-xs text-white/60 leading-relaxed">
                             Based on the analysis of the uploaded PDF, the core methodology relies on <strong>Vectorized Semantic Retrieval</strong> to achieve 99.9% accuracy in local RAG flows.
                          </div>
                          <div className="p-3 rounded-xl bg-brand-secondary/5 border border-brand-secondary/20 flex flex-col gap-2">
                             <div className="text-[9px] font-bold text-brand-secondary">SEMANTIC MATCH</div>
                             <div className="text-[10px] text-white/40">Section 4.2: Inference Optimization</div>
                          </div>
                       </div>
                       <div className="h-12 glass rounded-xl border-white/10 flex items-center px-4 gap-3">
                          <Terminal className="h-4 w-4 text-white/20" />
                          <div className="h-2 flex-1 bg-white/5 rounded" />
                          <div className="w-8 h-6 rounded bg-brand-primary/20 flex items-center justify-center"><Search className="h-3 w-3 text-brand-primary" /></div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* Decorative elements around showcase */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/20 blur-[80px] rounded-full -z-10" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-secondary/20 blur-[80px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
