"use client";

import React, { useState } from "react";
import { GitCommitHorizontal } from "lucide-react";
import {
  portfolioChangelog,
  type ChangelogCategory,
} from "@/data/upgradeJourney";
import { SectionHeader } from "./MotionPrimitives";

const CATEGORIES: Array<"All" | ChangelogCategory> = [
  "All",
  "New Features",
  "Design Improvements",
  "Project Additions",
  "Technical Improvements",
  "Bug Fixes",
];

export function PortfolioChangelog() {
  const [catFilter, setCatFilter] = useState<"All" | ChangelogCategory>("All");

  const entries =
    catFilter === "All"
      ? portfolioChangelog
      : portfolioChangelog.filter((e) => e.category === catFilter);

  return (
    <section
      id="changelog"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#32145F] text-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="dark"
            kicker="Versioned Release Notes"
            title="PORTFOLIO CHANGELOG"
            subtitle="Genuine portfolio milestones recorded transparently through centralized release entries."
          />

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  catFilter === cat
                    ? "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                    : "bg-[#FFFFFF]/10 text-[#D7C3FF] border-[#D7C3FF]/30 hover:border-[#FFFFFF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="mt-10 glass-dark-card rounded-3xl p-8 text-center text-sm text-[#D7C3FF]">
            No standalone entries logged under &ldquo;{catFilter}&rdquo; yet — all release items are
            maintained cleanly in data/upgradeJourney.ts.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {entries.map((entry) => (
              <article
                key={entry.version}
                className="rounded-3xl bg-[#FFFFFF] text-[#32145F] p-6 sm:p-8 shadow-[0_22px_60px_rgba(18,5,45,0.38)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8055D9]/20 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-3 py-1 font-mono text-xs">
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-[#D7C3FF]" />
                      {entry.version}
                    </span>
                    <span className="font-mono text-xs text-[#8055D9]">
                      {entry.dateLabel}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/25 px-3 py-1 type-micro text-[#32145F]">
                    {entry.category}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#32145F]">
                  {entry.title}
                </h3>
                <p className="text-sm text-[#32145F]/82 leading-relaxed">
                  {entry.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#32145F]/80 pt-1">
                  {entry.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
