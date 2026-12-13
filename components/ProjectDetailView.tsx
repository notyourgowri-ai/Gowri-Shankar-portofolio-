"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Cpu,
  Maximize2,
  X,
  AlertTriangle,
  Sparkles,
  Wrench,
  Layers,
  Target,
  Lightbulb,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import { GRAND_EASE, Reveal, Tilt3DCard } from "./MotionPrimitives";
import { ProjectStatusBadge } from "./Projects";

export function ProjectDetailView({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const releaseScroll = acquireBodyScrollLock();
    window.addEventListener("keydown", onKey);
    return () => {
      releaseScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#32145F] pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8055D9] hover:text-[#32145F] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Projects</span>
          </Link>
          <span className="type-micro text-[#8055D9]">Case Study · {project.index}</span>
        </div>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="type-kicker text-[#8055D9]">{project.category}</span>
            <ProjectStatusBadge status={project.status} />
          </div>

          <h1 className="type-editorial text-[#32145F]">{project.title}</h1>
          <p className="mt-5 text-lg text-[#32145F]/82 leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </Reveal>

        {/* Visual Showcase */}
        <Reveal delay={0.12} className="mt-10">
          <div
            className={`relative aspect-[16/9.5] w-full overflow-hidden rounded-3xl border border-[#8055D9]/25 shadow-[0_24px_70px_rgba(50,20,95,0.14)] group ${
              project.imageTreatment === "diagram" ? "bg-[#FFFFFF]" : "bg-[#32145F]"
            }`}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              className={`${
                project.imageTreatment === "diagram" ? "object-contain p-4 sm:p-8" : "object-cover"
              } editorial-zoom`}
            />
            <div className="absolute bottom-4 right-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("gs:open-3d-showcase", {
                      detail: { slug: project.slug },
                    })
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#8055D9] border border-[#FFFFFF]/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#32145F] transition-colors cursor-pointer min-h-[42px]"
              >
                <Box className="h-3.5 w-3.5" />
                <span>Launch 3D Showcase</span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom ${project.title} visual`}
                className="inline-flex items-center gap-2 rounded-full bg-[#32145F]/92 backdrop-blur-md border border-[#D7C3FF]/50 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[42px]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Expand Visual</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* 8-Section Structured Case Study */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <Tilt3DCard maxTilt={3.5} className="rounded-3xl">
              <div className="lavender-card rounded-3xl p-7 h-full">
                <div className="flex items-center gap-2.5 mb-3">
                  <Target className="h-4 w-4 text-[#8055D9]" />
                  <span className="type-kicker text-[#8055D9]">1. Problem Statement</span>
                </div>
                <p className="text-sm text-[#32145F]/88 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            </Tilt3DCard>
          </Reveal>

          <Reveal delay={0.1}>
            <Tilt3DCard maxTilt={3.5} className="rounded-3xl">
              <div className="lavender-card rounded-3xl p-7 h-full">
                <div className="flex items-center gap-2.5 mb-3">
                  <Lightbulb className="h-4 w-4 text-[#8055D9]" />
                  <span className="type-kicker text-[#8055D9]">2. Proposed Solution</span>
                </div>
                <p className="text-sm text-[#32145F]/88 leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            </Tilt3DCard>
          </Reveal>

          <Reveal delay={0.15}>
            <Tilt3DCard maxTilt={3.5} className="rounded-3xl">
              <div className="lavender-card rounded-3xl p-7 h-full">
                <div className="flex items-center gap-2.5 mb-3">
                  <Layers className="h-4 w-4 text-[#8055D9]" />
                  <span className="type-kicker text-[#8055D9]">3. Architecture</span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#32145F]/85 leading-relaxed">
                  {project.architecture.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8055D9] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt3DCard>
          </Reveal>

          <Reveal delay={0.2}>
            <Tilt3DCard maxTilt={3.5} className="rounded-3xl">
              <div className="lavender-card rounded-3xl p-7 h-full">
                <div className="flex items-center gap-2.5 mb-3">
                  <Cpu className="h-4 w-4 text-[#8055D9]" />
                  <span className="type-kicker text-[#8055D9]">4. Components &amp; Modules</span>
                </div>
                <ul className="space-y-2 text-sm text-[#32145F]/85 leading-relaxed">
                  {project.components.map((comp) => (
                    <li key={comp} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8055D9] shrink-0" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt3DCard>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="rounded-3xl border border-[#8055D9]/25 bg-[#32145F] text-[#FFFFFF] p-7 h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <Wrench className="h-4 w-4 text-[#D7C3FF]" />
                <span className="type-kicker text-[#D7C3FF]">5. My Contribution</span>
              </div>
              <p className="text-sm text-[#F3EDFF]/90 leading-relaxed">
                {project.myContribution}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="rounded-3xl border border-[#8055D9]/25 bg-[#32145F] text-[#FFFFFF] p-7 h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <Sparkles className="h-4 w-4 text-[#D7C3FF]" />
                <span className="type-kicker text-[#D7C3FF]">6. Current Progress</span>
              </div>
              <p className="text-sm text-[#F3EDFF]/90 leading-relaxed">
                {project.currentProgress}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="lavender-card rounded-3xl p-7 h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <AlertTriangle className="h-4 w-4 text-[#8055D9]" />
                <span className="type-kicker text-[#8055D9]">7. Challenges</span>
              </div>
              <ul className="space-y-2 text-sm text-[#32145F]/85 leading-relaxed">
                {project.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8055D9] shrink-0" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="lavender-card rounded-3xl p-7 h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <ArrowUpRight className="h-4 w-4 text-[#8055D9]" />
                <span className="type-kicker text-[#8055D9]">8. Future Improvements</span>
              </div>
              <ul className="space-y-2 text-sm text-[#32145F]/85 leading-relaxed">
                {project.futureImprovements.map((imp) => (
                  <li key={imp} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8055D9] shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Next Project */}
        <div className="mt-16 pt-10 border-t border-[#8055D9]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="type-micro text-[#8055D9] block">Next Case Study</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#32145F] mt-1">
              {nextProject.title}
            </h2>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#32145F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors min-h-[46px] self-start sm:self-auto"
          >
            <span>Explore {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Visual Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Expanded Visual`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: GRAND_EASE }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#32145F]/92 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: GRAND_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] p-4 sm:p-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#8055D9]/20">
                <span className="font-serif text-xl text-[#32145F]">{project.title}</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close expanded visual"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8055D9]/30 text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl ${
                  project.imageTreatment === "diagram" ? "bg-[#FFFFFF]" : "bg-[#32145F]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
