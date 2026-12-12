"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, HelpCircle, Lightbulb, RotateCcw } from "lucide-react";
import { mysteryChallenges } from "@/data/upgradeExplore";
import { GRAND_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

export function ProjectMystery() {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [hintsShown, setHintsShown] = useState(1);
  const [guessSlug, setGuessSlug] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);

  const challenge = mysteryChallenges[challengeIdx] ?? mysteryChallenges[0];

  const handleGuess = (slug: string) => {
    setGuessSlug(slug);
    if (slug === challenge.answerSlug) {
      setSolved(true);
    }
  };

  const resetChallenge = (nextIdx = challengeIdx) => {
    setChallengeIdx(nextIdx);
    setHintsShown(1);
    setGuessSlug(null);
    setSolved(false);
  };

  return (
    <section
      id="mystery"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-[#F3EDFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionHeader
          tone="light"
          align="center"
          kicker="Interactive Discovery Game"
          title="PROJECT MYSTERY"
          subtitle="Read a clue, inspect progressive hints, and identify which portfolio concept or hardware prototype is being described."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="rounded-3xl border border-[#8055D9]/25 bg-[#FFFFFF] p-7 sm:p-10 shadow-[0_24px_70px_rgba(50,20,95,0.08)] space-y-7">
            {/* Header & Round Indicator */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8055D9]/15 pb-4">
              <span className="inline-flex items-center gap-2 type-micro text-[#8055D9]">
                <HelpCircle className="h-4 w-4" />
                Mystery Case 0{challengeIdx + 1} / 0{mysteryChallenges.length}
              </span>
              <div className="flex items-center gap-2">
                {mysteryChallenges.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => resetChallenge(idx)}
                    className={`h-8 w-8 rounded-full text-xs font-mono transition-colors cursor-pointer border ${
                      idx === challengeIdx
                        ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                        : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/25"
                    }`}
                    aria-label={`Select mystery ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Teaser Clue */}
            <div className="rounded-2xl bg-[#32145F] text-[#FFFFFF] p-6">
              <span className="type-micro text-[#D7C3FF] block mb-2">Primary Clue</span>
              <p className="font-serif text-2xl sm:text-3xl leading-snug">
                &ldquo;{challenge.teaserClue}&rdquo;
              </p>
            </div>

            {/* Progressive Hints */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="type-micro text-[#8055D9]">
                  Revealed Hints ({hintsShown} / {challenge.hints.length})
                </span>
                {hintsShown < challenge.hints.length && !solved && (
                  <button
                    type="button"
                    onClick={() =>
                      setHintsShown((n) => Math.min(n + 1, challenge.hints.length))
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] px-3.5 py-1.5 text-xs font-medium text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    Reveal Next Hint
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {challenge.hints.slice(0, hintsShown).map((hint, idx) => (
                  <motion.div
                    key={hint}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, ease: GRAND_EASE }}
                    className="rounded-xl bg-[#F3EDFF] border border-[#8055D9]/20 px-4 py-3 text-xs sm:text-sm text-[#32145F]/90"
                  >
                    <strong className="font-mono text-[#8055D9] mr-2">
                      H0{idx + 1}:
                    </strong>
                    {hint}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Answer Selection */}
            <div className="space-y-3 pt-2">
              <span className="type-micro text-[#8055D9] block">
                Select Matching Portfolio Build
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {challenge.options.map((opt) => {
                  const chosen = guessSlug === opt.slug;
                  const isCorrectChoice = solved && opt.slug === challenge.answerSlug;
                  return (
                    <button
                      key={opt.slug}
                      type="button"
                      disabled={solved}
                      onClick={() => handleGuess(opt.slug)}
                      className={`rounded-2xl border p-4 text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${
                        isCorrectChoice
                          ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                          : chosen && !solved
                            ? "bg-[#F3EDFF] text-[#32145F] border-[#8055D9] ring-1 ring-[#8055D9]"
                            : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                      }`}
                    >
                      {opt.title}
                    </button>
                  );
                })}
              </div>

              {guessSlug && !solved && (
                <p className="text-xs text-[#8055D9] font-medium">
                  Not quite — reveal an additional hint above or inspect the clues once more.
                </p>
              )}
            </div>

            {/* Reveal Panel */}
            <AnimatePresence>
              {solved && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: GRAND_EASE }}
                  className="rounded-2xl border border-[#8055D9] bg-[#F3EDFF] p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-semibold text-sm text-[#32145F]">
                      <CheckCircle2 className="h-4 w-4 text-[#8055D9]" />
                      Mystery Solved — {challenge.answerTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        resetChallenge((challengeIdx + 1) % mysteryChallenges.length)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-4 py-1.5 text-xs uppercase tracking-[0.14em] hover:bg-[#8055D9] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Next Mystery
                    </button>
                  </div>
                  <p className="text-sm text-[#32145F]/85 leading-relaxed">
                    {challenge.revealSummary}
                  </p>
                  <Link
                    href={`/projects/${challenge.answerSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8055D9] hover:text-[#32145F] transition-colors"
                  >
                    Open Full Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
