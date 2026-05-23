"use client";

import { motion } from "framer-motion";
import { 
  Shield, Zap, Search, Brain, 
  Layers, Lock, EyeOff, Cpu,
  Globe, Terminal, MessageSquare, Database
} from "lucide-react";

const features = [
  {
    title: "100% Private",
    description: "Your data never leaves your machine. No cloud, no tracking, no risk.",
    icon: Shield,
    size: "large",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
  },
  {
    title: "Semantic Search",
    description: "Find meaning, not just keywords. Powered by FAISS vector search.",
    icon: Search,
    size: "small",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30",
  },
  {
    title: "Local Inference",
    description: "Runs entirely on your GPU/CPU using Ollama. Zero latency cloud dependency.",
    icon: Cpu,
    size: "small",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
  },
  {
    title: "Agentic Workflows",
    description: "AI agents that can cross-reference, summarize and verify information across multiple files.",
    icon: Brain,
    size: "medium",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30",
  },
  {
    title: "Multi-Doc Analysis",
    description: "Compare and analyze dozens of PDFs simultaneously for complex research tasks.",
    icon: Layers,
    size: "medium",
    color: "from-brand-primary/20 to-indigo-500/20",
    border: "border-brand-primary/30",
  },
  {
    title: "Offline Mode",
    description: "Works perfectly without an internet connection. Research anywhere, anytime.",
    icon: Lock,
    size: "small",
    color: "from-red-500/20 to-rose-500/20",
    border: "border-red-500/30",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Powerful Features. <br />
            <span className="text-gradient">Zero Privacy Compromise.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`
                relative group rounded-3xl p-8 overflow-hidden glass-morphism border ${feature.border}
                ${feature.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                ${feature.size === 'medium' ? 'md:col-span-1 md:row-span-2' : ''}
                ${feature.size === 'small' ? 'md:col-span-1 md:row-span-1' : ''}
              `}
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="mb-6 p-3 w-fit rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-[280px]">
                  {feature.description}
                </p>

                {feature.size === 'large' && (
                   <div className="mt-auto pt-8 grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                         <div className="text-[10px] font-bold text-white/20 uppercase mb-2">Security Score</div>
                         <div className="text-2xl font-heading font-bold text-green-500">A+</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                         <div className="text-[10px] font-bold text-white/20 uppercase mb-2">Encryption</div>
                         <div className="text-2xl font-heading font-bold text-brand-secondary">AES-256</div>
                      </div>
                   </div>
                )}
              </div>

              {/* Animated Border Beam */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
