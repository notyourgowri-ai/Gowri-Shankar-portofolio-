"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Play, Terminal } from "lucide-react";
import { labExperiments } from "@/data/techLab";
import { GRAND_EASE, Reveal, SectionHeader } from "./MotionPrimitives";
import { usePortfolioTheme } from "./ThemeProvider";

export function TechLab() {
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";
  const [activeId, setActiveId] = useState(labExperiments[0].id);
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const activeLab =
    labExperiments.find((lab) => lab.id === activeId) ?? labExperiments[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeLab.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="tech-lab"
      className={`relative scroll-mt-24 py-24 sm:py-32 border-b transition-colors duration-500 ${
        isLight
          ? "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/20"
          : "bg-[#32145F] text-[#FFFFFF] border-[#D7C3FF]/20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone={isLight ? "light" : "dark"}
            kicker="Interactive Terminal Showcase"
            title="TECH LAB"
            subtitle="Practical programming experiments across C, Python, SQL, Computer Networking, and MATLAB — exploring systems safety and analytical modeling."
          />

          <Reveal delay={0.1}>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 type-micro ${
                isLight
                  ? "border-[#8055D9]/30 bg-[#FFFFFF] text-[#8055D9]"
                  : "border-[#D7C3FF]/35 bg-[#FFFFFF]/10 text-[#D7C3FF]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Interactive Experiment Console
            </span>
          </Reveal>
        </div>

        {/* Lab Selector Tabs */}
        <Reveal delay={0.14} className="mt-10 flex flex-wrap gap-2">
          {labExperiments.map((lab) => {
            const active = lab.id === activeLab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => {
                  setActiveId(lab.id);
                  setCopied(false);
                }}
                className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all cursor-pointer min-h-[42px] border ${
                  active
                    ? isLight
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                      : "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                    : isLight
                      ? "bg-[#FFFFFF] text-[#32145F]/80 border-[#8055D9]/25 hover:border-[#8055D9]"
                      : "bg-[#FFFFFF]/10 text-[#D7C3FF] border-[#D7C3FF]/30 hover:border-[#FFFFFF]"
                }`}
              >
                {lab.tabLabel}
              </button>
            );
          })}
        </Reveal>

        {/* Terminal Window */}
        <Reveal delay={0.18} className="mt-6">
          <div className="rounded-3xl border border-[#D7C3FF]/30 bg-[#210A42] text-[#FFFFFF] overflow-hidden shadow-[0_28px_80px_rgba(18,5,45,0.45)]">
            {/* Terminal Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D7C3FF]/20 bg-[#290F50] px-5 sm:px-7 py-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D7C3FF]/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8055D9]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/80" />
                </div>
                <span className="font-mono text-xs text-[#D7C3FF]">
                  lab/{activeLab.language.toLowerCase()} — {activeLab.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowOutput((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/35 bg-[#FFFFFF]/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[36px]"
                >
                  <Play className="h-3 w-3" />
                  <span>{showOutput ? "Hide Output" : "Show Output"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/35 bg-[#FFFFFF]/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer min-h-[36px]"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: GRAND_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Code Panel */}
                <div className="lg:col-span-8 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#D7C3FF]/15">
                  <p className="text-xs sm:text-sm text-[#D7C3FF] mb-4 leading-relaxed">
                    {activeLab.objective}
                  </p>

                  <pre className="overflow-x-auto rounded-2xl border border-[#D7C3FF]/15 bg-[#170630] p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#F3EDFF]">
                    <code>{activeLab.code}</code>
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeLab.concepts.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#D7C3FF]/25 bg-[#FFFFFF]/8 px-3 py-1 text-[11px] text-[#D7C3FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Output Console */}
                <div className="lg:col-span-4 p-5 sm:p-7 bg-[#1A0836] flex flex-col justify-between">
                  <div>
                    <span className="type-micro text-[#D7C3FF] block mb-3">
                      Sample Lab Output
                    </span>
                    {showOutput ? (
                      <div className="rounded-2xl border border-[#8055D9]/35 bg-[#120426] p-4 font-mono text-xs leading-relaxed text-[#FFFFFF] space-y-1.5">
                        {activeLab.sampleOutput.map((line, i) => (
                          <div key={i} className="break-words">
                            {line}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#D7C3FF]/70 italic">
                        Output hidden. Select &ldquo;Show Output&rdquo; above to inspect sample output.
                      </p>
                    )}
                  </div>

                  <p className="mt-6 text-[11px] text-[#D7C3FF]/70 leading-relaxed">
                    Illustrative lab snippets demonstrating syntax and security/systems concepts explored during study.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
