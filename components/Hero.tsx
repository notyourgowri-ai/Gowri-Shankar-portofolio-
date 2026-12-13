"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, MapPin, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./BrandIcons";
import { GRAND_EASE } from "./MotionPrimitives";
import { HolographicGlobeWrapper } from "./HolographicGlobeWrapper";
import { usePortfolioTheme } from "./ThemeProvider";

const MARQUEE_DOMAINS = [
  "Cybersecurity Fundamentals",
  "Computer Networking",
  "Mobile Threat Defense",
  "IoT & ESP32 Hardware",
  "C & Python Systems",
  "SQL Data Architecture",
  "Embedded Voice Systems",
  "MATLAB Modeling",
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);

  return (
    <>
      <section
        id="home"
        ref={heroRef}
        className={`relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 transition-colors duration-500 ${
          isLight ? "bg-[#F3EDFF] text-[#32145F]" : "bg-[#32145F] text-[#FFFFFF]"
        }`}
      >
        {/* Subtle Animated Ambient Gradient Backdrop */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.65, 0.9, 0.65] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-[-8%] h-[36rem] w-[36rem] rounded-full bg-[#8055D9]/30 blur-[130px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.09, 1], opacity: [0.45, 0.72, 0.45] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="pointer-events-none absolute bottom-[-15%] right-[-6%] h-[32rem] w-[32rem] rounded-full bg-[#D7C3FF]/20 blur-[130px]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
            {/* LEFT SIDE */}
            <motion.div
              style={prefersReduced ? undefined : { opacity: textOpacity, y: textY }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              {/* Location Pill */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: GRAND_EASE }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6 ${
                  isLight
                    ? "border-[#8055D9]/35 bg-[#FFFFFF] text-[#32145F]"
                    : "border-[#D7C3FF]/35 bg-[#FFFFFF]/10 text-[#D7C3FF]"
                }`}
              >
                <MapPin className="h-3.5 w-3.5 text-[#8055D9]" />
                <span className="type-micro">{profile.location}</span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: GRAND_EASE }}
                className={`type-display tracking-tight ${
                  isLight ? "text-[#32145F]" : "text-[#FFFFFF]"
                }`}
              >
                {profile.displayTitle}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: GRAND_EASE }}
                className={`mt-5 font-serif text-xl sm:text-2xl tracking-[0.015em] ${
                  isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                }`}
              >
                {profile.identity}
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.24, ease: GRAND_EASE }}
                className={`mt-6 text-base sm:text-[17px] leading-relaxed max-w-xl ${
                  isLight ? "text-[#32145F]/85" : "text-[#FFFFFF]/88"
                }`}
              >
                {profile.heroIntro}
              </motion.p>

              {/* 3 Hero Buttons */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.34, ease: GRAND_EASE }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#projects"
                  className={`group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:scale-[1.03] active:scale-[0.97] shadow-[0_14px_34px_rgba(128,85,217,0.35)] ${
                    isLight
                      ? "bg-[#32145F] text-[#FFFFFF] hover:bg-[#8055D9]"
                      : "bg-[#FFFFFF] text-[#32145F] hover:bg-[#F3EDFF]"
                  }`}
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#resume"
                  className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:scale-[1.03] active:scale-[0.97] ${
                    isLight
                      ? "border-[#8055D9] bg-[#FFFFFF] text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF]"
                      : "border-[#D7C3FF]/50 bg-[#8055D9]/25 text-[#FFFFFF] hover:bg-[#8055D9]"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Resume</span>
                </a>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:scale-[1.03] active:scale-[0.97] ${
                    isLight
                      ? "border-[#32145F]/30 text-[#32145F] hover:border-[#32145F]"
                      : "border-[#D7C3FF]/45 text-[#D7C3FF] hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                  }`}
                >
                  Contact Me
                </a>
              </motion.div>

              {/* Social & Direct Channels */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className={`mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 border-t w-full max-w-xl ${
                  isLight ? "border-[#8055D9]/25" : "border-[#D7C3FF]/25"
                }`}
              >
                <a
                  href={profile.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] transition-colors min-h-[40px] ${
                    isLight
                      ? "text-[#32145F]/80 hover:text-[#8055D9]"
                      : "text-[#D7C3FF] hover:text-[#FFFFFF]"
                  }`}
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>

                <span
                  className={`h-3 w-[1px] ${isLight ? "bg-[#8055D9]/35" : "bg-[#D7C3FF]/35"}`}
                  aria-hidden="true"
                />

                <a
                  href={profile.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] transition-colors min-h-[40px] ${
                    isLight
                      ? "text-[#32145F]/80 hover:text-[#8055D9]"
                      : "text-[#D7C3FF] hover:text-[#FFFFFF]"
                  }`}
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>

                <span
                  className={`h-3 w-[1px] ${isLight ? "bg-[#8055D9]/35" : "bg-[#D7C3FF]/35"}`}
                  aria-hidden="true"
                />

                <a
                  href={profile.contact.emailHref}
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] transition-colors min-h-[40px] ${
                    isLight
                      ? "text-[#32145F]/80 hover:text-[#8055D9]"
                      : "text-[#D7C3FF] hover:text-[#FFFFFF]"
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </a>

                <span
                  className={`h-3 w-[1px] ${isLight ? "bg-[#8055D9]/35" : "bg-[#D7C3FF]/35"}`}
                  aria-hidden="true"
                />

                <a
                  href={profile.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] transition-colors min-h-[40px] ${
                    isLight
                      ? "text-[#32145F]/80 hover:text-[#8055D9]"
                      : "text-[#D7C3FF] hover:text-[#FFFFFF]"
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE: Signature 3D Pure White & Black Globe */}
            <motion.div
              style={prefersReduced ? undefined : { scale: globeScale }}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.18, ease: GRAND_EASE }}
              className="lg:col-span-6 w-full"
            >
              <HolographicGlobeWrapper />
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 lg:mt-6 flex justify-center">
          <Link
            href="#about"
            aria-label="Scroll to About section"
            className={`inline-flex flex-col items-center gap-2 py-2 px-4 transition-colors ${
              isLight ? "text-[#32145F]/80 hover:text-[#8055D9]" : "text-[#D7C3FF] hover:text-[#FFFFFF]"
            }`}
          >
            <span className="type-micro">Scroll to Explore</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </Link>
        </div>
      </section>

      {/* Editorial Domain Ticker */}
      <div
        aria-label="Technical interests marquee"
        className="relative w-full overflow-hidden border-y border-[#8055D9]/25 bg-[#32145F] text-[#FFFFFF] py-3.5"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE_DOMAINS, ...MARQUEE_DOMAINS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center">
              <span className="type-kicker text-[#D7C3FF] px-6">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]/75" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
