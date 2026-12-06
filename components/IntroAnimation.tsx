"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { GRAND_EASE } from "./MotionPrimitives";

const INTRO_SESSION_KEY = "gs_ultra3d_intro_seen_v1";

const ORBIT_PARTICLES = [
  { id: 1, angle: 0, radius: 108, size: 3.5, delay: 0.75 },
  { id: 2, angle: 45, radius: 126, size: 2.5, delay: 0.82 },
  { id: 3, angle: 95, radius: 112, size: 3, delay: 0.88 },
  { id: 4, angle: 145, radius: 132, size: 2, delay: 0.94 },
  { id: 5, angle: 190, radius: 110, size: 3.5, delay: 0.85 },
  { id: 6, angle: 235, radius: 128, size: 2.5, delay: 0.96 },
  { id: 7, angle: 280, radius: 116, size: 3, delay: 0.9 },
  { id: 8, angle: 325, radius: 130, size: 2, delay: 1.0 },
];

export function IntroAnimation() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const closeIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (!seen) {
      setVisible(true);
    }

    const onReplay = () => {
      setVisible(true);
    };

    window.addEventListener("gs:replay-intro", onReplay);
    return () => window.removeEventListener("gs:replay-intro", onReplay);
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible || prefersReduced) return;
    const timer = window.setTimeout(() => {
      closeIntro();
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced, closeIntro]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-sequence"
          role="dialog"
          aria-modal="true"
          aria-label="Opening Portfolio Introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: GRAND_EASE }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#32145F] px-6 overflow-hidden select-none"
        >
          {/* Ambient radial lavender depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(48rem 48rem at 50% 48%, rgba(215, 195, 255, 0.16), transparent 65%)",
            }}
          />

          {/* Skip Intro */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            onClick={closeIntro}
            className="absolute top-6 right-6 sm:top-8 sm:right-10 min-h-[44px] px-5 py-2 rounded-full border border-[#D7C3FF]/45 bg-[#32145F]/75 backdrop-blur-md text-[11px] font-medium uppercase tracking-[0.24em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer z-20"
          >
            Skip Intro
          </motion.button>

          {/* 1-4: White Center Point -> Luminous Circular Form + Orbiting White Particles */}
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
            {/* Step 2 & 3: Center white point expanding into luminous white circle */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.05, opacity: 1 }}
              animate={{ scale: [0.05, 0.16, 1], opacity: [1, 1, 0.22] }}
              transition={{ duration: 1.35, times: [0, 0.25, 1], ease: GRAND_EASE }}
              className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#FFFFFF] shadow-[0_0_70px_rgba(255,255,255,0.8)]"
            />

            {/* Crisp White Circular Ring */}
            <svg
              viewBox="0 0 220 220"
              className="absolute inset-0 w-full h-full -rotate-90"
              aria-hidden="true"
            >
              <motion.circle
                cx="110"
                cy="110"
                r="88"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 1.15, delay: 0.35, ease: GRAND_EASE }}
              />
              <motion.circle
                cx="110"
                cy="110"
                r="74"
                fill="none"
                stroke="#D7C3FF"
                strokeWidth="0.8"
                strokeDasharray="3 6"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 0.7, rotate: 90 }}
                transition={{ duration: 2.5, delay: 0.55, ease: "linear" }}
              />
            </svg>

            {/* Step 4: Fine orbiting white particles */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {ORBIT_PARTICLES.map((p) => {
                const rad = (p.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * p.radius;
                const ty = Math.sin(rad) * p.radius;
                return (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{ opacity: 0.95, scale: 1, x: tx, y: ty }}
                    transition={{ duration: 0.9, delay: p.delay, ease: GRAND_EASE }}
                    style={{ width: p.size, height: p.size }}
                    className="absolute rounded-full bg-[#FFFFFF] shadow-[0_0_12px_#FFFFFF]"
                  />
                );
              })}
            </motion.div>

            {/* Inner glowing white core dot */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0.95] }}
              transition={{ duration: 0.9, delay: 0.1, ease: GRAND_EASE }}
              className="h-3.5 w-3.5 rounded-full bg-[#FFFFFF] shadow-[0_0_24px_#FFFFFF]"
            />
          </div>

          {/* Step 5: Display S. GOWRI SHANKAR */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.3, ease: GRAND_EASE }}
            className="mt-4 font-serif text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.06em] text-[#FFFFFF] text-center"
          >
            {profile.displayTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.65, ease: GRAND_EASE }}
            className="mt-3 text-[10px] sm:text-xs font-sans font-semibold tracking-[0.3em] uppercase text-[#D7C3FF] text-center"
          >
            {profile.identity}
          </motion.p>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.95, ease: GRAND_EASE }}
            className="mt-6 h-[1px] w-44 sm:w-64 origin-center bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent"
          />

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.5, delay: 2.25 }}
            className="mt-4 type-micro text-[#D7C3FF]"
          >
            Digital Exploration System Ready
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
