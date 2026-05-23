"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const features = [
  "100% Offline Support",
  "Zero-Data Cloud Sync",
  "Local LLM Inference",
  "Privacy-by-Design",
  "Multi-Doc Analysis",
  "One-Time Payment / Free",
  "Custom Vector Database",
];

export function Comparison() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            The <span className="text-gradient">Local</span> Advantage.
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Why researchers are switching from cloud AI to DocuMind.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-morphism rounded-[2rem] border border-white/10 overflow-hidden"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-8 text-sm font-bold text-white/40 uppercase tracking-widest">Feature</th>
                  <th className="p-8 text-sm font-bold text-brand-primary uppercase tracking-widest text-center">DocuMind AI</th>
                  <th className="p-8 text-sm font-bold text-white/20 uppercase tracking-widest text-center">Cloud AI Tools</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, i) => (
                  <motion.tr 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="p-8 font-medium">{feature}</td>
                    <td className="p-8 text-center">
                       <div className="flex justify-center">
                          <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center border border-brand-primary/30 group-hover:scale-110 transition-transform">
                             <Check className="h-4 w-4 text-brand-primary" />
                          </div>
                       </div>
                    </td>
                    <td className="p-8 text-center">
                       <div className="flex justify-center">
                          <X className="h-5 w-5 text-white/20" />
                       </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <div className="mt-12 p-8 rounded-3xl bg-brand-primary/5 border border-brand-primary/20 text-center">
             <p className="text-white/70 italic text-sm">
               "DocuMind AI gives you the power of world-class LLMs without ever asking for your data. 
               It's not just a tool, it's a commitment to digital sovereignty."
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}
