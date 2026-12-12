"use client";

import React, { useState } from "react";
import { Bug, Code2 } from "lucide-react";
import { debuggingStories } from "@/data/upgradeJourney";
import { SectionHeader } from "./MotionPrimitives";

export function DebuggingStories() {
  const [selectedId, setSelectedId] = useState(debuggingStories[0].id);
  const story =
    debuggingStories.find((s) => s.id === selectedId) ?? debuggingStories[0];

  return (
    <section
      id="debugging"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#32145F] text-[#FFFFFF] border-b border-[#D7C3FF]/20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="dark"
            kicker="Technical Troubleshooting Notes"
            title="DEBUGGING STORIES"
            subtitle="Structured root-cause investigations and before/after code guardrails — editable templates ready for new bench logs."
          />

          <div className="flex flex-wrap gap-2">
            {debuggingStories.map((item, idx) => {
              const active = item.id === story.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                      : "bg-[#FFFFFF]/10 text-[#D7C3FF] border-[#D7C3FF]/30 hover:border-[#FFFFFF]"
                  }`}
                >
                  Case 0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-[#FFFFFF] text-[#32145F] p-6 sm:p-10 shadow-[0_28px_80px_rgba(18,5,45,0.45)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8055D9]/20 pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 type-micro text-[#8055D9]">
                <Bug className="h-3.5 w-3.5" />
                {story.context}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#32145F] mt-1">
                {story.title}
              </h3>
            </div>
            <span className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/30 px-3.5 py-1.5 type-micro text-[#32145F]">
              {story.tag}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            {[
              { label: "Problem Encountered", text: story.problemEncountered },
              { label: "Error / Symptom", text: story.errorOrIssue },
              { label: "Root Cause", text: story.rootCause },
              { label: "Investigation", text: story.investigation },
              { label: "Solution", text: story.solution },
              { label: "Result & Takeaway", text: `${story.finalResult} ${story.whatILearned}` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/15 p-4 space-y-1.5"
              >
                <span className="type-micro text-[#8055D9] block">{item.label}</span>
                <p className="text-[#32145F]/85 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Before / After Code Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#210A42] border border-[#D7C3FF]/25 p-4 text-[#F3EDFF] overflow-x-auto">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#D7C3FF] mb-2">
                <Code2 className="h-3.5 w-3.5" />
                BEFORE (Conflict / Risk Pattern)
              </div>
              <pre className="font-mono text-xs leading-relaxed">
                <code>{story.beforeSnippet}</code>
              </pre>
            </div>
            <div className="rounded-2xl bg-[#170630] border border-[#FFFFFF]/30 p-4 text-[#FFFFFF] overflow-x-auto">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#FFFFFF] mb-2">
                <Code2 className="h-3.5 w-3.5" />
                AFTER (Verified Safeguard)
              </div>
              <pre className="font-mono text-xs leading-relaxed">
                <code>{story.afterSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
