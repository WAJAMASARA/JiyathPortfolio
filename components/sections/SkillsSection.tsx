"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, Cpu, Layers } from "lucide-react";
import SpatialCard from "@/components/ui/SpatialCard";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/portfolio-data";

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  { badge: string; iconBg: string; dot: string }
> = {
  cyan: {
    badge: "border-cyan-400/25 bg-cyan-500/10 text-cyan-200",
    iconBg: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300",
    dot: "bg-cyan-400",
  },
  indigo: {
    badge: "border-indigo-400/25 bg-indigo-500/10 text-indigo-200",
    iconBg: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
    dot: "bg-indigo-400",
  },
  emerald: {
    badge: "border-emerald-400/25 bg-emerald-500/10 text-emerald-200",
    iconBg: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    dot: "bg-emerald-400",
  },
  violet: {
    badge: "border-violet-400/25 bg-violet-500/10 text-violet-200",
    iconBg: "border-violet-400/30 bg-violet-500/15 text-violet-300",
    dot: "bg-violet-400",
  },
};

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case "languages":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "frontend":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "backend":
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Cloud className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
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
            02 // Capabilities
          </p>
          <div className="mt-2 flex items-center gap-6">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Technical Stack
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-indigo-400/40 via-cyan-400/20 to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const style = ACCENT_STYLES[category.accent];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <SpatialCard className="p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                    >
                      <CategoryIcon id={category.id} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {category.label}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${style.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpatialCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
