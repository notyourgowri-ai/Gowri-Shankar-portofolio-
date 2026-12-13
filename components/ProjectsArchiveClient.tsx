"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, Box } from "lucide-react";
import { projects } from "@/data/projects";
import { GRAND_EASE, Tilt3DCard } from "./MotionPrimitives";
import { ProjectStatusBadge } from "./Projects";

type FilterOption = "All" | "Prototype" | "Concept" | "cybersecurity" | "iot" | "embedded";

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "All", label: "All Works" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "iot", label: "IoT" },
  { id: "embedded", label: "Embedded" },
  { id: "Prototype", label: "Working Prototype" },
  { id: "Concept", label: "Concepts" },
];

export function ProjectsArchiveClient() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const filtered = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Prototype" || filter === "Concept") return p.status === filter;
    return p.filterKey === filter;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#32145F] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8055D9] hover:text-[#32145F] transition-colors mb-8 min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#8055D9]/20 pb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#8055D9]" aria-hidden="true" />
              <span className="type-kicker text-[#8055D9]">Archive &amp; Case Studies</span>
            </div>
            <h1 className="type-editorial text-[#32145F]">PROJECT GALLERY</h1>
            <p className="mt-4 text-base text-[#32145F]/75 max-w-2xl leading-relaxed">
              Interactive case studies distinguishing conceptual designs from working hardware prototypes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer min-h-[42px] border ${
                    active
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                      : "bg-[#F3EDFF] text-[#32145F]/80 border-[#8055D9]/25 hover:border-[#8055D9]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: GRAND_EASE }}
              >
                <Tilt3DCard
                  maxTilt={4}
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
                    className="lavender-card rounded-3xl overflow-hidden h-full flex flex-col group cursor-pointer"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#8055D9]/20 ${
                        project.imageTreatment === "diagram" ? "bg-[#FFFFFF]" : "bg-[#32145F]"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className={`${
                          project.imageTreatment === "diagram" ? "object-contain p-4" : "object-cover"
                        } editorial-zoom`}
                      />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/90 backdrop-blur-md px-3 py-1 type-micro text-[#FFFFFF]">
                          {project.index}
                        </span>
                        <ProjectStatusBadge status={project.status} />
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="type-kicker text-[#8055D9]">{project.category}</span>
                        <h2 className="mt-2 font-serif text-3xl text-[#32145F]">
                          {project.title}
                        </h2>
                        <p className="mt-3 text-sm text-[#32145F]/82 leading-relaxed">
                          {project.shortDescription}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#8055D9]/25 bg-[#FFFFFF] px-3 py-1 text-[11px] text-[#32145F]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#8055D9]/20 flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(
                                new CustomEvent("gs:open-3d-showcase", {
                                  detail: { slug: project.slug },
                                })
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[42px]"
                          >
                            <Box className="h-3.5 w-3.5 text-[#D7C3FF]" />
                            <span>3D Showcase</span>
                          </button>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/35 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#32145F] hover:border-[#32145F] transition-colors min-h-[42px]"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <span className="type-micro text-[#8055D9]">
                          {project.status}
                        </span>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
