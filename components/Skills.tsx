"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Database, Network, Shield, GitBranch, Terminal, Cpu } from "lucide-react";
import { skillsList, skillTabs, type SkillCategoryId } from "@/data/skills";
import { GRAND_EASE, Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";
import { usePortfolioTheme } from "./ThemeProvider";

function getSkillIcon(name: string) {
  switch (name) {
    case "C":
    case "Python":
      return <Code2 className="h-5 w-5" />;
    case "SQL":
      return <Database className="h-5 w-5" />;
    case "Computer Networking":
      return <Network className="h-5 w-5" />;
    case "Cybersecurity Fundamentals":
      return <Shield className="h-5 w-5" />;
    case "Git":
    case "GitHub":
      return <GitBranch className="h-5 w-5" />;
    case "Visual Studio Code":
      return <Terminal className="h-5 w-5" />;
    default:
      return <Cpu className="h-5 w-5" />;
  }
}

export function Skills() {
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";
  const [activeTab, setActiveTab] = useState<"all" | SkillCategoryId>("all");

  const visibleSkills =
    activeTab === "all"
      ? skillsList
      : skillsList.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="skills"
      className={`relative scroll-mt-24 py-24 sm:py-32 border-b transition-colors duration-500 ${
        isLight
          ? "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/20"
          : "bg-[#32145F] text-[#FFFFFF] border-[#D7C3FF]/20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            tone={isLight ? "light" : "dark"}
            kicker="Technical Toolkit"
            title="SKILLS & KNOWLEDGE"
            subtitle="Confirmed programming languages, core technical knowledge, and daily tools — presented cleanly without artificial percentages or rankings."
          />

          {/* Interactive Category Filters */}
          <Reveal delay={0.1} className="shrink-0">
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap lg:flex-nowrap lg:justify-end gap-2"
            >
              {skillTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all cursor-pointer min-h-[42px] border ${
                      active
                        ? isLight
                          ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                          : "bg-[#FFFFFF] text-[#32145F] border-[#FFFFFF] font-semibold"
                        : isLight
                          ? "bg-[#FFFFFF] text-[#32145F]/80 border-[#8055D9]/25 hover:border-[#8055D9]"
                          : "bg-[#FFFFFF]/10 text-[#D7C3FF] border-[#D7C3FF]/30 hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Floating 3D Skill Cards */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.42, ease: GRAND_EASE }}
                whileHover={{ y: -6 }}
              >
                <Tilt3DCard
                  maxTilt={7}
                  glowColor="rgba(215, 195, 255, 0.25)"
                  className="rounded-3xl"
                >
                  <article
                    className={`rounded-3xl p-7 h-full flex flex-col justify-between transition-colors ${
                      isLight
                        ? "white-card text-[#32145F]"
                        : "glass-dark-card text-[#FFFFFF] hover:border-[#FFFFFF]/45"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                            isLight
                              ? "border-[#8055D9]/25 bg-[#F3EDFF] text-[#8055D9]"
                              : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                          }`}
                        >
                          {getSkillIcon(skill.name)}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 type-micro border ${
                            isLight
                              ? "border-[#8055D9]/25 bg-[#F3EDFF] text-[#8055D9]"
                              : "border-[#D7C3FF]/30 bg-[#FFFFFF]/10 text-[#D7C3FF]"
                          }`}
                        >
                          {skill.categoryLabel}
                        </span>
                      </div>

                      <h3 className="mt-6 font-serif text-2xl sm:text-3xl font-medium">
                        {skill.name}
                      </h3>

                      <p
                        className={`mt-1 type-micro ${
                          isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                        }`}
                      >
                        {skill.focus}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isLight ? "text-[#32145F]/80" : "text-[#F3EDFF]/85"
                        }`}
                      >
                        {skill.application}
                      </p>
                    </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
