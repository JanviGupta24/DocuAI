"use client";

import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { Hero } from "@/components/landing/Hero";
import { TrustSection } from "@/components/landing/TrustSection";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Comparison } from "@/components/landing/Comparison";
import { AICapabilities } from "@/components/landing/AICapabilities";
import { Testimonials, OpenSourceSection, CTA } from "@/components/landing/ExtraSections";
import { FAQ, Footer } from "@/components/landing/FooterSection";
import { motion, useScroll, useSpring } from "framer-motion";

import { useState, useEffect } from "react";

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen w-full bg-background font-body selection:bg-brand-primary/30 text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary z-[110] origin-left"
        style={{ scaleX }}
      />

      <LandingNavbar />
      
      <main>
        <Hero />
        <TrustSection />
        <ProductShowcase />
        <Features />
        <HowItWorks />
        <Comparison />
        <AICapabilities />
        <Testimonials />
        <OpenSourceSection />
        <FAQ />
        <CTA />
      </main>

      <Footer />

      {/* Global Background Noise / Grid */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
         <div className="absolute inset-0 noise" />
      </div>

      <CursorGlow />
    </div>
  );
}

function CursorGlow() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[100] hidden lg:block"
      style={{
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.05), transparent 80%)`
      }}
    />
  );
}
