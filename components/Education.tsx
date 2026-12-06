"use client";

import React from "react";
import { GraduationCap, School, MapPin, Calendar } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionHeader, Tilt3DCard } from "./MotionPrimitives";
import { usePortfolioTheme } from "./ThemeProvider";

export function Education() {
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";

  return (
    <section
      id="education"
      className={`relative scroll-mt-24 py-24 sm:py-32 border-b transition-colors duration-500 ${
        isLight
          ? "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/20"
          : "bg-[#32145F] text-[#FFFFFF] border-[#D7C3FF]/20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone={isLight ? "light" : "dark"}
          kicker="Academic Background"
          title="EDUCATION"
          subtitle="School education in Kumbakonam followed by undergraduate engineering study specialising in Cyber Security."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {profile.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={0.1 * idx}>
              <Tilt3DCard
                maxTilt={5}
                glowColor="rgba(215, 195, 255, 0.24)"
                className="rounded-3xl"
              >
                <article
                  className={`rounded-3xl p-7 sm:p-9 h-full flex flex-col justify-between transition-colors ${
                    isLight
                      ? "white-card text-[#32145F]"
                      : "glass-dark-card text-[#FFFFFF] hover:border-[#FFFFFF]/45"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 type-micro ${
                          isLight
                            ? "border-[#8055D9]/30 bg-[#F3EDFF] text-[#8055D9]"
                            : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                        }`}
                      >
                        {edu.level === "College Education" ? (
                          <GraduationCap className="h-3.5 w-3.5" />
                        ) : (
                          <School className="h-3.5 w-3.5" />
                        )}
                        {edu.level}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${
                          isLight ? "text-[#32145F]/70" : "text-[#D7C3FF]"
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.timeframe}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium">
                      {edu.institution}
                    </h3>

                    <p
                      className={`mt-2 font-serif text-xl ${
                        isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                      }`}
                    >
                      {edu.degree}
                    </p>

                    <div
                      className={`mt-3 inline-flex items-center gap-1.5 text-xs ${
                        isLight ? "text-[#32145F]/75" : "text-[#F3EDFF]/80"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{edu.location}</span>
                    </div>

                    <p
                      className={`mt-5 text-sm leading-relaxed ${
                        isLight ? "text-[#32145F]/82" : "text-[#F3EDFF]/88"
                      }`}
                    >
                      {edu.summary}
                    </p>
                  </div>

                  <ul
                    className={`mt-7 pt-5 border-t space-y-2 ${
                      isLight ? "border-[#8055D9]/20" : "border-[#D7C3FF]/20"
                    }`}
                  >
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${
                          isLight ? "text-[#32145F]/80" : "text-[#D7C3FF]"
                        }`}
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                            isLight ? "bg-[#8055D9]" : "bg-[#FFFFFF]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
