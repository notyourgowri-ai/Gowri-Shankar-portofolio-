"use client";

import React, { useState } from "react";
import { Lightbulb } from "lucide-react";
import { ideasLabItems, type IdeaStatus } from "@/data/upgradeJourney";
import { SectionHeader } from "./MotionPrimitives";

export function IdeasLaboratory() {
  const [statusFilter, setStatusFilter] = useState<"All" | IdeaStatus>("All");

  const filtered =
    statusFilter === "All"
      ? ideasLabItems
      : ideasLabItems.filter((item) => item.status === statusFilter);

  return (
    <section
      id="ideas"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="light"
            kicker="Upcoming Concepts & Incubator"
            title="IDEAS LABORATORY"
            subtitle="Future software, networking, and security project ideas maintained centrally in editable data files."
          />

          <div className="flex flex-wrap gap-2">
            {(["All", "Idea", "Planning", "Prototype", "In Development"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                      : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#8055D9]/20 bg-[#F3EDFF] p-8 text-center text-sm text-[#32145F]/75">
            No upcoming incubator ideas are currently labeled with status &ldquo;{statusFilter}&rdquo;.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((idea) => (
              <article
                key={idea.id}
                className="rounded-3xl bg-[#F3EDFF] border border-[#8055D9]/25 p-6 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 type-micro text-[#8055D9]">
                      <Lightbulb className="h-3.5 w-3.5" />
                      Future Concept
                    </span>
                    <span className="rounded-full bg-[#32145F] text-[#FFFFFF] px-3 py-1 type-micro">
                      {idea.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl text-[#32145F]">{idea.title}</h3>
                  <p className="text-sm text-[#32145F]/82 leading-relaxed">
                    {idea.shortDescription}
                  </p>

                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#8055D9]/15 p-4 text-xs text-[#32145F]/85">
                    <span className="type-micro text-[#8055D9] block mb-1">
                      Problem Addressed
                    </span>
                    {idea.problemAimedToSolve}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#8055D9]/15">
                  <div className="flex flex-wrap gap-1.5">
                    {idea.proposedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#FFFFFF] border border-[#8055D9]/25 px-3 py-1 text-[11px] font-medium text-[#32145F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="text-xs text-[#32145F]/80 space-y-1">
                    {idea.possibleFeatures.map((feat) => (
                      <li key={feat}>• {feat}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
