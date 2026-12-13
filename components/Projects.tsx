"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Box, Eye, Layers, X, CheckCircle2, Clock } from "lucide-react";
import { projects, type ProjectItem, type ProjectStatus } from "@/data/projects";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import { GRAND_EASE, Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";

type ProjectFilter = "all" | "cybersecurity" | "iot" | "embedded" | "prototype" | "concept";

const FILTER_OPTIONS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "iot", label: "IoT & Telemetry" },
  { id: "embedded", label: "Embedded Hardware" },
  { id: "prototype", label: "Prototype" },
  { id: "concept", label: "Concept" },
];

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const isPrototype = status === "Prototype";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 type-micro border ${
        isPrototype
          ? "border-[#FFFFFF]/75 bg-[#32145F] text-[#FFFFFF]"
          : "border-[#8055D9]/35 bg-[#FFFFFF]/95 text-[#32145F]"
      }`}
    >
      {isPrototype ? (
        <CheckCircle2 className="h-3 w-3 text-[#D7C3FF]" />
      ) : (
        <Clock className="h-3 w-3 text-[#8055D9]" />
      )}
      {isPrototype ? "Working Prototype" : status}
    </span>
  );
}

export function Projects({ showGalleryHeader = true }: { showGalleryHeader?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [quickProject, setQuickProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!quickProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickProject(null);
    };
    const releaseScroll = acquireBodyScrollLock();
    window.addEventListener("keydown", onKey);
    return () => {
      releaseScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [quickProject]);

  const filtered = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "prototype") return p.status === "Prototype";
    if (filter === "concept") return p.status === "Concept";
    return p.filterKey === filter;
  });

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-24 sm:py-32 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {showGalleryHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              tone="light"
              kicker="3D Project Showcase"
              title="PROJECTS & PROTOTYPES"
              subtitle="Mobile security concepts, building electrical fault diagnostics, and an interactive ESP32-S3 hardware unit — labeled transparently by development stage."
            />
            <Reveal delay={0.1}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/40 bg-[#F3EDFF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors min-h-[44px]"
              >
                <Layers className="h-3.5 w-3.5 text-[#8055D9]" />
                <span>Full Archive</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        )}

        {/* Filter Bar */}
        <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-all cursor-pointer min-h-[40px] border ${
                  active
                    ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                    : "bg-[#F3EDFF] text-[#32145F]/80 border-[#8055D9]/20 hover:border-[#8055D9]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </Reveal>

        {/* Interactive 3D Floating Project Cards */}
        <motion.div layout className="mt-12 space-y-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.48, ease: GRAND_EASE }}
                whileHover={{ y: -5 }}
              >
                <Tilt3DCard
                  maxTilt={3.5}
                  glowColor="rgba(128, 85, 217, 0.16)"
                  className="rounded-3xl"
                >
                  <article
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      if (target.closest("a, button")) return;
                      window.dispatchEvent(
                        new CustomEvent("gs:open-3d-showcase", {
                          detail: { slug: project.slug },
                        })
                      );
                    }}
                    className="lavender-card rounded-3xl overflow-hidden group hover:border-[#8055D9]/55 transition-colors cursor-pointer"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Visual */}
                      <div
                        className={`lg:col-span-7 relative min-h-[270px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#8055D9]/20 ${
                          project.imageTreatment === "diagram" ? "bg-[#FFFFFF]" : "bg-[#32145F]"
                        }`}
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className={`${
                            project.imageTreatment === "diagram"
                              ? "object-contain p-4 sm:p-6"
                              : "object-cover object-center"
                          } editorial-zoom`}
                        />

                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
                          <span className="rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/90 backdrop-blur-md px-3.5 py-1 type-micro text-[#FFFFFF]">
                            Project {project.index}
                          </span>
                          <ProjectStatusBadge status={project.status} />
                        </div>

                        <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/90 backdrop-blur-md px-3.5 py-1 type-micro text-[#FFFFFF]">
                            <Box className="h-3 w-3 text-[#D7C3FF]" />
                            Click Card for 3D Model
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between bg-[#F3EDFF]">
                        <div>
                          <span className="type-kicker text-[#8055D9]">
                            {project.category}
                          </span>

                          <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl text-[#32145F] tracking-tight">
                            {project.title}
                          </h3>

                          <p className="mt-3.5 text-sm sm:text-[15px] text-[#32145F]/85 leading-relaxed">
                            {project.shortDescription}
                          </p>

                          <div className="mt-5">
                            <span className="type-micro text-[#8055D9] block mb-2.5">
                              Core Features
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {project.features.map((feat) => (
                                <span
                                  key={feat}
                                  className="rounded-full bg-[#FFFFFF] border border-[#8055D9]/20 px-3 py-1 text-[11px] text-[#32145F]"
                                >
                                  {feat}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5">
                            <span className="type-micro text-[#32145F]/65 block mb-2">
                              Technologies
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-[#32145F]/15 bg-[#D7C3FF]/35 px-2.5 py-0.5 text-[11px] font-medium text-[#32145F]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-7 pt-5 border-t border-[#8055D9]/20 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(
                                new CustomEvent("gs:open-3d-showcase", {
                                  detail: { slug: project.slug },
                                })
                              )
                            }
                            className="inline-flex items-center gap-2 rounded-full bg-[#32145F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[44px]"
                          >
                            <Box className="h-3.5 w-3.5 text-[#D7C3FF]" />
                            <span>3D Showcase</span>
                          </button>

                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/45 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#32145F] hover:border-[#32145F] transition-colors min-h-[44px]"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#8055D9]" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setQuickProject(project)}
                            className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#32145F] hover:border-[#32145F] transition-colors cursor-pointer min-h-[44px]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#8055D9]" />
                            <span>Quick Spec</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detailed Project Specification Modal */}
      <AnimatePresence>
        {quickProject && (
          <motion.div
            key="project-spec-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${quickProject.title} Detailed Case Study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: GRAND_EASE }}
            onClick={() => setQuickProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#32145F]/85 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: GRAND_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] p-6 sm:p-8 shadow-[0_35px_90px_rgba(20,5,50,0.55)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#8055D9]/20 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="type-micro text-[#8055D9]">{quickProject.category}</span>
                    <ProjectStatusBadge status={quickProject.status} />
                  </div>
                  <h4 className="font-serif text-3xl text-[#32145F]">
                    {quickProject.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickProject(null)}
                  aria-label="Close specification modal"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#8055D9]/30 text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Problem Statement</span>
                  <p className="text-[#32145F]/85 leading-relaxed">{quickProject.problemStatement}</p>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Proposed Solution</span>
                  <p className="text-[#32145F]/85 leading-relaxed">{quickProject.proposedSolution}</p>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Architecture</span>
                  <ul className="space-y-1.5 text-xs text-[#32145F]/85 leading-relaxed">
                    {quickProject.architecture.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Components</span>
                  <ul className="space-y-1.5 text-xs text-[#32145F]/85 leading-relaxed">
                    {quickProject.components.map((comp) => (
                      <li key={comp}>• {comp}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">My Contribution</span>
                  <p className="text-xs text-[#32145F]/85 leading-relaxed">{quickProject.myContribution}</p>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Current Progress</span>
                  <p className="text-xs text-[#32145F]/85 leading-relaxed">{quickProject.currentProgress}</p>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Challenges</span>
                  <ul className="space-y-1.5 text-xs text-[#32145F]/85 leading-relaxed">
                    {quickProject.challenges.map((ch) => (
                      <li key={ch}>• {ch}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#F3EDFF] p-5 border border-[#8055D9]/15">
                  <span className="type-micro text-[#8055D9] block mb-1.5">Future Improvements</span>
                  <ul className="space-y-1.5 text-xs text-[#32145F]/85 leading-relaxed">
                    {quickProject.futureImprovements.map((imp) => (
                      <li key={imp}>• {imp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#8055D9]/15 flex justify-end">
                <Link
                  href={`/projects/${quickProject.slug}`}
                  onClick={() => setQuickProject(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#32145F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors"
                >
                  <span>Open Full Case Study Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
