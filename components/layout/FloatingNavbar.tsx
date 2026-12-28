"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Menu, X } from "lucide-react";
import { SITE_CONFIG, withBasePath } from "@/lib/site-config";

const NAV_ITEMS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

export default function FloatingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isUnlockPage = Boolean(pathname?.endsWith("/unlock-cv"));

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (isUnlockPage) {
      // Allow native navigation back to /<basePath>/#<sectionId>
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      window.history.pushState(null, "", `#${sectionId}`);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-2xl transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/15 bg-[#070b16]/85 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "border-white/10 bg-[#070b16]/55"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-semibold tracking-tight text-white transition-opacity hover:opacity-85 sm:text-lg"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300">
            JA
          </span>
          <span>
            <span className="font-bold">{SITE_CONFIG.brandFirst}</span>
            <span className="text-slate-400">{SITE_CONFIG.brandLast}</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={isUnlockPage ? withBasePath(`/#${item.id}`) : `#${item.id}`}
                onClick={(event) => handleSectionClick(event, item.id)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/unlock-cv"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
              isUnlockPage
                ? "border-cyan-300 bg-cyan-400 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                : "border-cyan-400/50 bg-cyan-400/15 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_28px_rgba(34,211,238,0.45)]"
            }`}
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unlock CV</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-white/15 bg-[#070b16]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={isUnlockPage ? withBasePath(`/#${item.id}`) : `#${item.id}`}
                  onClick={(event) => handleSectionClick(event, item.id)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
