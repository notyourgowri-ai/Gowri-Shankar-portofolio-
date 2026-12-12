"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Code2, Cpu, Layers } from "lucide-react";
import {
  experimentCategories,
  techExperiments,
  type ExperimentCategory,
} from "@/data/upgradeExplore";
import { GRAND_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

type CategoryFilter = "All" | ExperimentCategory;

export function TechExperimentsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const visible =
    selectedCategory === "All"
      ? techExperiments
      : techExperiments.filter((exp) => exp.category === selectedCategory);

  return (
    <section
      id="experiments"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-[#F3EDFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Structured Technical Studies"
          title="TECH EXPERIMENTS GALLERY"
          subtitle="Hands-on notes, code snippets, and concept validations organized across six confirmed engineering tracks — without fabricated benchmarks."
        />

        {/* Category Filter Pills */}
        <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
          {(["All", ...experimentCategories] as CategoryFilter[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-all cursor-pointer min-h-[40px] border ${
                  active
                    ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                    : "bg-[#FFFFFF] text-[#32145F]/85 border-[#8055D9]/25 hover:border-[#8055D9]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((exp) => (
              <motion.article
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: GRAND_EASE }}
                className="rounded-3xl bg-[#FFFFFF] border border-[#8055D9]/20 p-6 sm:p-8 shadow-[0_18px_50px_rgba(50,20,95,0.06)] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-3.5 py-1 type-micro">
                      <Layers className="h-3 w-3 text-[#D7C3FF]" />
                      {exp.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#32145F]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#32145F]">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#32145F]/80 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/15 p-4 text-xs text-[#32145F]/85">
                    <span className="type-micro text-[#8055D9] block mb-1">
                      Objective
                    </span>
                    {exp.objective}
                  </div>

                  <div className="rounded-2xl bg-[#210A42] border border-[#D7C3FF]/25 p-4 text-[#F3EDFF] overflow-x-auto">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D7C3FF] mb-2">
                      <Code2 className="h-3.5 w-3.5" />
                      Snippet / Architectural Specification
                    </div>
                    <pre className="font-mono text-xs leading-relaxed">
                      <code>{exp.code}</code>
                    </pre>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#8055D9]/15 text-xs">
                  <div className="rounded-xl bg-[#F3EDFF]/70 p-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#32145F] mb-1">
                      <Cpu className="h-3.5 w-3.5 text-[#8055D9]" />
                      Explanation
                    </span>
                    <p className="text-[#32145F]/80 leading-relaxed">
                      {exp.outputOrExplanation}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F3EDFF]/70 p-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#32145F] mb-1">
                      <BookOpen className="h-3.5 w-3.5 text-[#8055D9]" />
                      Learning Outcome
                    </span>
                    <p className="text-[#32145F]/80 leading-relaxed">
                      {exp.learningOutcome}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
