/**
 * Input validation & sanitization helpers for public forms.
 * Prevents injection of control characters, HTML tags, and oversized payloads.
 */

const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export interface ContactInput {
  name: string;
  email: string;
  message: string;
  companyWebsite?: string; // Honeypot field (should stay empty)
}

export interface ValidationResult {
  ok: boolean;
  sanitized?: {
    name: string;
    email: string;
    message: string;
  };
  error?: string;
}

export function sanitizeText(value: string, maxLength: number): string {
  return value
    .replace(CONTROL_CHARS_REGEX, "")
    .replace(/[<>]/g, "") // Strip angle brackets to mitigate downstream HTML injection
    .trim()
    .slice(0, maxLength);
}

export function validateContactInput(input: ContactInput): ValidationResult {
  // Silent spam trap if honeypot is populated
  if (input.companyWebsite && input.companyWebsite.trim().length > 0) {
    return { ok: false, error: "Submission rejected." };
  }

  const name = sanitizeText(input.name, 100);
  const email = input.email.replace(CONTROL_CHARS_REGEX, "").trim().slice(0, 254);
  const message = sanitizeText(input.message, 2000);

  if (name.length < 2) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return {
      ok: false,
      error: "Please include a short message (at least 10 characters).",
    };
  }

  return {
    ok: true,
    sanitized: { name, email, message },
  };
}
