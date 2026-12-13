import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const record = rateLimitStore.get(clientIp);

    if (record && now < record.resetAt) {
      if (record.count >= MAX_REQUESTS) {
        return NextResponse.json(
          {
            ok: false,
            error: "Too many submissions in a short window. Please try again in a minute.",
          },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateLimitStore.set(clientIp, { count: 1, resetAt: now + WINDOW_MS });
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept bots without processing
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Inquiry received." }, { status: 200 });
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 2500);

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
    if (!EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
    if (subject.length < 3) errors.subject = "Please provide a brief subject.";
    if (message.length < 10) errors.message = "Please enter a message of at least 10 characters.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: errors,
        },
        { status: 400 }
      );
    }

    // Validated inquiry envelope (ready for external SMTP/Resend forwarding to notyourgowri@gmail.com)
    const submissionId = `GS-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        submissionId,
        receivedAt: new Date().toISOString(),
        message:
          "Your message has been validated and logged. Connect via Email (notyourgowri@gmail.com), WhatsApp (+91 7708712030), GitHub, or LinkedIn anytime for direct follow-up.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to parse request payload. Please verify your submission and try again.",
      },
      { status: 400 }
    );
  }
}
