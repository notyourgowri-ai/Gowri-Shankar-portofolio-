"use client";

import React from "react";
import { Shield } from "lucide-react";
import { journeyStages } from "@/data/journey";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

export function CybersecurityJourney() {
  return (
    <section
      id="journey"
      className="relative scroll-mt-24 py-24 sm:py-32 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Learning Progression"
          title="CYBERSECURITY JOURNEY"
          subtitle="A focused progression from programming fundamentals and computer networking toward security principles and practical hardware-software experimentation."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {journeyStages.map((stage, idx) => (
            <Reveal key={stage.step} delay={0.07 * idx}>
              <Tilt3DCard
                maxTilt={6}
                glowColor="rgba(128, 85, 217, 0.16)"
                className="rounded-3xl"
              >
                <article className="lavender-card rounded-3xl p-6 h-full flex flex-col justify-between group hover:border-[#8055D9]/55 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-serif text-3xl font-semibold text-[#8055D9]">
                        {stage.step}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] border border-[#8055D9]/25 text-[#8055D9]">
                        <Shield className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <span className="type-micro text-[#8055D9] block mb-1.5">
                      {stage.phase}
                    </span>

                    <h3 className="font-serif text-2xl text-[#32145F] leading-snug">
                      {stage.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-[13px] text-[#32145F]/80 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#8055D9]/20 space-y-1.5">
                    {stage.focusPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-[11px] text-[#32145F]/85"
                      >
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-[#8055D9] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
