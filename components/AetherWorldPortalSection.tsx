"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Gamepad2, Layers, Sparkles } from "lucide-react";
import { REGION_LIST } from "@/data/aetherWorld";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

const LazyAetherWorld = dynamic(() => import("./aether/AetherWorld"), {
  ssr: false,
});

const HIGHLIGHT_METRICS = [
  { label: "Connected Realms", detail: "14 streaming sky & cavern regions" },
  { label: "Dungeons & Trials", detail: "7 puzzle sanctums & friendly guardians" },
  { label: "Mini-Games & Quests", detail: "18 mini-games · 60+ trackable quests" },
  { label: "Life Simulation", detail: "Custom styles, 8 pets, 13 vehicles, 6 homes" },
];

export function AetherWorldPortalSection() {
  const [gameOpen, setGameOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onLaunch = () => setGameOpen(true);
    window.addEventListener("gs:launch-aether", onLaunch);
    return () => window.removeEventListener("gs:launch-aether", onLaunch);
  }, []);

  return (
    <>
      <section
        id="aether-world"
        className="relative scroll-mt-24 py-24 sm:py-32 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* LEFT: Editorial Invitation & Launch CTA */}
            <div className="lg:col-span-6">
              <SectionHeader
                tone="light"
                kicker="Aether World 3.0 · Open-World Expansion"
                title="A WORLD BEYOND THE ORDINARY"
                subtitle="Discover hidden civilizations, meet unforgettable characters and create your own adventure in a world waiting to be explored."
              />

              <Reveal delay={0.12} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HIGHLIGHT_METRICS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-3.5"
                    >
                      <span className="font-serif text-lg font-medium text-[#32145F] block">
                        {item.label}
                      </span>
                      <span className="text-xs text-[#32145F]/75">{item.detail}</span>
                    </div>
                  ))}
                </div>

                {/* All 14 Region Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {REGION_LIST.map((r) => (
                    <span
                      key={r.id}
                      className="rounded-full border border-[#8055D9]/25 bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#32145F]/85"
                    >
                      {r.shortName}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setGameOpen(true)}
                  className="group inline-flex items-center justify-center gap-3 min-h-[52px] px-8 rounded-full bg-[#32145F] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#8055D9] hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer shadow-[0_18px_45px_rgba(50,20,95,0.28)]"
                >
                  <Gamepad2 className="h-4 w-4 text-[#D7C3FF]" />
                  <span>ENTER AETHER WORLD</span>
                </button>

                <span className="type-micro text-[#8055D9]">
                  Lazy-Loaded 3D · 3 Local Save Slots · Desktop &amp; Mobile Touch
                </span>
              </Reveal>
            </div>

            {/* RIGHT: Stylized Interactive Floating Island & Pyramid/Castle Diorama Preview */}
            <div className="lg:col-span-6">
              <Reveal delay={0.14}>
                <Tilt3DCard
                  maxTilt={6}
                  glowColor="rgba(128, 85, 217, 0.2)"
                  className="rounded-3xl"
                >
                  <div
                    onClick={() => setGameOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setGameOpen(true);
                      }
                    }}
                    aria-label="Preview and enter Aether World 3.0 3D game"
                    className="relative aspect-[16/11] w-full rounded-3xl border border-[#8055D9]/30 bg-gradient-to-b from-[#D7C3FF] via-[#F3EDFF] to-[#32145F] overflow-hidden shadow-[0_28px_80px_rgba(50,20,95,0.22)] cursor-pointer group"
                  >
                    <motion.div
                      animate={prefersReduced ? undefined : { x: [-8, 12, -8] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-6 left-8 h-12 w-36 rounded-full bg-[#FFFFFF]/70 blur-sm"
                    />
                    <motion.div
                      animate={prefersReduced ? undefined : { x: [10, -10, 10] }}
                      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-14 right-10 h-10 w-28 rounded-full bg-[#FFFFFF]/65 blur-sm"
                    />

                    <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
                      <polygon points="75,185 110,95 145,185" fill="#8055D9" fillOpacity="0.28" />
                      <polygon points="445,170 492,82 540,170" fill="#8055D9" fillOpacity="0.32" />
                      <polygon points="150,235 450,235 350,355 240,340" fill="#32145F" />
                      <rect x="372" y="230" width="24" height="145" rx="6" fill="#FFFFFF" fillOpacity="0.72" />
                      <ellipse cx="300" cy="232" rx="158" ry="26" fill="#FFFFFF" />
                      <ellipse cx="300" cy="238" rx="154" ry="22" fill="#F3EDFF" />
                      <rect x="206" y="155" width="14" height="75" fill="#FFFFFF" />
                      <rect x="236" y="145" width="14" height="84" fill="#FFFFFF" />
                      <rect x="352" y="145" width="14" height="84" fill="#FFFFFF" />
                      <rect x="382" y="158" width="14" height="72" fill="#FFFFFF" />
                      <ellipse cx="300" cy="182" rx="34" ry="44" fill="#32145F" stroke="#8055D9" strokeWidth="4" />
                      <ellipse cx="300" cy="182" rx="22" ry="30" fill="none" stroke="#D7C3FF" strokeWidth="2" />
                      <polygon points="182,190 194,208 182,226 170,208" fill="#8055D9" />
                      <polygon points="418,184 430,202 418,220 406,202" fill="#8055D9" />
                      <polygon points="300,98 312,116 300,134 288,116" fill="#D7C3FF" />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F]/90 backdrop-blur-md px-3.5 py-1.5 type-micro text-[#FFFFFF]">
                        <Sparkles className="h-3 w-3 text-[#D7C3FF]" />
                        14 Connected Realms · 60+ Quests
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/90 px-3 py-1.5 type-micro text-[#32145F]">
                        <Layers className="h-3 w-3 text-[#8055D9]" />
                        Open-World 3D
                      </span>
                    </div>

                    <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between rounded-2xl border border-[#D7C3FF]/45 bg-[#32145F]/88 backdrop-blur-md px-5 py-3.5 text-[#FFFFFF] group-hover:bg-[#32145F] transition-colors">
                      <div className="flex items-center gap-3">
                        <Compass className="h-5 w-5 text-[#D7C3FF]" />
                        <div>
                          <span className="font-serif text-xl block leading-none">
                            AETHER WORLD 3.0
                          </span>
                          <span className="text-[11px] text-[#D7C3FF]">
                            Click to enter full-screen 3D open-world adventure
                          </span>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#FFFFFF] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#32145F] group-hover:bg-[#F3EDFF]">
                        Play
                      </span>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {gameOpen && <LazyAetherWorld onClose={() => setGameOpen(false)} />}
    </>
  );
}
