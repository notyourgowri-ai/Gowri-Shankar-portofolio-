"use client";

import React from "react";
import { Compass } from "lucide-react";
import { futureRoadmapPhases } from "@/data/upgradeJourney";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function FutureRoadmap() {
  return (
    <section
      id="roadmap"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#F3EDFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Structured Engineering Horizon"
          title="FUTURE ROADMAP"
          subtitle="An editable directional roadmap organizing ongoing studies, practical experiments, and planned builds — without invented completion dates."
        />

        <div className="mt-12 relative border-l-2 border-[#8055D9]/30 pl-6 sm:pl-8 space-y-6">
          {futureRoadmapPhases.map((horizon, idx) => (
            <Reveal key={horizon.id} delay={0.05 * idx}>
              <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#8055D9]/20 p-6 sm:p-8 shadow-[0_18px_50px_rgba(50,20,95,0.06)]">
                <span className="absolute -left-[35px] sm:-left-[43px] top-7 h-4 w-4 rounded-full border-2 border-[#FFFFFF] bg-[#32145F]" />

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8055D9]/15 pb-4">
                  <div>
                    <span className="type-micro text-[#8055D9]">
                      Phase 0{idx + 1} · {horizon.focus}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#32145F] mt-1">
                      {horizon.phase}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDFF] border border-[#8055D9]/25 px-3.5 py-1.5 type-micro text-[#32145F]">
                    <Compass className="h-3.5 w-3.5 text-[#8055D9]" />
                    Open Track
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-[#32145F]/85">
                  {horizon.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-[#F3EDFF]/70 border border-[#8055D9]/15 p-3.5 leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-[11px] font-mono text-[#8055D9]">
                  {horizon.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
