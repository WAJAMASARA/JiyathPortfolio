"use client";

import { useEffect } from "react";

/**
 * Ensures direct URL visits with a hash (e.g. /JiyathPortfolio/#experience)
 * and cross-page returns from /unlock-cv reliably scroll to the target section
 * after hydration in Next.js static export builds.
 */
export default function HashScrollHandler() {
  useEffect(() => {
    const scrollToHash = () => {
      const rawHash = window.location.hash;
      if (!rawHash || rawHash.length < 2) return;
      const targetId = decodeURIComponent(rawHash.slice(1));
      const el = document.getElementById(targetId);
      if (!el) return;

      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const timer = window.setTimeout(scrollToHash, 120);
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return null;
}
