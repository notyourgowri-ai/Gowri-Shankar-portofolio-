"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Compass, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GRAND_EASE, Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";
import { usePortfolioTheme } from "./ThemeProvider";

export function About({
  showFullPageLink = true,
  headingLevel = "h2",
}: {
  showFullPageLink?: boolean;
  headingLevel?: "h1" | "h2";
}) {
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";
  const [activeStep, setActiveStep] = useState(profile.aboutTimeline[0].id);

  return (
    <section
      id="about"
      className={`relative scroll-mt-24 py-24 sm:py-32 border-b transition-colors duration-500 ${
        isLight
          ? "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/15"
          : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/15"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Actual Uploaded Portrait & Learning Philosophy */}
          <div className="lg:col-span-5">
            <Reveal>
              <Tilt3DCard
                maxTilt={5}
                glowColor="rgba(128, 85, 217, 0.18)"
                className="rounded-3xl"
              >
                <div className="lavender-card rounded-3xl p-4 sm:p-5">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] group">
                    <Image
                      src={profile.profileImage}
                      alt={`${profile.fullName} — Cybersecurity Student`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top editorial-zoom"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(50, 20, 95, 0.92) 0%, rgba(50, 20, 95, 0.22) 38%, transparent 72%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 z-10 text-[#FFFFFF]">
                      <span className="type-micro text-[#D7C3FF] block mb-1">
                        {profile.location}
                      </span>
                      <p className="font-serif text-xl sm:text-2xl tracking-wide">
                        {profile.fullName}
                      </p>
                      <p className="text-xs text-[#F3EDFF]/90 mt-0.5">
                        B.Tech CSE (Cyber Security) · Karunya Institute of Technology
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>

            <Reveal delay={0.14} className="mt-6">
              <div className="lavender-card rounded-3xl p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Compass className="h-4 w-4 text-[#8055D9]" />
                  <span className="type-kicker text-[#8055D9]">Approach to Building</span>
                </div>
                <ul className="space-y-2.5">
                  {profile.approach.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#32145F]/82 leading-relaxed"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#8055D9] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Editorial Intro + Interactive 3D Educational Progression Timeline */}
          <div className="lg:col-span-7">
            <SectionHeader
              as={headingLevel}
              tone="light"
              kicker="Identity & Journey"
              title="ABOUT ME"
            />

            <div className="mt-8 space-y-5">
              {profile.aboutIntro.map((para, idx) => (
                <Reveal key={idx} delay={0.07 * idx}>
                  <p className="text-base sm:text-[17px] text-[#32145F]/86 leading-[1.78]">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Interactive 3D Academic Progression Timeline */}
            <Reveal delay={0.2} className="mt-12 pt-8 border-t border-[#8055D9]/20">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="type-kicker text-[#8055D9]">
                  Interactive 3D Educational Timeline
                </span>
                <span className="type-micro text-[#32145F]/60">
                  Select Milestone
                </span>
              </div>

              <div className="space-y-3">
                {profile.aboutTimeline.map((item, idx) => {
                  const active = activeStep === item.id;
                  return (
                    <React.Fragment key={item.id}>
                      <Tilt3DCard
                        maxTilt={3.5}
                        glowColor="rgba(128, 85, 217, 0.16)"
                        className="rounded-2xl"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveStep(item.id)}
                          className={`w-full text-left rounded-2xl p-5 transition-all cursor-pointer border ${
                            active
                              ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] shadow-[0_18px_45px_rgba(50,20,95,0.22)]"
                              : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/20 hover:border-[#8055D9]"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <span
                                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                                  active
                                    ? "bg-[#8055D9] text-[#FFFFFF]"
                                    : "bg-[#FFFFFF] text-[#8055D9] border border-[#8055D9]/25"
                                }`}
                              >
                                {item.step}
                              </span>
                              <span
                                className={`type-micro ${
                                  active ? "text-[#D7C3FF]" : "text-[#8055D9]"
                                }`}
                              >
                                {item.subtitle}
                              </span>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] ${
                                active ? "text-[#D7C3FF]" : "text-[#32145F]/65"
                              }`}
                            >
                              <MapPin className="h-3 w-3" />
                              {item.location}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-medium">
                            {item.title}
                          </h3>

                          <motion.div
                            initial={false}
                            animate={{
                              height: active ? "auto" : 0,
                              opacity: active ? 1 : 0,
                            }}
                            transition={{ duration: 0.35, ease: GRAND_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 text-xs sm:text-sm text-[#F3EDFF]/90 leading-relaxed">
                              {item.detail}
                            </p>
                          </motion.div>
                        </button>
                      </Tilt3DCard>

                      {idx < profile.aboutTimeline.length - 1 && (
                        <div className="flex justify-center py-0.5" aria-hidden="true">
                          <ArrowDown className="h-4 w-4 text-[#8055D9]" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </Reveal>

            {/* Technical Interests */}
            <Reveal delay={0.28} className="mt-10 pt-7 border-t border-[#8055D9]/20">
              <span className="type-kicker text-[#8055D9] block mb-3.5">
                Core Areas of Interest
              </span>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8055D9]/25 bg-[#F3EDFF] px-3.5 py-1.5 text-xs text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {showFullPageLink && (
              <Reveal delay={0.32} className="mt-7">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8055D9] hover:text-[#32145F] transition-colors min-h-[44px]"
                >
                  <span>Open Full About View</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
