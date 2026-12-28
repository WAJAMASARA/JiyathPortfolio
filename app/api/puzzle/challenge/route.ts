import { NextRequest, NextResponse } from "next/server";
import { generateSolvableBoard } from "@/lib/puzzle";
import {
  checkRateLimit,
  createSignedToken,
  getClientIdentifier,
} from "@/lib/security";

export const dynamic = "force-dynamic";

export interface ChallengePayload {
  board: number[];
  issuedAt: number;
}

export async function GET(request: NextRequest) {
  const clientId = `challenge:${getClientIdentifier(request.headers)}`;
  const rate = checkRateLimit(clientId, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many puzzle requests. Please wait a moment." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  // 10 backward moves yields a fun, solvable ~15–30 second 3x3 challenge
  const board = generateSolvableBoard(10);
  const challengeToken = createSignedToken<ChallengePayload>(
    { board, issuedAt: Date.now() },
    15 * 60 // 15 minutes to complete the puzzle
  );

  return NextResponse.json(
    { board, challengeToken },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}
