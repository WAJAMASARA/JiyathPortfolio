import Link from "next/link";
import { Download } from "lucide-react";
import { SITE_CONFIG, withBasePath } from "@/lib/site-config";

const SOCIAL_ITEMS = [
  { label: "GitHub", href: SITE_CONFIG.socialLinks.github },
  { label: "LinkedIn", href: SITE_CONFIG.socialLinks.linkedin },
  { label: "LeetCode", href: SITE_CONFIG.socialLinks.leetcode },
  { label: "Stack Overflow", href: SITE_CONFIG.socialLinks.stackoverflow },
  { label: "Microsoft Learn", href: SITE_CONFIG.socialLinks.microsoftLearn },
  { label: "HackerRank", href: SITE_CONFIG.socialLinks.hackerrank },
  { label: "YouTube", href: SITE_CONFIG.socialLinks.youtube },
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05070d]/85 px-6 py-10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-80"
          >
            {SITE_CONFIG.brandFirst}
            <span className="font-normal text-slate-400">
              {SITE_CONFIG.brandLast}
            </span>
          </Link>
          <p className="mt-1 font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} · {SITE_CONFIG.location} · Built with
            Next.js, Framer Motion &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
          {SOCIAL_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={withBasePath("/Jiyath_Amasara_CV.pdf")}
            download="Jiyath_Amasara_CV.pdf"
            className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-cyan-200 transition-colors hover:bg-cyan-400/20"
          >
            <Download className="h-3 w-3" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </footer>
  );
}