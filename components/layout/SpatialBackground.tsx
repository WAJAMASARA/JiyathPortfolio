"use client";

/**
 * Pure dark obsidian spatial atmosphere with subtle glowing radial gradients
 * and an architectural dot grid. Zero background photo and zero WebGL overhead.
 */
export default function SpatialBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070d]"
    >
      <div className="absolute -left-28 top-0 h-[36rem] w-[36rem] rounded-full bg-cyan-500/12 blur-[140px]" />
      <div className="absolute -right-28 top-1/4 h-[34rem] w-[34rem] rounded-full bg-indigo-500/14 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-emerald-500/8 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />
    </div>
  );
}
