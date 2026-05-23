"use client";

import { motion } from "framer-motion";
import { Star, Code, Terminal, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Testimonials() {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "PhD Researcher",
      content: "DocuMind has completely changed how I handle my research papers. Being able to chat with 50+ papers at once locally is a game changer.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    },
    {
      name: "Sarah Chen",
      role: "Software Engineer",
      content: "Privacy was my biggest concern with AI. DocuMind solved that. It's fast, private, and the local inference is surprisingly powerful.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    {
      name: "James Wilson",
      role: "Data Scientist",
      content: "The semantic search is incredibly accurate. It finds connections in my documentation that I would have never spotted manually.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-surface-950/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4">Trusted by the Best.</h2>
          <div className="flex justify-center gap-1">
             {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {testimonials.map((t, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-8 rounded-[2rem] glass-morphism border-white/5 hover:border-brand-primary/20 transition-all group"
             >
                <p className="text-white/70 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-primary/20">
                      <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">{t.role}</div>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

export function OpenSourceSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass-morphism rounded-[3rem] border border-white/10 p-12 lg:p-20 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/5 blur-[100px] -z-10" />
           
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left">
                 <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                    <Code className="h-4 w-4 text-white/60" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Community Driven</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Open Source at Heart.</h2>
                 <p className="text-white/60 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    DocuMind is built for the community. Audit our code, contribute to our features, and help us build the most secure AI platform for research.
                 </p>
                 <Link href="https://github.com" target="_blank">
                    <Button size="lg" className="h-14 px-8 rounded-full bg-white text-black hover:bg-white/90 font-bold border-0">
                       <Code className="mr-2 h-5 w-5" />
                       Star on GitHub
                    </Button>
                 </Link>
              </div>

              <div className="flex-1 w-full max-w-lg">
                 <div className="glass bg-black/40 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                    <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                       <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                       </div>
                       <div className="text-[10px] font-mono text-white/20">documind-cli --version</div>
                    </div>
                    <div className="p-6 font-mono text-xs space-y-2">
                       <div className="flex gap-3"><span className="text-brand-primary">$</span> <span className="text-white/40">git clone documind/core</span></div>
                       <div className="text-white/20">Cloning into 'documind'...</div>
                       <div className="flex gap-3"><span className="text-brand-primary">$</span> <span className="text-white/40">npm install</span></div>
                       <div className="text-white/20">Added 1,245 packages in 4s</div>
                       <div className="flex gap-3"><span className="text-brand-primary">$</span> <span className="text-white/40">documind init</span></div>
                       <div className="text-brand-secondary">✓ Local environment initialized.</div>
                       <div className="text-brand-secondary">✓ Vector DB (FAISS) ready.</div>
                       <div className="text-brand-secondary animate-pulse">✓ Local LLM (Llama 3) active.</div>
                       <div className="flex gap-3 mt-4"><span className="text-brand-primary">$</span> <span className="text-white/80 animate-blink">_</span></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-heading font-bold mb-8">
              Your Documents Deserve <br />
              <span className="text-gradient">Private AI.</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Join thousands of researchers and developers who have already made the switch to secure, local-first intelligence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/register">
                <Button size="lg" className="h-16 px-12 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white text-xl font-bold shadow-[0_0_50px_-10px_rgba(139,92,246,0.5)] border-0">
                  Start Free Now
                </Button>
              </Link>
              <Link href="https://github.com">
                <Button variant="outline" size="lg" className="h-16 px-12 rounded-full border-white/10 text-white hover:bg-white/5 text-xl font-bold">
                  View GitHub
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Cinematic Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-brand-primary/20 blur-[150px] -z-10" />
        <div className="absolute inset-0 bg-mesh opacity-30 -z-10" />
      </div>
    </section>
  );
}
