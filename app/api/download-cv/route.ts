import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIdentifier,
  verifySignedToken,
} from "@/lib/security";
import type { DownloadGrantPayload } from "../puzzle/verify/route";

export const dynamic = "force-dynamic";

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB safety ceiling
const PDF_MAGIC = Buffer.from("%PDF-", "ascii");
const SAFE_FILENAME = "Jiyath_Amasara_CV.pdf";

async function loadPrivateCvPdf(): Promise<Buffer | null> {
  // Option 1: Base64-encoded PDF in server environment (ideal for public-repo Vercel deploys)
  const base64Env = process.env.CV_BASE64?.trim();
  if (base64Env) {
    const buffer = Buffer.from(base64Env, "base64");
    if (buffer.length > 0 && buffer.length <= MAX_PDF_BYTES && buffer.subarray(0, 5).equals(PDF_MAGIC)) {
      return buffer;
    }
  }

  // Option 2: File path outside /public (default: ./private/Jiyath_Amasara_CV.pdf)
  const defaultPath = path.join(process.cwd(), "private", SAFE_FILENAME);
  const resolvedPath = process.env.CV_FILE_PATH
    ? path.resolve(process.env.CV_FILE_PATH)
    : defaultPath;

  try {
    const stats = await fs.stat(resolvedPath);
    if (!stats.isFile() || stats.size === 0 || stats.size > MAX_PDF_BYTES) {
      return null;
    }
    const buffer = await fs.readFile(resolvedPath);
    if (!buffer.subarray(0, 5).equals(PDF_MAGIC)) {
      return null;
    }
    return buffer;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const clientId = `download:${getClientIdentifier(request.headers)}`;
  const rate = checkRateLimit(clientId, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Download rate limit exceeded. Please wait before retrying." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  const token = request.nextUrl.searchParams.get("token") ?? "";
  const verified = verifySignedToken<DownloadGrantPayload>(token);
  if (!verified || verified.data.scope !== "cv-download") {
    return NextResponse.json(
      {
        error:
          "Invalid or expired download token. Please complete the unlock puzzle at /unlock-cv.",
      },
      {
        status: 403,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  const pdfBuffer = await loadPrivateCvPdf();
  if (!pdfBuffer) {
    return NextResponse.json(
      {
        error:
          "CV file is not yet configured on this server. Place it at private/Jiyath_Amasara_CV.pdf or set CV_BASE64.",
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${SAFE_FILENAME}"`,
      "Content-Length": String(pdfBuffer.length),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store, no-cache, must-revalidate, private",
      "Pragma": "no-cache",
      "X-Frame-Options": "DENY",
    },
  });
}
