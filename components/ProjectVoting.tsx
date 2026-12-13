"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Info, ThumbsUp } from "lucide-react";
import { votingCandidates } from "@/data/upgradeCommunity";
import { IS_STATIC_EXPORT } from "@/lib/basePath";
import { SectionHeader } from "./MotionPrimitives";

const LOCAL_VOTE_KEY = "gs_project_vote_preview_v1";

export function ProjectVoting() {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(votingCandidates.map((c) => [c.id, c.initialCount]))
  );
  const [votedId, setVotedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (IS_STATIC_EXPORT) {
      try {
        const localSaved = window.localStorage.getItem(LOCAL_VOTE_KEY);
        if (localSaved && votingCandidates.some((c) => c.id === localSaved)) {
          setVotedId(localSaved);
          setCounts((prev) => ({
            ...prev,
            [localSaved]: Math.max(prev[localSaved] ?? 0, 1),
          }));
        }
      } catch {
        // Ignore storage errors
      }
      return;
    }

    let active = true;
    fetch("/api/votes")
      .then((res) => res.json())
      .then((data) => {
        if (!active || !data?.ok) return;
        if (data.counts) setCounts(data.counts);
        if (data.votedCandidateId) {
          setVotedId(data.votedCandidateId);
        } else {
          try {
            const localSaved = window.localStorage.getItem(LOCAL_VOTE_KEY);
            if (localSaved && votingCandidates.some((c) => c.id === localSaved)) {
              const serverCount = data.counts?.[localSaved] ?? 0;
              if (serverCount > 0) {
                setVotedId(localSaved);
              } else {
                window.localStorage.removeItem(LOCAL_VOTE_KEY);
              }
            }
          } catch {
            // Ignore local storage errors
          }
        }
      })
      .catch(() => {
        // Silently keep initial zero baseline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleVote = async (candidateId: string) => {
    if (votedId || submittingId) return;
    setSubmittingId(candidateId);
    setErrorMessage(null);
    setStatusMessage(null);

    if (IS_STATIC_EXPORT) {
      const target = votingCandidates.find((c) => c.id === candidateId);
      if (target) {
        setCounts((prev) => ({
          ...prev,
          [candidateId]: (prev[candidateId] ?? 0) + 1,
        }));
        setVotedId(candidateId);
        setStatusMessage(
          `Preview vote recorded locally for "${target.title}" (static GitHub Pages preview mode).`
        );
        try {
          window.localStorage.setItem(LOCAL_VOTE_KEY, candidateId);
        } catch {
          // Ignore storage limitations
        }
      }
      setSubmittingId(null);
      return;
    }

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId, website: honeypot }),
      });
      const data = await res.json();
      if (data.counts) setCounts(data.counts);

      if (!res.ok) {
        if (data.votedCandidateId) setVotedId(data.votedCandidateId);
        setErrorMessage(data.error || "Unable to record vote right now.");
      } else {
        setVotedId(candidateId);
        setStatusMessage(data.message || "Preview vote recorded.");
        try {
          window.localStorage.setItem(LOCAL_VOTE_KEY, candidateId);
        } catch {
          // Ignore storage limitations
        }
      }
    } catch {
      setErrorMessage("Network issue submitting vote preview.");
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <section
      id="voting"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="light"
            kicker="Community Priority Poll"
            title="PROJECT VOTING"
            subtitle="Vote for the upcoming project concept you would find most useful to see built next."
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] px-4 py-2 type-micro text-[#32145F]">
            <Info className="h-3.5 w-3.5 text-[#8055D9]" />
            Demonstration Preview · Zero Fake Votes
          </span>
        </div>

        {/* Transparent Preview Storage Disclosure */}
        <div className="mt-8 rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF] p-5 text-xs sm:text-sm text-[#32145F]/85 leading-relaxed">
          <strong className="text-[#32145F]">Backend Transparency Note:</strong> Votes start at{" "}
          <span className="font-mono font-semibold">0</span> (no fabricated counts) and validate on{" "}
          <span className="font-mono">POST /api/votes</span> with rate limiting and duplicate-vote
          cookie protection in this preview server runtime. To share counts globally across
          deployments, connect PostgreSQL, Supabase, or Redis via environment configuration.
        </div>

        {/* Hidden Honeypot Input */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="vote-honeypot">Website</label>
          <input
            id="vote-honeypot"
            type="text"
            tabIndex={-1}
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {statusMessage && (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-[#8055D9] bg-[#32145F] text-[#FFFFFF] px-5 py-3.5 text-sm flex items-center gap-2.5"
          >
            <CheckCircle2 className="h-4 w-4 text-[#D7C3FF] shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-[#8055D9] bg-[#F3EDFF] text-[#32145F] px-5 py-3.5 text-sm"
          >
            {errorMessage}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {votingCandidates.map((candidate) => {
            const count = counts[candidate.id] ?? 0;
            const isSelected = votedId === candidate.id;
            const isBusy = submittingId === candidate.id;

            return (
              <article
                key={candidate.id}
                className={`rounded-3xl border p-6 sm:p-8 transition-all flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] shadow-[0_24px_65px_rgba(50,20,95,0.22)]"
                    : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/25"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`type-micro ${
                        isSelected ? "text-[#D7C3FF]" : "text-[#8055D9]"
                      }`}
                    >
                      {candidate.category} · {candidate.statusTag}
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1 font-mono text-xs font-semibold ${
                        isSelected
                          ? "bg-[#FFFFFF] text-[#32145F]"
                          : "bg-[#FFFFFF] text-[#32145F] border border-[#8055D9]/25"
                      }`}
                    >
                      {count} {count === 1 ? "vote" : "votes"}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl">{candidate.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isSelected ? "text-[#F3EDFF]/90" : "text-[#32145F]/82"
                    }`}
                  >
                    {candidate.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.proposedStack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full px-3 py-1 text-[11px] border ${
                          isSelected
                            ? "border-[#D7C3FF]/30 bg-[#FFFFFF]/10 text-[#F3EDFF]"
                            : "border-[#8055D9]/20 bg-[#FFFFFF] text-[#32145F]"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={Boolean(votedId) || Boolean(submittingId)}
                    onClick={() => handleVote(candidate.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors min-h-[46px] ${
                      isSelected
                        ? "bg-[#FFFFFF] text-[#32145F] cursor-default"
                        : votedId
                          ? "bg-[#FFFFFF]/60 text-[#32145F]/50 border border-[#8055D9]/15 cursor-not-allowed"
                          : "bg-[#32145F] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>
                      {isSelected
                        ? "Selected Priority"
                        : isBusy
                          ? "Recording Vote..."
                          : votedId
                            ? "Vote Locked (1 per Browser Session)"
                            : "Vote for This Concept"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
