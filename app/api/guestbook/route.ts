import { NextRequest, NextResponse } from "next/server";
import { guestbookConfig } from "@/data/upgradeCommunity";
import {
  checkRateLimit,
  getClientIdentifier,
  hasExcessiveRepetition,
  sanitizePlainText,
  validateSafeHttpUrl,
} from "@/lib/serverSecurity";

interface GuestbookPayload {
  displayName?: unknown;
  message?: unknown;
  link?: unknown;
  website?: unknown; // honeypot
}

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      mode: "moderated-preview",
      approvedEntries: [], // Unmoderated entries are never auto-published
      notice: guestbookConfig.modeNotice,
      backendSetupSteps: guestbookConfig.backendSetupSteps,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIdentifier(request);
    if (!checkRateLimit("guestbook", clientIp, 60_000, 3)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Rate limit reached. Please wait a minute before submitting another note.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as GuestbookPayload;

    // Honeypot check: silently acknowledge suspected spam without storing
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          status: "pending_moderation",
          message: "Submission received for moderation review.",
        },
        { status: 200 }
      );
    }

    const displayName = sanitizePlainText(
      body.displayName,
      guestbookConfig.maxNameLength
    );
    const message = sanitizePlainText(body.message, guestbookConfig.maxMessageLength);
    const linkResult = validateSafeHttpUrl(body.link, guestbookConfig.maxUrlLength);

    const fieldErrors: Record<string, string> = {};
    if (displayName.length < 2) {
      fieldErrors.displayName = "Display name must be at least 2 characters.";
    }
    if (message.length < 10 || hasExcessiveRepetition(message)) {
      fieldErrors.message =
        "Please enter a genuine message between 10 and 400 characters.";
    }
    if (!linkResult.valid) {
      fieldErrors.link = "Optional URL must begin with https:// or http://.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please resolve the highlighted guestbook fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const entryId = `GB-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        status: "pending_moderation",
        entryId,
        message:
          "Your note passed validation and is queued for owner moderation. Unmoderated posts are never displayed publicly automatically.",
        sanitizedPreview: {
          entryId,
          displayName,
          message,
          link: linkResult.value || null,
          submittedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed guestbook payload." },
      { status: 400 }
    );
  }
}
