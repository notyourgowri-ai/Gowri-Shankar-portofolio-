"use client";

import React, { useMemo, useState } from "react";
import { Compass, Layers, Sparkles } from "lucide-react";
import {
  radarRings,
  technologyRadarEntries,
  type RadarRing,
} from "@/data/upgradeExplore";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function TechnologyRadar() {
  const [selectedRing, setSelectedRing] = useState<"All" | RadarRing>("All");
  const [selectedId, setSelectedId] = useState(technologyRadarEntries[0].id);

  const activeItems = useMemo(
    () =>
      selectedRing === "All"
        ? technologyRadarEntries
        : technologyRadarEntries.filter((e) => e.ring === selectedRing),
    [selectedRing]
  );

  const selectedEntry =
    technologyRadarEntries.find((e) => e.id === selectedId) ?? technologyRadarEntries[0];

  return (
    <section
      id="radar"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-[#32145F] text-[#FFFFFF] border-b border-[#D7C3FF]/20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="dark"
            kicker="Curated Stack Orientation"
            title="TECHNOLOGY RADAR"
            subtitle="Transparent organization across technologies currently used, actively studied, explored, or researched — without arbitrary proficiency scores."
          />

          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {(["All", ...radarRings] as const).map((ring) => {
              const active = selectedRing === ring;
              return (
                <button
                  key={ring}
                  type="button"
                  onClick={() => {
                    setSelectedRing(ring);
                    if (ring !== "All") {
                      const firstMatch = technologyRadarEntries.find((e) => e.ring === ring);
                      if (firstMatch) setSelectedId(firstMatch.id);
                    }
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                      : "bg-[#FFFFFF]/10 text-[#D7C3FF] border-[#D7C3FF]/30 hover:border-[#FFFFFF]"
                  }`}
                >
                  {ring}
                </button>
              );
            })}
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Radar Visual Rings + Clickable Blips */}
          <div className="lg:col-span-7 glass-dark-card rounded-3xl p-6 sm:p-8">
            <div className="relative mx-auto w-full max-w-[440px] aspect-square flex items-center justify-center">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full"
                role="img"
                aria-label="Interactive concentric technology radar across Using, Learning, Exploring, and Interested tracks"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="182"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(215,195,255,0.25)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="138"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(215,195,255,0.32)"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="95"
                  fill="rgba(128,85,217,0.16)"
                  stroke="rgba(215,195,255,0.45)"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="52"
                  fill="rgba(255,255,255,0.12)"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <line x1="200" y1="14" x2="200" y2="386" stroke="rgba(215,195,255,0.22)" />
                <line x1="14" y1="200" x2="386" y2="200" stroke="rgba(215,195,255,0.22)" />

                <text x="200" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
                  CORE USING
                </text>
                <text x="200" y="114" textAnchor="middle" fill="#D7C3FF" fontSize="8">
                  LEARNING
                </text>
                <text x="200" y="72" textAnchor="middle" fill="#D7C3FF" fontSize="8">
                  EXPLORING
                </text>
                <text x="200" y="28" textAnchor="middle" fill="#D7C3FF" fontSize="8">
                  INTERESTED
                </text>

                {technologyRadarEntries.map((item, idx) => {
                  const ringRadius =
                    item.ring === "Currently Using"
                      ? 72
                      : item.ring === "Actively Learning"
                        ? 116
                        : item.ring === "Exploring"
                          ? 156
                          : 174;
                  const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
                  const cx = 200 + Math.cos(angle) * ringRadius;
                  const cy = 200 + Math.sin(angle) * ringRadius;
                  const isActive = item.id === selectedEntry.id;
                  const isDimmed =
                    selectedRing !== "All" && item.ring !== selectedRing;

                  return (
                    <g
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className="cursor-pointer"
                      style={{ opacity: isDimmed ? 0.25 : 1 }}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 11 : 7}
                        fill={isActive ? "#FFFFFF" : "#8055D9"}
                        stroke="#D7C3FF"
                        strokeWidth={isActive ? 2.5 : 1.2}
                      />
                      <title>{`${item.name} (${item.ring})`}</title>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Selectable Chips */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {activeItems.map((entry) => {
                const active = entry.id === selectedEntry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer border ${
                      active
                        ? "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                        : "bg-[#FFFFFF]/8 text-[#F3EDFF] border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                    }`}
                  >
                    {entry.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Selected Technology Detail Panel */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FFFFFF] text-[#32145F] p-7 sm:p-9 shadow-[0_24px_70px_rgba(18,5,45,0.4)] space-y-6">
            <div className="flex items-center justify-between border-b border-[#8055D9]/20 pb-4">
              <div>
                <span className="type-micro text-[#8055D9]">{selectedEntry.domain}</span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#32145F] mt-1">
                  {selectedEntry.name}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-3.5 py-1.5 type-micro">
                <Compass className="h-3 w-3 text-[#D7C3FF]" />
                {selectedEntry.ring}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#32145F]/85 leading-relaxed">
              {selectedEntry.description}
            </p>

            <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-4 space-y-2">
              <span className="type-micro text-[#8055D9] inline-flex items-center gap-1.5">
                <Layers className="h-3 w-3" />
                Connected Focus &amp; Builds
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedEntry.relatedProjects.map((proj) => (
                  <span
                    key={proj}
                    className="rounded-full bg-[#FFFFFF] border border-[#8055D9]/20 px-3 py-1 text-xs font-medium text-[#32145F]"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#8055D9]/20 p-4 text-xs text-[#32145F]/75 flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-[#8055D9] shrink-0 mt-0.5" />
              <span>
                <strong>Editable Radar Note:</strong> {selectedEntry.editableNote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
