"use client";

import { motion } from "framer-motion";
import { Upload, Database, Search, MessageSquare, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload PDFs",
    description: "Drop your documents locally. They never leave your disk.",
  },
  {
    icon: Database,
    title: "Generate Embeddings",
    description: "Our local engine creates semantic vectors for your data.",
  },
  {
    icon: Search,
    title: "Search Semantically",
    description: "Find information across files based on meaning, not text.",
  },
  {
    icon: MessageSquare,
    title: "Chat with AI",
    description: "Ask questions and get verified answers with citations.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden bg-surface-950/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            How it <span className="text-gradient">Works.</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A seamless pipeline designed for maximum privacy and efficiency.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-brand-primary/0 via-brand-primary/20 to-brand-secondary/0 -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 rounded-2xl glass-morphism border-white/10 flex items-center justify-center group-hover:border-brand-primary/50 transition-all duration-500 group-hover:scale-110 shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                    <step.icon className="h-8 w-8 text-brand-primary group-hover:text-brand-secondary transition-colors" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-surface-900 border border-white/10 flex items-center justify-center text-xs font-bold font-heading">
                    {i + 1}
                  </div>
                  {/* Glowing Pulse */}
                  <div className="absolute inset-0 bg-brand-primary/20 blur-[20px] rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 -z-10" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 p-8 rounded-3xl glass-morphism border-green-500/20 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6"
        >
           <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="h-8 w-8 text-green-500" />
           </div>
           <div className="text-center md:text-left">
              <div className="text-lg font-bold mb-1">Final Result: Verified Answers</div>
              <div className="text-white/60 text-sm">
                 DocuMind AI provides precise answers with direct citations from your documents, ensuring you can always verify the source of information.
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
