"use client";

import { motion } from "framer-motion";
import SpatialCard from "@/components/ui/SpatialCard";
import { ABOUT_HIGHLIGHTS } from "@/lib/portfolio-data";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
            01 // Profile
          </p>
          <div className="mt-2 flex items-center gap-6">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              About Me
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 via-indigo-400/20 to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpatialCard className="p-7 sm:p-9">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                I&apos;m a Software Engineer and First Class Honours IT graduate
                from the{" "}
                <span className="font-semibold text-white">
                  University of Moratuwa
                </span>
                , focused on architecting reliable, secure, and visually
                compelling full-stack applications.
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-300/90">
                My hands-on engineering spans modern React/Next.js interfaces,
                Spring Boot and NestJS microservices, enterprise Single Sign-On
                (SSO) and BFF security patterns, GitOps cloud automation, and
                agentic AI workflows built around the Model Context Protocol
                (MCP). I also enjoy 3D design and mentoring students through
                hands-on workshops.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "Security-First Mindset",
                  "Cloud-Native Architecture",
                  "Design Systems",
                  "3D & Motion Craft",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </SpatialCard>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.06 }}
              >
                <SpatialCard className="flex h-full flex-col justify-between p-5">
                  <span className="font-mono text-xl font-bold text-cyan-300">
                    {item.value}
                  </span>
                  <div className="mt-4">
                    <h3 className="text-sm font-semibold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </SpatialCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
