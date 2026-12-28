"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import SpatialCard from "@/components/ui/SpatialCard";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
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
            03 // Selected Builds
          </p>
          <div className="mt-2 flex items-center gap-6">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Featured Projects
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 via-emerald-400/20 to-transparent" />
          </div>
          <p className="mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
            Public-safe engineering highlights across full-stack architecture,
            agentic AI orchestration, ML-powered CI/CD research, embedded
            systems, and 3D design mentorship.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <SpatialCard className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="flex h-full w-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#070d1c]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent" />
                    <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-[#05070d]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200 backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-[#05070d]/70 px-2 py-0.5 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 font-mono text-xs text-cyan-300/80">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </SpatialCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-[#02040a]/85 backdrop-blur-md" />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1020]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#05070d]/80 text-white transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-[#0b1020]/20 to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-cyan-300">
                  <span>{selected.category}</span>
                  <span className="text-slate-600">·</span>
                  <span>{selected.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-black text-white sm:text-3xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{selected.subtitle}</p>

                <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {selected.summary}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex justify-end border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-400 hover:text-slate-950"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
