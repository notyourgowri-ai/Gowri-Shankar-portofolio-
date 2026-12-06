"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Gamepad2, Sparkles, Layers } from "lucide-react";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

const LazyAetherWorld = dynamic(() => import("./aether/AetherWorld"), {
  ssr: false,
});

const WORLD_REALMS = [
  {
    name: "The Arrival Island",
    detail: "White marble sanctuary & central portal",
  },
  {
    name: "The Celestial Garden",
    detail: "Waterfalls, white groves & hidden cliff path",
  },
  {
    name: "The Ancient Temple",
    detail: "Three-obelisk puzzle & unsealable vault",
  },
  {
    name: "The Cloud Kingdom",
    detail: "Sky bridges, floating ruins & Crown Spire",
  },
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
                kicker="Interactive 3D Fantasy Realm"
                title="ENTER ANOTHER WORLD"
                subtitle="Take a break from exploring my work. Discover a world beyond the ordinary."
              />

              <Reveal delay={0.12} className="mt-7 space-y-4">
                <p className="text-sm sm:text-base text-[#32145F]/82 leading-relaxed">
                  Step into <strong className="font-semibold text-[#32145F]">Aether World</strong> — a playable third-person 3D floating sky civilization built inside this portfolio. Traverse white marble bridges, climb suspended monoliths, solve the Ancient Temple obelisk resonance puzzle, and collect magical purple crystals across four connected islands.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {WORLD_REALMS.map((realm) => (
                    <div
                      key={realm.name}
                      className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-3.5"
                    >
                      <span className="font-serif text-lg font-medium text-[#32145F] block">
                        {realm.name}
                      </span>
                      <span className="text-xs text-[#32145F]/75">{realm.detail}</span>
                    </div>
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
                  <span>EXPLORE AETHER WORLD</span>
                </button>

                <span className="type-micro text-[#8055D9]">
                  Lazy-Loaded 3D · Desktop &amp; Mobile Touch
                </span>
              </Reveal>
            </div>

            {/* RIGHT: Stylized Interactive 3D Floating Island Diorama Preview */}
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
                    aria-label="Preview and launch Aether World 3D game"
                    className="relative aspect-[16/11] w-full rounded-3xl border border-[#8055D9]/30 bg-gradient-to-b from-[#D7C3FF] via-[#F3EDFF] to-[#32145F] overflow-hidden shadow-[0_28px_80px_rgba(50,20,95,0.22)] cursor-pointer group"
                  >
                    {/* Animated Lavender Sky Clouds */}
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

                    {/* Floating Sky Island Architectural Vector Illustration */}
                    <svg
                      viewBox="0 0 600 400"
                      className="absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      {/* Distant Floating Peaks */}
                      <polygon points="85,180 115,105 145,180" fill="#8055D9" fillOpacity="0.28" />
                      <polygon points="85,180 145,180 115,215" fill="#32145F" fillOpacity="0.32" />
                      <polygon points="455,165 495,88 535,165" fill="#8055D9" fillOpacity="0.32" />
                      <polygon points="455,165 535,165 495,205" fill="#32145F" fillOpacity="0.38" />

                      {/* Center Floating Island Rock Underside */}
                      <polygon points="150,235 450,235 350,355 240,340" fill="#32145F" />
                      <polygon points="240,340 350,355 305,375" fill="#1E0840" />

                      {/* Waterfall Ribbon */}
                      <rect x="372" y="230" width="24" height="145" rx="6" fill="#FFFFFF" fillOpacity="0.72" />
                      <rect x="378" y="230" width="10" height="145" fill="#D7C3FF" fillOpacity="0.65" />

                      {/* White Marble Plaza Deck */}
                      <ellipse cx="300" cy="232" rx="158" ry="26" fill="#FFFFFF" />
                      <ellipse cx="300" cy="238" rx="154" ry="22" fill="#F3EDFF" />

                      {/* Marble Pillars & Portal Arch */}
                      <rect x="206" y="155" width="14" height="75" fill="#FFFFFF" />
                      <rect x="236" y="145" width="14" height="84" fill="#FFFFFF" />
                      <rect x="352" y="145" width="14" height="84" fill="#FFFFFF" />
                      <rect x="382" y="158" width="14" height="72" fill="#FFFFFF" />

                      {/* Central Swirling Portal */}
                      <ellipse cx="300" cy="182" rx="34" ry="44" fill="#32145F" stroke="#8055D9" strokeWidth="4" />
                      <ellipse cx="300" cy="182" rx="22" ry="30" fill="none" stroke="#D7C3FF" strokeWidth="2" />

                      {/* Floating Purple Crystals */}
                      <polygon points="182,190 194,208 182,226 170,208" fill="#8055D9" />
                      <polygon points="418,184 430,202 418,220 406,202" fill="#8055D9" />
                      <polygon points="300,98 312,116 300,134 288,116" fill="#D7C3FF" />
                    </svg>

                    {/* Top Badges */}
                    <div className="relative z-10 flex items-center justify-between p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F]/90 backdrop-blur-md px-3.5 py-1.5 type-micro text-[#FFFFFF]">
                        <Sparkles className="h-3 w-3 text-[#D7C3FF]" />
                        4 Floating Realms · 10 Crystals
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/90 px-3 py-1.5 type-micro text-[#32145F]">
                        <Layers className="h-3 w-3 text-[#8055D9]" />
                        Third-Person 3D
                      </span>
                    </div>

                    {/* Bottom Launch Bar */}
                    <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between rounded-2xl border border-[#D7C3FF]/45 bg-[#32145F]/88 backdrop-blur-md px-5 py-3.5 text-[#FFFFFF] group-hover:bg-[#32145F] transition-colors">
                      <div className="flex items-center gap-3">
                        <Compass className="h-5 w-5 text-[#D7C3FF]" />
                        <div>
                          <span className="font-serif text-xl block leading-none">
                            AETHER WORLD
                          </span>
                          <span className="text-[11px] text-[#D7C3FF]">
                            Click to enter full-screen 3D exploration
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
