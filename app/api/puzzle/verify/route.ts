import { NextRequest, NextResponse } from "next/server";
import { verifyMoveSequence } from "@/lib/puzzle";
import {
  checkRateLimit,
  consumeNonce,
  createSignedToken,
  getClientIdentifier,
  verifySignedToken,
} from "@/lib/security";
import type { ChallengePayload } from "../challenge/route";

export const dynamic = "force-dynamic";

export interface DownloadGrantPayload {
  scope: "cv-download";
  solvedAt: number;
}

interface VerifyRequestBody {
  challengeToken?: unknown;
  moves?: unknown;
}

export async function POST(request: NextRequest) {
  const clientId = `verify:${getClientIdentifier(request.headers)}`;
  const rate = checkRateLimit(clientId, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many verification attempts. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let body: VerifyRequestBody;
  try {
    const rawText = await request.text();
    if (rawText.length > 16_384) {
      return NextResponse.json(
        { error: "Payload too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }
    body = JSON.parse(rawText) as VerifyRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (typeof body.challengeToken !== "string") {
    return NextResponse.json(
      { error: "Missing challenge token." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const verified = verifySignedToken<ChallengePayload>(body.challengeToken);
  if (!verified) {
    return NextResponse.json(
      { error: "Challenge expired or invalid. Please start a new puzzle." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Enforce legal replay of moves from the server-signed starting board
  const solvedLegitimately = verifyMoveSequence(verified.data.board, body.moves);
  if (!solvedLegitimately) {
    return NextResponse.json(
      { error: "Puzzle solution could not be verified. Please solve the board." },
      { status: 422, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Prevent replaying the same challenge token multiple times
  if (!consumeNonce(verified.nonce, verified.exp)) {
    return NextResponse.json(
      { error: "This challenge was already redeemed. Please start a new puzzle." },
      { status: 409, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Issue a short-lived (2 minute) download grant token
  // Allows brief browser retries (manual "Download Again") via a small grace TTL,
  // while still strictly expiring quickly and rate-limited at /api/download-cv.
  const downloadToken = createSignedToken<DownloadGrantPayload>(
    { scope: "cv-download", solvedAt: Date.now() },
    120
  );

  return NextResponse.json(
    {
      downloadToken,
      expiresInSeconds: 120,
      downloadUrl: `/api/download-cv?token=${encodeURIComponent(downloadToken)}`,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}
