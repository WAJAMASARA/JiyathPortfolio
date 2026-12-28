"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, FlaskConical, GraduationCap } from "lucide-react";
import SpatialCard from "@/components/ui/SpatialCard";
import { TIMELINE, type TimelineEntry } from "@/lib/portfolio-data";

function TypeIcon({ type }: { type: TimelineEntry["type"] }) {
  switch (type) {
    case "Experience":
      return <Briefcase className="h-4 w-4 text-cyan-300" aria-hidden="true" />;
    case "Research":
      return (
        <FlaskConical className="h-4 w-4 text-emerald-300" aria-hidden="true" />
      );
    case "Education":
      return (
        <GraduationCap className="h-4 w-4 text-indigo-300" aria-hidden="true" />
      );
    default:
      return <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />;
  }
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
            04 // Journey
          </p>
          <div className="mt-2 flex items-center gap-6">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Experience &amp; Credentials
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-indigo-400/40 via-cyan-400/20 to-transparent" />
          </div>
        </motion.div>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-400/35 before:to-transparent md:before:left-8">
          {TIMELINE.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="relative pl-14 md:pl-20"
            >
              {/* Timeline node */}
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#090f1f] shadow-[0_0_20px_rgba(34,211,238,0.2)] md:left-3">
                <TypeIcon type={entry.type} />
              </div>

              <SpatialCard className="p-6 sm:p-7" enableTilt={false}>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                      {entry.type}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-300">
                      {entry.organization}
                      {entry.location ? (
                        <span className="text-slate-500">
                          {" "}
                          · {entry.location}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                    {entry.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpatialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
