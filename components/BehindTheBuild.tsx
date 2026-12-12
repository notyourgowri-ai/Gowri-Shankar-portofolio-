"use client";

import React, { useState } from "react";
import { Hammer } from "lucide-react";
import { behindTheBuildEntries } from "@/data/upgradeJourney";
import { SectionHeader } from "./MotionPrimitives";

export function BehindTheBuild() {
  const [selectedSlug, setSelectedSlug] = useState(behindTheBuildEntries[2].projectSlug);
  const entry =
    behindTheBuildEntries.find((b) => b.projectSlug === selectedSlug) ??
    behindTheBuildEntries[0];

  return (
    <section
      id="behind-build"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#F3EDFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="light"
            kicker="Development Chronicle"
            title="BEHIND THE BUILD"
            subtitle="Transparent timeline detailing idea origins, planning, component choices, challenges, and true current progress."
          />

          <div className="flex flex-wrap gap-2">
            {behindTheBuildEntries.map((item) => {
              const active = item.projectSlug === entry.projectSlug;
              return (
                <button
                  key={item.projectSlug}
                  type="button"
                  onClick={() => setSelectedSlug(item.projectSlug)}
                  className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                      : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                  }`}
                >
                  {item.projectTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-[#FFFFFF] border border-[#8055D9]/25 p-6 sm:p-10 shadow-[0_22px_60px_rgba(50,20,95,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8055D9]/15 pb-5 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 type-micro text-[#8055D9]">
                <Hammer className="h-3.5 w-3.5" />
                Editable Project Lifecycle
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#32145F] mt-1">
                {entry.projectTitle}
              </h3>
            </div>
            <span className="rounded-full bg-[#32145F] text-[#FFFFFF] px-4 py-1.5 type-micro">
              Status: {entry.currentStatus}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ol className="relative border-l border-[#8055D9]/30 pl-6 space-y-6">
              {[
                { label: "01 · Initial Idea", text: entry.initialIdea },
                { label: "02 · Planning", text: entry.planning },
                { label: "03 · Technology Selection", text: entry.technologySelection },
                { label: "07 · Current Status", text: entry.statusNote },
              ].map((step) => (
                <li key={step.label} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#FFFFFF] bg-[#8055D9]" />
                  <span className="type-micro text-[#8055D9] block">{step.label}</span>
                  <p className="mt-1 text-sm text-[#32145F]/85 leading-relaxed">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="space-y-4">
              <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-5">
                <span className="type-micro text-[#8055D9] block mb-2.5">
                  04 · Development Stages
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[#32145F]/85">
                  {entry.developmentStages.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-5">
                <span className="type-micro text-[#8055D9] block mb-2.5">
                  05 · Key Challenges Faced
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[#32145F]/85">
                  {entry.challenges.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#32145F] text-[#FFFFFF] p-5">
                <span className="type-micro text-[#D7C3FF] block mb-2">
                  06 · Planned Improvements
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#F3EDFF]/90">
                  {entry.improvements.map((imp) => (
                    <li key={imp}>• {imp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
