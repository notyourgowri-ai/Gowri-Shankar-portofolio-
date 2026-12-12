"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { problemSolvingCases } from "@/data/upgradeJourney";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ProblemSolvingShowcase() {
  const [selectedId, setSelectedId] = useState(problemSolvingCases[0].id);
  const active =
    problemSolvingCases.find((c) => c.id === selectedId) ?? problemSolvingCases[0];

  return (
    <section
      id="problem-solving"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="light"
            kicker="Systems Engineering Approach"
            title="PROBLEM-SOLVING SHOWCASE"
            subtitle="Structured 9-step engineering breakdowns showing problem framing, trade-off analysis, testing boundaries, and limitations."
          />

          <div className="flex flex-wrap gap-2">
            {problemSolvingCases.map((c) => {
              const isSelected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                      : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                  }`}
                >
                  {c.projectTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Data Flow Diagram */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-3xl bg-[#32145F] text-[#FFFFFF] p-6 sm:p-8 shadow-[0_24px_65px_rgba(50,20,95,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#D7C3FF]" />
                <span className="type-micro text-[#D7C3FF]">
                  System Flow Architecture · {active.status} Stage
                </span>
              </div>
              <Link
                href={`/projects/${active.projectSlug}`}
                className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#FFFFFF] hover:text-[#D7C3FF]"
              >
                Project Overview <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {active.diagramTiers.map((tier, idx) => (
                <div
                  key={tier.stage}
                  className="relative rounded-2xl border border-[#D7C3FF]/30 bg-[#FFFFFF]/8 p-4"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs text-[#D7C3FF]">0{idx + 1}</span>
                    {idx < active.diagramTiers.length - 1 && (
                      <ArrowRight className="hidden md:block h-4 w-4 text-[#D7C3FF]/70" />
                    )}
                  </div>
                  <h3 className="font-serif text-xl text-[#FFFFFF]">{tier.stage}</h3>
                  <p className="mt-1 text-xs text-[#F3EDFF]/80 leading-relaxed">
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 9-Part Engineering Breakdown Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { num: "01", title: "Problem", body: active.problem },
            { num: "02", title: "Why the Problem Matters", body: active.whyItMatters },
            { num: "03", title: "Analysis", body: active.analysis },
            { num: "05", title: "Selected Approach", body: active.selectedApproach },
            { num: "06", title: "Implementation", body: active.implementation },
            { num: "07", title: "Testing", body: active.testing },
            { num: "08", title: "Limitations", body: active.limitations },
            { num: "09", title: "Future Improvements", body: active.futureImprovements },
          ].map((block) => (
            <div
              key={block.num}
              className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-5 space-y-2"
            >
              <span className="font-mono text-xs font-semibold text-[#8055D9]">
                STEP {block.num}
              </span>
              <h4 className="font-serif text-2xl text-[#32145F]">{block.title}</h4>
              <p className="text-xs sm:text-sm text-[#32145F]/82 leading-relaxed">
                {block.body}
              </p>
            </div>
          ))}

          <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-5 space-y-2">
            <span className="font-mono text-xs font-semibold text-[#8055D9]">
              STEP 04
            </span>
            <h4 className="font-serif text-2xl text-[#32145F]">Possible Solutions</h4>
            <ul className="space-y-2 pt-1">
              {active.possibleSolutions.map((sol) => (
                <li
                  key={sol}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#32145F]/82"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8055D9] shrink-0 mt-0.5" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
