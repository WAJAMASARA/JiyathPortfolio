# Jiyath Amasara — Interactive 3D Spatial Portfolio

Modern, high-contrast dark-themed developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, featuring a waving 2D cartoon corner avatar and a gamified, server-verified CV unlock flow.

## Key Features

- **3D Spatial UI & Glassmorphism:** Obsidian dark theme (`#05070d`), cursor-reactive glass tilt cards, smooth scroll-triggered animations, and a minimal floating navigation bar.
- **Waving 2D Cartoon Corner Avatar:**
  - Custom flat-shaded vector cartoon illustration resembling Jiyath waving (`public/images/cartoon-wave.webp`), anchored strictly in the top-right corner of the hero section (`absolute`) so it gently waves at visitors and **scrolls away naturally** with the page.
  - Pure obsidian dark atmospheric backdrop with glowing cyan/indigo gradients and subtle dot grid (fast load, zero WebGL overhead).
- **Gamified `/unlock-cv` Flow:**
  - Dedicated `/unlock-cv` route with a fast, fun 3×3 sliding tile puzzle (~15–30 seconds).
  - Server signs the initial board (`/api/puzzle/challenge`), replays and verifies every move (`/api/puzzle/verify`), fires confetti on unlock, and issues a short-lived (2 min) HMAC-signed token.
  - `/api/download-cv` validates the token, enforces rate limiting, and streams `private/Jiyath_Amasara_CV.pdf` with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.
- **Security Hardening:**
  - HTTP security headers in `next.config.ts` (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, `COOP`).
  - Input validation, sanitization, honeypot field, and submit cooldown on the EmailJS contact form.
  - Zero hardcoded secrets, zero private phone/reference leaks, zero `dangerouslySetInnerHTML`, and `/private/` is gitignored.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your values:
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   CV_TOKEN_SECRET=<strong-32-byte-hex-secret>
   ```
3. Place your CV PDF at:
   ```
   private/Jiyath_Amasara_CV.pdf
   ```
   *(Never place it inside `public/`.)*
4. Run locally:
   ```bash
   npm run dev
   ```
   Production build & test:
   ```bash
   npm run build && npm run start
   ```

## Deployment Note (Vercel / Node vs. GitHub Pages)

The existing `.github/workflows/nextjs.yml` deploys a **static export** (`output: "export"`) to GitHub Pages. Static hosting **cannot** run server-side Next.js API routes (`/api/puzzle/*`, `/api/download-cv`) or dynamic HTTP security headers (`headers()` in `next.config.ts`).

- **Recommended (Full Features + Security):** Deploy to **Vercel** (or any Node.js/serverless host). Add `CV_TOKEN_SECRET`, your EmailJS env vars, and either upload `private/Jiyath_Amasara_CV.pdf` securely (private repo) or set `CV_BASE64` (public repo).
- **GitHub Pages (Static Only):** Requires static export (`STATIC_EXPORT=true`), which disables server-side CV verification and dynamic HTTP headers.
