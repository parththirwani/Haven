"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 bg-[#06060A]">
      
      {/* Grain overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Halftone grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      {/* Amber bloom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "90%",
          height: "480px",
          background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(251,191,36,0.09) 0%, transparent 65%)",
        }}
      />

      {/* Soft vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* Rotating ornament */}
      <motion.div
        className="absolute top-28 left-[8%] hidden xl:block pointer-events-none opacity-70"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <circle cx="36" cy="36" r="34" stroke="rgba(251,191,36,0.18)" strokeWidth="0.6" strokeDasharray="3 5" />
          <circle cx="36" cy="36" r="22" stroke="rgba(251,191,36,0.08)" strokeWidth="0.6" />
          <circle cx="36" cy="36" r="2.5" fill="rgba(251,191,36,0.35)" />
        </svg>
      </motion.div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-9 flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-400/15 bg-amber-400/[0.04] backdrop-blur-sm"
        style={{ fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace" }}
      >
        <Lock size={12} className="text-amber-400/80" />
        <span className="text-amber-400/90 text-[10.5px] tracking-[0.18em] uppercase font-medium">
          E2E Encrypted · Zero Knowledge
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="text-center font-light tracking-[-0.04em] text-white max-w-4xl leading-[0.95]"
        style={{ fontSize: "clamp(3.25rem, 8.5vw, 6.25rem)" }}
      >
        Your second brain.
        <br />
        <span className="bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 bg-clip-text text-transparent">
          Cryptographically
        </span>
        <br />
        <span className="text-white/25 font-extralight">yours alone.</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.28 }}
        className="mt-7 text-center text-[16.5px] text-zinc-400 max-w-[340px] leading-relaxed font-light tracking-wide"
      >
        Notes, links, passwords, and files — encrypted entirely on your device. We never see the content.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.48 }}
        className="mt-11 flex flex-col sm:flex-row items-center gap-3.5"
      >
        <Link
          href="/signup"
          className="group relative flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-medium text-black transition-all duration-200 active:scale-[0.985] overflow-hidden shadow-[0_0_0_1px_rgba(251,191,36,0.3),0_8px_32px_-8px_rgba(251,191,36,0.4)] hover:shadow-[0_0_0_1px_rgba(251,191,36,0.5),0_12px_40px_-6px_rgba(251,191,36,0.55)]"
          style={{ background: "linear-gradient(135deg, #fcd34d 0%, #f59e0b 100%)" }}
        >
          <span className="relative z-10">Create your vault</span>
          <ArrowRight
            size={15}
            className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </Link>

        <Link
          href="/login"
          className="px-7 py-3.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/[0.03] text-sm font-medium transition-all duration-200"
        >
          Sign in
        </Link>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ scaleY: [0.35, 1, 0.35], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 origin-top"
          style={{ background: "linear-gradient(to bottom, rgba(251,191,36,0.6), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
