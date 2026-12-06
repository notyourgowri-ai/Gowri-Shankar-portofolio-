"use client";

import React, { useState } from "react";
import { Cpu, FolderKanban, Code2, Wrench, Compass } from "lucide-react";
import { commandCentreDimensions } from "@/data/journey";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

const DIMENSION_ICONS: Record<string, React.ReactNode> = {
  interests: <Compass className="h-4 w-4 text-[#8055D9]" />,
  categories: <FolderKanban className="h-4 w-4 text-[#8055D9]" />,
  languages: <Code2 className="h-4 w-4 text-[#8055D9]" />,
  tools: <Wrench className="h-4 w-4 text-[#8055D9]" />,
  learning: <Cpu className="h-4 w-4 text-[#8055D9]" />,
};

export function DigitalCommandCentre() {
  const [selectedId, setSelectedId] = useState(commandCentreDimensions[0].id);

  const activeDim =
    commandCentreDimensions.find((d) => d.id === selectedId) ??
    commandCentreDimensions[0];

  const maxCount = Math.max(...commandCentreDimensions.map((d) => d.items.length));

  return (
    <section
      id="command-centre"
      className="relative scroll-mt-24 py-24 sm:py-32 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Interactive System Overview"
          title="DIGITAL COMMAND CENTRE"
          subtitle="A concise interactive matrix organizing confirmed technical interests, project tracks, languages, tools, and active learning domains — built on factual portfolio items only."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Dimension Selector + Clean Proportional Visualization */}
          <div className="lg:col-span-5 space-y-3">
            {commandCentreDimensions.map((dim) => {
              const active = dim.id === activeDim.id;
              const widthPct = Math.round((dim.items.length / maxCount) * 100);
              return (
                <Reveal key={dim.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(dim.id)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                      active
                        ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] shadow-[0_18px_45px_rgba(50,20,95,0.2)]"
                        : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/20 hover:border-[#8055D9]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFFFFF]">
                          {DIMENSION_ICONS[dim.id]}
                        </span>
                        <div>
                          <span
                            className={`type-micro block ${
                              active ? "text-[#D7C3FF]" : "text-[#8055D9]"
                            }`}
                          >
                            {dim.category}
                          </span>
                          <span className="font-serif text-xl font-medium">
                            {dim.title}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs px-2.5 py-1 rounded-full ${
                          active
                            ? "bg-[#8055D9] text-[#FFFFFF]"
                            : "bg-[#FFFFFF] text-[#32145F]"
                        }`}
                      >
                        {dim.items.length} entries
                      </span>
                    </div>

                    {/* Factual entry count bar (no fake percentages) */}
                    <div
                      aria-hidden="true"
                      className={`mt-3.5 h-1.5 w-full rounded-full overflow-hidden ${
                        active ? "bg-[#FFFFFF]/15" : "bg-[#8055D9]/15"
                      }`}
                    >
                      <div
                        style={{ width: `${widthPct}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          active ? "bg-[#FFFFFF]" : "bg-[#8055D9]"
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right Active Dimension Inspector */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <Tilt3DCard
                maxTilt={4}
                glowColor="rgba(128, 85, 217, 0.16)"
                className="rounded-3xl"
              >
                <div className="lavender-card rounded-3xl p-7 sm:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8055D9]/20 pb-5">
                    <div>
                      <span className="type-micro text-[#8055D9]">
                        {activeDim.category}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#32145F] mt-1">
                        {activeDim.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#32145F] text-[#FFFFFF] px-4 py-1.5 type-micro">
                      Verified Portfolio Scope
                    </span>
                  </div>

                  <p className="mt-5 text-sm text-[#32145F]/80">{activeDim.note}</p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeDim.items.map((item, idx) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-[#FFFFFF] border border-[#8055D9]/20 p-4 flex items-center gap-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3EDFF] font-mono text-xs font-semibold text-[#8055D9]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-medium text-[#32145F]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
