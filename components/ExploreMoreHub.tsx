"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  HelpCircle,
  MessageSquare,
  Network,
  Terminal,
} from "lucide-react";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

const HUB_TILES = [
  {
    id: "terminal-card",
    kicker: "Signature Feature",
    title: "Interactive Terminal",
    description:
      "Inspect portfolio specs, confirmed skills, projects, and hidden commands inside a safe client-side portfolio shell.",
    icon: Terminal,
    href: "/explore#terminal",
    actionLabel: "Launch Terminal",
    launchesTerminalModal: true,
  },
  {
    id: "simulator-card",
    kicker: "Explore Lab",
    title: "Project Simulator",
    description:
      "Walk through step-by-step concept simulations for MobileCyberShield, Dual-Zone Electrical Fault IoT, and SHADOW.",
    icon: Cpu,
    href: "/explore#simulator",
    actionLabel: "Open Simulator",
  },
  {
    id: "radar-graph-card",
    kicker: "Architecture & Stack",
    title: "Technology Radar & Graph",
    description:
      "Visualize verified technologies across Using/Learning/Exploring rings alongside connected conceptual relationships.",
    icon: Network,
    href: "/explore#radar",
    actionLabel: "Inspect Stack & Graph",
  },
  {
    id: "journey-card",
    kicker: "Engineering Process",
    title: "Problem Solving & Roadmap",
    description:
      "Explore 9-stage problem breakdowns, Behind the Build timelines, debugging notes, Ideas Lab, and Changelog.",
    icon: Compass,
    href: "/journey",
    actionLabel: "Read Engineering Journey",
  },
  {
    id: "mystery-card",
    kicker: "Interactive Challenge",
    title: "Project Mystery",
    description:
      "Decode progressive technical hints to identify confirmed portfolio builds and jump straight into their specs.",
    icon: HelpCircle,
    href: "/explore#mystery",
    actionLabel: "Play Project Mystery",
  },
  {
    id: "community-card",
    kicker: "Community Hub",
    title: "Project Voting & Guestbook",
    description:
      "Prioritize upcoming project ideas in local preview mode and leave a validation-protected moderated note.",
    icon: MessageSquare,
    href: "/community",
    actionLabel: "Visit Community Hub",
  },
];

export function ExploreMoreHub() {
  return (
    <section
      id="interactive-hub"
      className="relative scroll-mt-24 py-24 sm:py-28 bg-[#32145F] text-[#FFFFFF] border-b border-[#D7C3FF]/20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="dark"
            kicker="Explore Interactive Systems"
            title="ENGINEERING WORKBENCH"
            subtitle="Dedicated interactive routes for terminal exploration, safe concept simulations, technical architecture breakdowns, and moderated community input."
          />

          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("gs:open-terminal"))}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] text-[#32145F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#D7C3FF] transition-colors cursor-pointer min-h-[46px]"
            >
              <Terminal className="h-4 w-4 text-[#8055D9]" />
              <span>Quick Terminal (Ctrl + `)</span>
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HUB_TILES.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <Reveal key={tile.id} delay={0.04 * idx}>
                <Tilt3DCard
                  maxTilt={4}
                  glowColor="rgba(215, 195, 255, 0.22)"
                  className="rounded-3xl"
                >
                  <div className="glass-dark-card rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="type-micro text-[#D7C3FF]">{tile.kicker}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF]/10 border border-[#D7C3FF]/25">
                          <Icon className="h-4 w-4 text-[#D7C3FF]" />
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                        {tile.title}
                      </h3>
                      <p className="text-sm text-[#F3EDFF]/80 leading-relaxed">
                        {tile.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#D7C3FF]/15">
                      {tile.launchesTerminalModal ? (
                        <>
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event("gs:open-terminal"))}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] text-[#32145F] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D7C3FF] transition-colors cursor-pointer"
                          >
                            {tile.actionLabel}
                          </button>
                          <Link
                            href={tile.href}
                            className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#D7C3FF] hover:text-[#FFFFFF]"
                          >
                            Full Page <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </>
                      ) : (
                        <Link
                          href={tile.href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[#D7C3FF] transition-colors"
                        >
                          <span>{tile.actionLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
