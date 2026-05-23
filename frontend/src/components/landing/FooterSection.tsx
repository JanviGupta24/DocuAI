"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, FileText, Globe, Code, Users, Mail } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "Is my data really private?",
    answer: "Yes. DocuMind AI runs entirely on your local machine. We do not have servers that store your documents or chat history. Your data stays where it belongs: with you.",
  },
  {
    question: "Does it work without internet?",
    answer: "Absolutely. Once you've downloaded the necessary models (via Ollama), DocuMind works 100% offline. No internet connection is required for indexing or chatting.",
  },
  {
    question: "Which LLMs are supported?",
    answer: "We support any model available through Ollama, including Llama 3, Mistral, Gemma, Phi-3, and many others. You can switch between models instantly.",
  },
  {
    question: "Can I analyze multiple PDFs at once?",
    answer: "Yes, our multi-document analysis feature allows you to index entire folders and chat with your whole library as a single context.",
  },
  {
    question: "Is it really free?",
    answer: "DocuMind is open source and free for personal use. We also offer a premium tier for teams that includes advanced collaboration features and support.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Common Questions.</h2>
            <p className="text-white/40">Everything you need to know about DocuMind AI.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-morphism rounded-2xl border border-white/5 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-bold">{faq.question}</span>
                  {openIndex === i ? <Minus className="h-4 w-4 text-brand-primary" /> : <Plus className="h-4 w-4 text-white/40" />}
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-surface-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <Link href="/" className="flex items-center space-x-2 mb-6">
                <FileText className="h-6 w-6 text-brand-primary" />
                <span className="text-xl font-heading font-bold">DocuMind <span className="text-brand-secondary">AI</span></span>
             </Link>
             <p className="text-white/40 text-sm leading-relaxed">
                Building the future of private intelligence. 100% local, 100% yours.
             </p>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-white/20">Product</h4>
             <ul className="space-y-4 text-sm text-white/40">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#demo" className="hover:text-white transition-colors">Demo</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-white/20">Company</h4>
             <ul className="space-y-4 text-sm text-white/40">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-white/20">Social</h4>
             <div className="flex gap-4">
                <Link href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-brand-primary/50 transition-colors">
                   <Globe className="h-4 w-4 text-white/60" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-brand-primary/50 transition-colors">
                   <Code className="h-4 w-4 text-white/60" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-brand-primary/50 transition-colors">
                   <Users className="h-4 w-4 text-white/60" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-brand-primary/50 transition-colors">
                   <Mail className="h-4 w-4 text-white/60" />
                </Link>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
           <p className="text-white/20 text-xs italic">
              "Privacy is not a feature, it's a fundamental right."
           </p>
           <p className="text-white/20 text-xs">
              © 2026 DocuMind AI. All rights reserved.
           </p>
        </div>
      </div>
    </footer>
  );
}
