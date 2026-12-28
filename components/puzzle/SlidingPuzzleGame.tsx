"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import SpatialCard from "@/components/ui/SpatialCard";
import {
  applyMove,
  generateSolvableBoard,
  isSolved,
  SOLVED_STATE,
} from "@/lib/puzzle";
import { SITE_CONFIG, withBasePath } from "@/lib/site-config";

const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

type GamePhase = "loading" | "playing" | "verifying" | "unlocked" | "error";

export default function SlidingPuzzleGame() {
  const [phase, setPhase] = useState<GamePhase>("loading");
  const [board, setBoard] = useState<number[]>([...SOLVED_STATE]);
  const [challengeToken, setChallengeToken] = useState<string>("");
  const [moves, setMoves] = useState<number[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [hasTriggeredAutoDownload, setHasTriggeredAutoDownload] =
    useState(false);
  const timerRef = useRef<number | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const triggerDownload = useCallback((url: string) => {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = SITE_CONFIG.cvDisplayName;
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  const fireCelebration = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const colors = ["#22d3ee", "#818cf8", "#34d399", "#f8fafc"];
    void confetti({
      particleCount: 85,
      spread: 72,
      origin: { y: 0.6 },
      colors,
    });
    window.setTimeout(() => {
      void confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      void confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 240);
  }, []);

  const startNewChallenge = useCallback(async () => {
    stopTimer();
    setPhase("loading");
    setMoves([]);
    setSeconds(0);
    setDownloadUrl("");
    setErrorMessage("");
    setHasTriggeredAutoDownload(false);

    if (IS_STATIC_EXPORT) {
      setBoard(generateSolvableBoard(10));
      setChallengeToken("static-demo");
      setPhase("playing");
      return;
    }

    try {
      const response = await fetch(withBasePath("/api/puzzle/challenge"), {
        method: "GET",
        cache: "no-store",
      });
      const data = (await response.json()) as {
        board?: number[];
        challengeToken?: string;
        error?: string;
      };
      if (!response.ok || !data.board || !data.challengeToken) {
        throw new Error(
          data.error ?? "Unable to initialize puzzle challenge on the server."
        );
      }
      setBoard(data.board);
      setChallengeToken(data.challengeToken);
      setPhase("playing");
    } catch (err) {
      setPhase("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Secure puzzle verification requires a Node/serverless host (e.g. Vercel)."
      );
    }
  }, [stopTimer]);

  useEffect(() => {
    let cancelled = false;

    if (IS_STATIC_EXPORT) {
      const id = window.setTimeout(() => {
        if (cancelled) return;
        setBoard(generateSolvableBoard(10));
        setChallengeToken("static-demo");
        setPhase("playing");
      }, 0);
      return () => {
        cancelled = true;
        window.clearTimeout(id);
        stopTimer();
      };
    }

    fetch(withBasePath("/api/puzzle/challenge"), {
      method: "GET",
      cache: "no-store",
    })
      .then(async (response) => {
        const data = (await response.json()) as {
          board?: number[];
          challengeToken?: string;
          error?: string;
        };
        if (!response.ok || !data.board || !data.challengeToken) {
          throw new Error(
            data.error ?? "Unable to initialize puzzle challenge on the server."
          );
        }
        return { board: data.board, challengeToken: data.challengeToken };
      })
      .then(({ board: nextBoard, challengeToken: nextToken }) => {
        if (cancelled) return;
        setBoard(nextBoard);
        setChallengeToken(nextToken);
        setPhase("playing");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setPhase("error");
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Secure puzzle verification requires a Node/serverless host (e.g. Vercel)."
        );
      });

    return () => {
      cancelled = true;
      stopTimer();
    };
  }, [stopTimer]);

  useEffect(() => {
    if (phase !== "playing") return;
    timerRef.current = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => stopTimer();
  }, [phase, stopTimer]);

  const verifySolvedPuzzle = useCallback(
    async (finalMoves: number[]) => {
      stopTimer();
      setPhase("verifying");
      setErrorMessage("");

      if (IS_STATIC_EXPORT) {
        setPhase("unlocked");
        fireCelebration();
        return;
      }

      try {
        const response = await fetch(withBasePath("/api/puzzle/verify"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
          body: JSON.stringify({
            challengeToken,
            moves: finalMoves,
          }),
        });

        const data = (await response.json()) as {
          downloadUrl?: string;
          error?: string;
        };

        if (!response.ok || !data.downloadUrl) {
          throw new Error(
            data.error ?? "Could not verify puzzle completion. Please retry."
          );
        }

        const resolvedUrl = withBasePath(data.downloadUrl);
        setDownloadUrl(resolvedUrl);
        setPhase("unlocked");
        fireCelebration();

        if (!hasTriggeredAutoDownload) {
          setHasTriggeredAutoDownload(true);
          window.setTimeout(() => {
            triggerDownload(resolvedUrl);
          }, 550);
        }
      } catch (err) {
        setPhase("error");
        setErrorMessage(
          err instanceof Error ? err.message : "Verification failed."
        );
      }
    },
    [challengeToken, fireCelebration, hasTriggeredAutoDownload, stopTimer, triggerDownload]
  );

  const handleTileClick = (tileIndex: number) => {
    if (phase !== "playing") return;
    const nextBoard = applyMove(board, tileIndex);
    if (!nextBoard) return;

    const nextMoves = [...moves, tileIndex];
    setBoard(nextBoard);
    setMoves(nextMoves);

    if (isSolved(nextBoard)) {
      void verifySolvedPuzzle(nextMoves);
    }
  };

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    seconds % 60
  ).padStart(2, "0")}`;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Server-Verified Gate</span>
        </div>
      </div>

      <SpatialCard className="p-6 sm:p-10" enableTilt={false}>
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300 shadow-[0_0_28px_rgba(34,211,238,0.25)]">
            {phase === "unlocked" ? (
              <Unlock className="h-7 w-7 text-emerald-300" aria-hidden="true" />
            ) : (
              <Lock className="h-7 w-7" aria-hidden="true" />
            )}
          </div>

          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            {phase === "unlocked" ? "CV Unlocked!" : "Unlock My CV"}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
            {phase === "unlocked"
              ? "Verified! Your download should start automatically. Use the button below if your browser paused it."
              : "Slide the tiles into ascending order (1 → 8) to earn a short-lived, server-verified download link."}
          </p>
        </div>

        {/* Telemetry bar */}
        <div className="mt-7 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#060a14]/70 px-3 py-2.5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Moves
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-white">
              {moves.length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#060a14]/70 px-3 py-2.5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Time
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-cyan-300">
              {formattedTime}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#060a14]/70 px-3 py-2.5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Status
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold uppercase text-emerald-300">
              {phase === "playing"
                ? "Active"
                : phase === "unlocked"
                  ? "Unlocked"
                  : phase === "verifying"
                    ? "Checking"
                    : phase === "error"
                      ? "Error"
                      : "Loading"}
            </p>
          </div>
        </div>

        {/* Puzzle Grid / States */}
        <div className="mt-8 flex flex-col items-center">
          {phase === "loading" && (
            <div className="flex h-[280px] w-[280px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#060a14]/80 sm:h-[312px] sm:w-[312px]">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
              <p className="mt-4 font-mono text-xs text-slate-400">
                Generating signed challenge...
              </p>
            </div>
          )}

          {(phase === "playing" || phase === "verifying") && (
            <>
              <div
                role="grid"
                aria-label="3 by 3 sliding tile puzzle"
                className="grid h-[280px] w-[280px] grid-cols-3 gap-2.5 rounded-2xl border border-white/15 bg-[#060a14]/85 p-3 shadow-inner sm:h-[312px] sm:w-[312px]"
              >
                {board.map((value, index) => {
                  if (value === 0) {
                    return (
                      <div
                        key={`empty-${index}`}
                        aria-label="Empty slot"
                        className="rounded-xl border border-dashed border-white/10 bg-white/[0.02]"
                      />
                    );
                  }

                  const isInCorrectSpot = value === index + 1;

                  return (
                    <motion.button
                      key={`tile-${value}`}
                      layout
                      type="button"
                      disabled={phase === "verifying"}
                      onClick={() => handleTileClick(index)}
                      whileTap={{ scale: 0.94 }}
                      aria-label={`Tile ${value}${isInCorrectSpot ? ", in correct position" : ""}`}
                      className={`flex items-center justify-center rounded-xl border text-2xl font-black transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-3xl ${
                        isInCorrectSpot
                          ? "border-emerald-400/50 bg-gradient-to-br from-emerald-500/25 to-cyan-500/20 text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.2)]"
                          : "border-cyan-400/30 bg-gradient-to-br from-[#101c34] to-[#0b1326] text-white hover:border-cyan-300/70 hover:text-cyan-200"
                      }`}
                    >
                      {value}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => void startNewChallenge()}
                  disabled={phase === "verifying"}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New Board</span>
                </button>
                <span className="font-mono text-[11px] text-slate-500">
                  Target: 1–2–3 / 4–5–6 / 7–8–_
                </span>
              </div>
            </>
          )}

          {phase === "unlocked" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-7 text-center"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Access Granted</span>
              </div>
              <CheckCircle2
                className="mt-4 h-12 w-12 text-emerald-300"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-slate-200">
                Completed in{" "}
                <strong className="text-white">{moves.length} moves</strong> (
                {formattedTime}).
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                {downloadUrl
                  ? "Token expires in 2 minutes for security."
                  : "Static GitHub Pages build keeps the CV PDF private."}
              </p>

              {downloadUrl ? (
                <button
                  type="button"
                  onClick={() => triggerDownload(downloadUrl)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(52,211,153,0.4)] transition-all hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Again</span>
                </button>
              ) : (
                <a
                  href={withBasePath("/#contact")}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(52,211,153,0.4)] transition-all hover:scale-[1.02]"
                >
                  <span>Request CV via Contact</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => void startNewChallenge()}
                className="mt-3 text-xs text-slate-400 underline underline-offset-4 transition-colors hover:text-cyan-300"
              >
                Play again for a fresh link
              </button>
            </motion.div>
          )}

          {phase === "error" && (
            <div className="w-full max-w-sm rounded-2xl border border-rose-400/30 bg-rose-500/10 p-6 text-center">
              <p className="text-sm font-medium text-rose-200">{errorMessage}</p>
              <button
                type="button"
                onClick={() => void startNewChallenge()}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try Again</span>
              </button>
            </div>
          )}
        </div>
      </SpatialCard>
    </div>
  );
}
