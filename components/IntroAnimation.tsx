"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const INTRO_SESSION_KEY = "gs_ultra3d_intro_seen_v1";
const GLOBE_FORM_MS = 1400;
const NAME_REVEAL_MS = 2650;
const LIGHT_BLOOM_MS = 4600;
const INTRO_DURATION_MS = 5450;

const NAME_WORDS = ["S.", "GOWRI", "SHANKAR"] as const;
const ROLE_LABELS = [
  "CYBERSECURITY ENTHUSIAST",
  "DEVELOPER",
  "TECHNOLOGY EXPLORER",
] as const;

const GRAND_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LazyIntroGlobeCanvas = dynamic(() => import("./IntroGlobeCanvas"), {
  ssr: false,
  loading: () => null,
});

type ViewportTier = "mobile" | "tablet" | "desktop";

function detectViewportTier(): ViewportTier {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 640) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if ((window as unknown as { __FORCE_DISABLE_WEBGL__?: boolean }).__FORCE_DISABLE_WEBGL__) {
      return false;
    }
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const ext = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class IntroCanvasErrorBoundary extends React.Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function CssFallbackUniverse({
  globeVisible,
  waveActive,
  viewportTier,
}: {
  globeVisible: boolean;
  waveActive: boolean;
  viewportTier: ViewportTier;
}) {
  const particleSeeds = viewportTier === "mobile" ? 14 : 24;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
      data-testid="intro-css-fallback"
      aria-hidden="true"
    >
      {/* Orbital particles converging and swirling around center-upper focal point */}
      <div className="relative -translate-y-[14vh] sm:-translate-y-[12vh] flex items-center justify-center w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px]">
        {/* Soft lavender-purple atmospheric halo */}
        <motion.div
          initial={{ opacity: 0.25, scale: 0.65 }}
          animate={{
            opacity: waveActive ? 0 : 0.72,
            scale: waveActive ? 1.55 : 1,
          }}
          transition={{ duration: waveActive ? 0.8 : 1.6, ease: GRAND_EASE }}
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(128,85,217,0.34) 0%, rgba(215,195,255,0.28) 48%, rgba(255,255,255,0) 76%)",
          }}
        />

        {/* Scene 2 swirling orbital rings */}
        <motion.div
          initial={{ opacity: 0.15, scale: 1.25, rotate: 0 }}
          animate={{
            opacity: waveActive ? 0 : 0.68,
            scale: waveActive ? 1.45 : 1,
            rotate: 360,
          }}
          transition={{
            opacity: { duration: 1.1, ease: GRAND_EASE },
            scale: { duration: 1.4, ease: GRAND_EASE },
            rotate: { duration: 14, repeat: Infinity, ease: "linear" },
          }}
          className="absolute inset-2 rounded-full border border-[#8055D9]/55"
          style={{ borderStyle: "dashed" }}
        />
        <motion.div
          initial={{ opacity: 0.1, scale: 0.85, rotate: 0 }}
          animate={{
            opacity: waveActive ? 0 : 0.65,
            scale: waveActive ? 1.5 : 1.08,
            rotate: -360,
          }}
          transition={{
            opacity: { duration: 1.2, ease: GRAND_EASE },
            scale: { duration: 1.4, ease: GRAND_EASE },
            rotate: { duration: 18, repeat: Infinity, ease: "linear" },
          }}
          className="absolute inset-0 rounded-full border border-[#8055D9]/35"
        />

        {/* Orbiting CSS particles */}
        {Array.from({ length: particleSeeds }).map((_, i) => {
          const angle = (i / particleSeeds) * 360;
          const dist = 96 + (i % 4) * 22;
          const size = i % 3 === 0 ? 6 : 4;
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0.25, scale: 0.5 }}
              animate={{
                opacity: waveActive ? 0 : 0.85,
                scale: waveActive ? 0.2 : 1,
                rotate: [angle, angle + 240],
              }}
              transition={{
                opacity: { duration: 0.8, delay: (i % 5) * 0.06 },
                rotate: { duration: 8 + (i % 5) * 1.8, repeat: Infinity, ease: "linear" },
              }}
              className="absolute left-1/2 top-1/2"
              style={{
                width: `${dist * 2}px`,
                height: `${dist * 2}px`,
                marginLeft: `-${dist}px`,
                marginTop: `-${dist}px`,
              }}
            >
              <span
                className="block rounded-full shadow-sm"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: i % 2 === 0 ? "#8055D9" : "#32145F",
                }}
              />
            </motion.span>
          );
        })}

        {/* Scene 3 Holographic CSS/SVG Globe (White wireframe + Black internal depth) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{
            opacity: waveActive ? 0 : globeVisible ? 1 : 0,
            scale: waveActive ? 1.15 : globeVisible ? 1 : 0.72,
          }}
          transition={{ duration: 0.85, ease: GRAND_EASE }}
          className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full shadow-[0_20px_70px_rgba(50,20,95,0.22)] flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 32% 30%, #1d1a26 0%, #050507 62%, #000000 100%)",
          }}
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full animate-[spin_22s_linear_infinite]"
            fill="none"
          >
            <circle cx="100" cy="100" r="95" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.1" />
            <ellipse cx="100" cy="100" rx="95" ry="34" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" />
            <ellipse cx="100" cy="100" rx="95" ry="68" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="0.85" />
            <ellipse cx="100" cy="100" rx="34" ry="95" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="0.9" />
            <ellipse cx="100" cy="100" rx="68" ry="95" stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="0.85" />
            <line x1="5" y1="100" x2="195" y2="100" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
            <line x1="100" y1="5" x2="100" y2="195" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
            <circle cx="52" cy="64" r="2.8" fill="#FFFFFF" />
            <circle cx="144" cy="74" r="2.8" fill="#FFFFFF" />
            <circle cx="116" cy="136" r="2.8" fill="#FFFFFF" />
            <circle cx="72" cy="124" r="2.4" fill="#D7C3FF" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

export function IntroAnimation() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [runId, setRunId] = useState(0);
  const [globeVisible, setGlobeVisible] = useState(false);
  const [nameVisible, setNameVisible] = useState(false);
  const [waveActive, setWaveActive] = useState(false);
  const [useWebGL, setUseWebGL] = useState(false);
  const [viewportTier, setViewportTier] = useState<ViewportTier>("desktop");
  const elapsedMsRef = useRef<number>(0);
  const canvasReadyRef = useRef<boolean>(false);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts
    }
    setVisible(false);
    setGlobeVisible(false);
    setNameVisible(false);
    setWaveActive(false);
  }, []);

  const beginIntroRun = useCallback(() => {
    const webgl = detectWebGLSupport();
    setViewportTier(detectViewportTier());
    setUseWebGL(webgl);
    canvasReadyRef.current = !webgl;
    elapsedMsRef.current = 0;
    setGlobeVisible(false);
    setNameVisible(false);
    setWaveActive(false);
    setRunId((n) => n + 1);
    setVisible(true);
  }, []);

  // Determine first-visit visibility & subscribe to replay events
  useEffect(() => {
    setViewportTier(detectViewportTier());
    const onResize = () => setViewportTier(detectViewportTier());
    window.addEventListener("resize", onResize);

    if (prefersReduced) {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
      setVisible(false);
    } else {
      let seen = false;
      try {
        seen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      } catch {
        seen = false;
      }
      if (!seen) {
        beginIntroRun();
      }
    }

    const onReplay = () => {
      if (prefersReduced) {
        finishIntro();
        return;
      }
      beginIntroRun();
    };

    window.addEventListener("gs:replay-intro", onReplay);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("gs:replay-intro", onReplay);
    };
  }, [beginIntroRun, finishIntro, prefersReduced]);

  // Frame-clamped timeline clock + Escape key listener (syncs 3D globe & Scene 4 typography cleanly)
  useEffect(() => {
    if (!visible) return;

    let lastTime = performance.now();
    let rafId = 0;
    let globeTriggered = false;
    let nameTriggered = false;
    let bloomTriggered = false;

    // Ensure timeline always starts even if WebGL initialization stalls or blocks
    const readySafetyTimer = window.setTimeout(() => {
      canvasReadyRef.current = true;
    }, 900);

    const tick = (now: number) => {
      if (!canvasReadyRef.current) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(Math.max(0, now - lastTime), 50);
      lastTime = now;

      const elapsed = elapsedMsRef.current + dt;
      elapsedMsRef.current = elapsed;

      if (!globeTriggered && elapsed >= GLOBE_FORM_MS) {
        globeTriggered = true;
        setGlobeVisible(true);
      }

      if (!nameTriggered && elapsed >= NAME_REVEAL_MS) {
        nameTriggered = true;
        setNameVisible(true);
      }

      if (!bloomTriggered && elapsed >= LIGHT_BLOOM_MS) {
        bloomTriggered = true;
        setWaveActive(true);
      }

      if (elapsed >= INTRO_DURATION_MS) {
        finishIntro();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(readySafetyTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, runId, finishIntro]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`intro-overlay-${runId}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: { duration: 0.45, ease: GRAND_EASE },
          }}
          className="fixed inset-0 z-[80] overflow-hidden select-none bg-[#FFFFFF]"
          role="dialog"
          aria-modal="false"
          aria-label="Opening Portfolio Introduction"
          data-testid="portfolio-intro-overlay"
          data-scene={waveActive ? "wave" : nameVisible ? "naming" : "universe"}
        >
          {/* Scene 1: White screen warming smoothly into subtle lavender atmospheric depth */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.15, ease: GRAND_EASE }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(243,237,255,0.92) 0%, rgba(215,195,255,0.32) 38%, rgba(255,255,255,1) 78%)",
            }}
          />

          {/* Soft purple atmospheric ambient glow centered behind globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{
              opacity: waveActive ? 0.15 : [0, 0.45, 0.36],
              scale: waveActive ? 1.65 : [0.7, 1.05, 1],
            }}
            transition={{ duration: 2.2, ease: GRAND_EASE }}
            className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(128,85,217,0.22) 0%, rgba(215,195,255,0.18) 52%, rgba(255,255,255,0) 76%)",
            }}
          />

          {/* Scenes 1–3 & 5: Lazy-loaded 3D Holographic Globe Canvas or CSS/SVG Fallback */}
          <div className="pointer-events-none absolute inset-0">
            {useWebGL ? (
              <IntroCanvasErrorBoundary
                onError={() => {
                  setUseWebGL(false);
                  canvasReadyRef.current = true;
                }}
              >
                <LazyIntroGlobeCanvas
                  elapsedMsRef={elapsedMsRef}
                  viewportTier={viewportTier}
                  onReady={() => {
                    canvasReadyRef.current = true;
                  }}
                  onWebGLError={() => {
                    setUseWebGL(false);
                    canvasReadyRef.current = true;
                  }}
                />
              </IntroCanvasErrorBoundary>
            ) : (
              <CssFallbackUniverse
                globeVisible={globeVisible}
                waveActive={waveActive}
                viewportTier={viewportTier}
              />
            )}
          </div>

          {/* Scene 4: Letter-by-letter typography reveal centered below globe */}
          <motion.div
            animate={{
              opacity: waveActive ? 0 : 1,
              y: waveActive ? -10 : 0,
            }}
            transition={{ duration: 0.55, ease: GRAND_EASE }}
            className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-[16vh] sm:pb-[14vh] md:pb-[13vh] px-5 text-center"
          >
            <h1
              aria-label="S. GOWRI SHANKAR"
              className="font-serif font-medium text-[#32145F] text-[clamp(1.65rem,6.5vw,3.35rem)] tracking-[0.14em] sm:tracking-[0.2em] leading-[1.12] flex flex-wrap items-center justify-center gap-y-1 max-w-full"
            >
              {(() => {
                let globalIdx = 0;
                return NAME_WORDS.map((word, wordIdx) => (
                  <span key={`${runId}-w-${wordIdx}`} className="inline-flex whitespace-nowrap">
                    {Array.from(word).map((char) => {
                      const charIdx = globalIdx++;
                      return (
                        <motion.span
                          key={`${runId}-ch-${charIdx}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={nameVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                          transition={{
                            duration: 0.48,
                            delay: nameVisible ? charIdx * 0.036 : 0,
                            ease: GRAND_EASE,
                          }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                    {wordIdx < NAME_WORDS.length - 1 && (
                      <span className="inline-block w-[0.38em]">{" "}</span>
                    )}
                  </span>
                ));
              })()}
            </h1>

            {/* Subtle lavender-purple accent line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={nameVisible ? { scaleX: 1, opacity: 0.85 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: nameVisible ? 0.48 : 0, ease: GRAND_EASE }}
              className="mt-4 sm:mt-5 h-[1px] w-44 sm:w-64 origin-center"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #8055D9 50%, transparent 100%)",
              }}
            />

            {/* Role subtitles in DM Sans uppercase */}
            <motion.div
              data-testid="intro-roles"
              initial={{ opacity: 0, y: 8 }}
              animate={nameVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.55, delay: nameVisible ? 0.62 : 0, ease: GRAND_EASE }}
              className="mt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-sans text-[10px] sm:text-xs tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#8055D9]"
            >
              {ROLE_LABELS.map((role, rIdx) => (
                <React.Fragment key={role}>
                  {rIdx > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#D7C3FF]"
                    />
                  )}
                  <span>{role}</span>
                </React.Fragment>
              ))}
            </motion.div>
          </motion.div>

          {/* Scene 5: Soft white-purple light expansion transitioning into the homepage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.25 }}
            animate={
              waveActive
                ? { opacity: [0, 0.94, 1], scale: 3.6 }
                : { opacity: 0, scale: 0.25 }
            }
            transition={{ duration: 0.8, ease: GRAND_EASE }}
            className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-20 w-[60vmax] h-[60vmax] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(243,237,255,0.96) 42%, rgba(215,195,255,0.7) 72%, rgba(255,255,255,0) 100%)",
            }}
          />

          {/* Bottom-right Skip Intro button — accessible, stable & non-trapping */}
          <button
            type="button"
            onClick={finishIntro}
            className="fixed bottom-5 right-5 sm:bottom-8 sm:right-10 z-30 min-h-[44px] inline-flex items-center px-5 py-2 rounded-full font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#32145F] bg-[#FFFFFF]/90 hover:bg-[#F3EDFF] border border-[#D7C3FF] hover:border-[#8055D9] shadow-[0_8px_24px_rgba(50,20,95,0.08)] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055D9]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
