import { NextRequest, NextResponse } from "next/server";
import { votingCandidates } from "@/data/upgradeCommunity";
import {
  checkRateLimit,
  getClientIdentifier,
  sanitizePlainText,
} from "@/lib/serverSecurity";

const runtimeVotes = new Map<string, number>(
  votingCandidates.map((c) => [c.id, c.initialCount])
);
const voterCookieName = "gs_vote_preview_v1";

function serializeCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  votingCandidates.forEach((candidate) => {
    counts[candidate.id] = runtimeVotes.get(candidate.id) ?? 0;
  });
  return counts;
}

export async function GET(request: NextRequest) {
  const existingVote = request.cookies.get(voterCookieName)?.value || null;
  const validVotedId = votingCandidates.some((c) => c.id === existingVote)
    ? existingVote
    : null;

  return NextResponse.json(
    {
      ok: true,
      mode: "demonstration-runtime",
      counts: serializeCounts(),
      votedCandidateId: validVotedId,
      notice:
        "Preview demonstration mode: votes start at 0 with zero fabricated numbers and persist in this server runtime & browser session. Connect PostgreSQL, Supabase, or Redis via environment variables for shared multi-instance persistence.",
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIdentifier(request);
    if (!checkRateLimit("votes", clientIp, 60_000, 6)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many voting requests in a short window. Please wait a minute.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as {
      candidateId?: unknown;
      website?: unknown;
    };

    // Hidden honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, counts: serializeCounts(), votedCandidateId: null },
        { status: 200 }
      );
    }

    const existingVote = request.cookies.get(voterCookieName)?.value;
    if (existingVote && votingCandidates.some((c) => c.id === existingVote)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "A vote from this browser session has already been recorded in preview mode.",
          counts: serializeCounts(),
          votedCandidateId: existingVote,
        },
        { status: 409 }
      );
    }

    const candidateId = sanitizePlainText(body.candidateId, 64);
    const target = votingCandidates.find((c) => c.id === candidateId);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Invalid project selection." },
        { status: 400 }
      );
    }

    runtimeVotes.set(target.id, (runtimeVotes.get(target.id) ?? 0) + 1);

    const response = NextResponse.json(
      {
        ok: true,
        mode: "demonstration-runtime",
        votedCandidateId: target.id,
        counts: serializeCounts(),
        message: `Vote recorded for "${target.title}" in local demonstration runtime.`,
      },
      { status: 200 }
    );

    response.cookies.set(voterCookieName, target.id, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
