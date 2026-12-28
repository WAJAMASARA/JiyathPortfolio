"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Lock, Sparkles } from "lucide-react";
import { HERO_ROLES } from "@/lib/portfolio-data";
import { SITE_CONFIG } from "@/lib/site-config";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen items-center overflow-x-clip px-6 pb-20 pt-28 sm:px-10 lg:px-16"
    >
      {/* 2D Waving Cartoon anchored ONLY in the top corner of the hero (scrolls away naturally with the page) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="pointer-events-none absolute right-5 top-24 z-20 flex flex-col items-end sm:right-8 lg:right-12 lg:top-24"
      >
        <div className="mb-1.5 mr-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#080e1d]/90 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Hey there!</span>
        </div>

        <div className="animate-corner-wave relative h-24 w-24 overflow-hidden rounded-full border-2 border-cyan-400/40 bg-[#05070d] shadow-[0_14px_38px_rgba(34,211,238,0.22)] sm:h-28 sm:w-28 lg:h-36 lg:w-36 xl:h-40 xl:w-40">
          <Image
            src={SITE_CONFIG.cartoonWaveImagePath}
            alt="Cartoon illustration of Jiyath waving hello"
            fill
            priority
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 160px"
            className="object-cover object-top"
          />
          {/* Subtle inner ring sheen */}
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
        </div>
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 pt-10 sm:pt-6 lg:grid-cols-12 lg:pt-8">
        <div className="lg:col-span-7">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-200">
              {SITE_CONFIG.location} · Open to Build
            </span>
          </motion.div>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-2 text-base font-medium text-slate-300 sm:text-lg"
          >
            Hello, I&apos;m{" "}
            <span className="font-semibold text-white">{SITE_CONFIG.name}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Crafting{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              Resilient
            </span>{" "}
            Digital Systems
          </motion.h1>

          {/* Smooth animated role switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-5 flex h-10 items-center gap-3 font-mono text-lg text-cyan-200 sm:text-xl"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROLES[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-0 top-1.5"
                >
                  {HERO_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            First Class Honours IT graduate engineering secure full-stack web
            platforms, cloud-native architectures, and agentic AI workflows with
            a sharp eye for modern UI craft.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/unlock-cv"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-sm font-bold tracking-wide text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.4)] transition-all hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(34,211,238,0.65)] sm:text-base"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Unlock CV</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-300/50 hover:bg-white/10 sm:text-base"
            >
              <span>Explore Projects</span>
              <ArrowDownRight
                className="h-4 w-4 text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Quick public links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-slate-400"
          >
            <Link
              href={SITE_CONFIG.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              GitHub ↗
            </Link>
            <Link
              href={SITE_CONFIG.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              LinkedIn ↗
            </Link>
            <Link
              href={SITE_CONFIG.socialLinks.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              LeetCode ↗
            </Link>
            <Link
              href="#contact"
              className="transition-colors hover:text-cyan-300"
            >
              Contact ↓
            </Link>
          </motion.div>
        </div>

        {/* Right column: crisp engineering snapshot card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="hidden lg:col-span-5 lg:mt-24 lg:block"
        >
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#0b1020]/65 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]" />
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-200">
                  Engineering Profile
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                UOM · IT
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#060a14]/70 px-4 py-3">
                <span className="font-mono text-xs text-slate-400">Degree</span>
                <span className="text-sm font-semibold text-white">
                  First Class Honours (3.74)
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#060a14]/70 px-4 py-3">
                <span className="font-mono text-xs text-slate-400">Focus</span>
                <span className="text-sm font-semibold text-cyan-200">
                  Full-Stack · Cloud · MCP AI
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#060a14]/70 px-4 py-3">
                <span className="font-mono text-xs text-slate-400">CV Gate</span>
                <span className="text-sm font-semibold text-emerald-300">
                  Server-Verified Puzzle
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
          Scroll
        </span>
        <div className="h-9 w-px bg-gradient-to-b from-cyan-400/70 to-transparent" />
      </div>
    </section>
  );
}
