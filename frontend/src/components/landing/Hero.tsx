"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Zap, Database, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-secondary/20 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[100px]" />
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="absolute inset-0 noise" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(white,transparent_85%)] opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Side: Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
            >
              <Zap className="h-4 w-4 text-brand-secondary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-secondary">Privacy-First AI Intelligence</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.1] tracking-tight mb-6"
            >
              Private AI for Your <br />
              <span className="text-gradient">Documents.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Chat with PDFs, research papers, and notes using fully local AI. 
              No cloud uploads. No tracking. Complete privacy on your own hardware.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white text-lg font-semibold group shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)] border-0">
                  Start Analyzing
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="ghost" size="lg" className="h-14 px-8 rounded-full text-white hover:bg-white/5 border border-white/10">
                <Play className="mr-2 h-5 w-5 fill-current" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-white/40"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-brand-secondary" />
                <span>100% Offline</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-brand-secondary" />
                <span>Local AI</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-brand-secondary" />
                <span>Powered by Ollama</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Product Mockup */}
          <motion.div 
            className="flex-1 relative w-full max-w-2xl"
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            <div className="relative glass-morphism rounded-3xl border border-white/20 overflow-hidden shadow-2xl aspect-[4/3] group">
              {/* Fake Dashboard UI */}
              <div className="absolute inset-0 bg-surface-950/40 p-6 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                   <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                   </div>
                   <div className="px-3 py-1 rounded-md bg-brand-primary/10 border border-brand-primary/20 text-[10px] text-brand-primary font-mono">
                      INFERENCE_ACTIVE: LLAMA3-8B
                   </div>
                </div>

                <div className="flex gap-4 flex-1 overflow-hidden">
                   {/* Sidebar */}
                   <div className="w-1/3 flex flex-col gap-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-12 glass rounded-xl flex items-center px-3 gap-2">
                           <div className="w-6 h-6 rounded bg-white/10" />
                           <div className="flex-1 h-2 bg-white/10 rounded" />
                        </div>
                      ))}
                   </div>
                   {/* Main Chat */}
                   <div className="flex-1 flex flex-col gap-4">
                      <div className="p-4 glass rounded-2xl flex flex-col gap-3">
                         <div className="w-1/2 h-2 bg-brand-secondary/30 rounded" />
                         <div className="w-full h-2 bg-white/10 rounded" />
                         <div className="w-3/4 h-2 bg-white/10 rounded" />
                      </div>
                      <div className="p-4 glass-morphism rounded-2xl self-end border-brand-primary/30 flex flex-col gap-2">
                         <div className="w-full h-2 bg-brand-primary/40 rounded" />
                         <div className="w-1/2 h-2 bg-brand-primary/40 rounded" />
                      </div>
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="mt-auto h-12 glass-morphism rounded-xl border-white/20 flex items-center px-4"
                      >
                         <span className="text-xs text-white/40 font-mono">Analyzing semantic embeddings...</span>
                      </motion.div>
                   </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div 
                className="absolute top-10 -right-10 glass-morphism p-4 rounded-2xl border-brand-secondary/30 shadow-xl"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-brand-secondary/20 flex items-center justify-center">
                      <Database className="h-4 w-4 text-brand-secondary" />
                   </div>
                   <div>
                      <div className="text-[10px] text-white/40">Vector DB</div>
                      <div className="text-xs font-bold">12.4k Embeddings</div>
                   </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -bottom-5 -left-5 glass-morphism p-4 rounded-2xl border-brand-primary/30 shadow-xl"
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center">
                      <Shield className="h-4 w-4 text-brand-primary" />
                   </div>
                   <div>
                      <div className="text-[10px] text-white/40">Security</div>
                      <div className="text-xs font-bold">Zero-Cloud Sync</div>
                   </div>
                </div>
              </motion.div>

              {/* Glowing Orb in Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-brand-primary/20 blur-[60px] rounded-full pointer-events-none" />
            </div>

            {/* Parallax Decoration */}
            <div className="absolute -z-10 -top-20 -right-20 w-64 h-64 bg-brand-secondary/10 blur-[80px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
