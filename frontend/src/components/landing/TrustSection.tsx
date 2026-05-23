"use client";

import { motion } from "framer-motion";
import { Code, ShieldCheck, Heart, Users, Star } from "lucide-react";

export function TrustSection() {
  const items = [
    { icon: Code, label: "Open Source", detail: "MIT Licensed" },
    { icon: ShieldCheck, label: "Privacy-First", detail: "No Cloud Uploads" },
    { icon: Heart, label: "Community Driven", detail: "Built for Researchers" },
    { icon: Users, label: "Trusted By", detail: "10k+ Developers" },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 items-center"
          >
            {items.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 group"
              >
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all duration-300">
                  <item.icon className="h-6 w-6 text-white/40 group-hover:text-brand-primary transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white/80">{item.label}</div>
                  <div className="text-xs text-white/40">{item.detail}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* GitHub Stars Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 px-6 py-3 rounded-full glass-morphism border-white/10 flex items-center space-x-4 cursor-pointer hover:border-brand-primary/40 transition-colors"
          >
             <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold">12.4k stars on GitHub</span>
             </div>
             <div className="h-4 w-px bg-white/10" />
             <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                   <div key={i} className="w-6 h-6 rounded-full border-2 border-[#050816] bg-surface-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" className="w-full h-full object-cover" />
                   </div>
                ))}
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
