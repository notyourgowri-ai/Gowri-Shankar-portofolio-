"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Box,
  Cpu,
  Eye,
  EyeOff,
  Info,
  Layers,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  projectShowcases3d,
  projectShowcasesList,
  type ProjectShowcaseSpec,
  type ShowcaseHotspot,
} from "@/data/projectShowcase3d";
import { projects } from "@/data/projects";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import { GRAND_EASE } from "../MotionPrimitives";
import type { CameraTargetState } from "./ProductStudioStage";
import type { FaultDemoZone } from "./models/SmartElectricalModel";

const LazyShowcase3DCanvas = dynamic(() => import("./Showcase3DCanvas"), {
  ssr: false,
  loading: () => null,
});

function detectWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    const gl =
      c.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      c.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      c.getContext("experimental-webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class ShowcaseCanvasBoundary extends React.Component<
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

export function ProjectShowcaseOverlay({
  initialSlug,
  onClose,
}: {
  initialSlug: ProjectShowcaseSpec["slug"];
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [activeSlug, setActiveSlug] =
    useState<ProjectShowcaseSpec["slug"]>(initialSlug);

  const spec = projectShowcases3d[activeSlug] ?? projectShowcasesList[0];
  const fallbackProject = projects.find((p) => p.slug === spec.slug) ?? projects[0];

  const [selectedHotspot, setSelectedHotspot] = useState<ShowcaseHotspot>(
    spec.hotspots[0]
  );
  const [cameraRequest, setCameraRequest] = useState<CameraTargetState>({
    cameraPos: spec.defaultCameraPos,
    target: spec.defaultTarget,
    revision: 0,
  });

  const [autoRotate, setAutoRotate] = useState(!prefersReduced);
  const [exploded, setExploded] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [webglReady, setWebglReady] = useState(false);
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  const [faultZone, setFaultZone] = useState<FaultDemoZone>("normal");
  const [shadowListening, setShadowListening] = useState(false);

  useEffect(() => {
    setWebglOk(detectWebGLAvailable());
  }, []);

  // Reset stage state cleanly when switching between the 3 project showcases
  useEffect(() => {
    const nextSpec = projectShowcases3d[activeSlug];
    setSelectedHotspot(nextSpec.hotspots[0]);
    setCameraRequest((prev) => ({
      cameraPos: nextSpec.defaultCameraPos,
      target: nextSpec.defaultTarget,
      revision: prev.revision + 1,
    }));
    setExploded(false);
    setFaultZone("normal");
    setShadowListening(false);
  }, [activeSlug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const releaseScroll = acquireBodyScrollLock();
    window.addEventListener("keydown", onKey);
    return () => {
      releaseScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSelectHotspot = useCallback((spot: ShowcaseHotspot) => {
    setSelectedHotspot(spot);
    if (spot.triggersExploded) {
      setExploded(true);
    }
    setCameraRequest((prev) => ({
      cameraPos: spot.cameraPos,
      target: spot.target,
      revision: prev.revision + 1,
    }));
  }, []);

  const handleResetCamera = useCallback(() => {
    setSelectedHotspot(spec.hotspots[0]);
    setExploded(false);
    setCameraRequest((prev) => ({
      cameraPos: spec.defaultCameraPos,
      target: spec.defaultTarget,
      revision: prev.revision + 1,
    }));
  }, [spec]);

  const cycleFaultDemo = () => {
    setFaultZone((prev) =>
      prev === "normal" ? "room1" : prev === "room1" ? "room2" : "normal"
    );
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${spec.title} 3D Interactive Showcase`}
      data-testid="project-3d-showcase-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: GRAND_EASE }}
      className="fixed inset-0 z-[75] overflow-hidden flex flex-col text-[#32145F]"
      style={{
        background:
          "linear-gradient(155deg, #FFFFFF 0%, #F3EDFF 54%, #EAE0FF 100%)",
      }}
    >
      {/* Top Product Launch Studio Header */}
      <header className="relative z-20 flex items-center justify-between gap-3 border-b border-[#8055D9]/20 bg-[#FFFFFF]/85 backdrop-blur-xl px-4 sm:px-8 py-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-3 py-1 type-micro">
            <Box className="h-3 w-3 text-[#D7C3FF]" />
            3D Product Showcase
          </span>
          <span className="rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] px-2.5 sm:px-3 py-1 type-micro text-[#8055D9]">
            {spec.statusLabel}
          </span>
          <h2 className="font-serif text-lg sm:text-3xl text-[#32145F] tracking-tight truncate">
            {spec.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Project Showcase Switcher */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-[#8055D9]/25 bg-[#F3EDFF] p-1">
            {projectShowcasesList.map((item, idx) => {
              const active = item.slug === spec.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveSlug(item.slug)}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer ${
                    active
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "text-[#32145F]/75 hover:text-[#32145F]"
                  }`}
                >
                  0{idx + 1} · {item.title.split(" ")[0]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D showcase"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/35 bg-[#FFFFFF] hover:bg-[#32145F] hover:text-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#32145F] transition-colors cursor-pointer min-h-[40px]"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </header>

      {/* Main Studio Body (scrollable column on mobile, split-pane studio on lg desktop) */}
      <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* Left/Center 3D Viewport & Controls */}
        <div className="lg:col-span-8 relative flex flex-col shrink-0 lg:shrink lg:h-full border-b lg:border-b-0 lg:border-r border-[#8055D9]/20">
          {/* Disclaimer Overlay Pill */}
          <div className="pointer-events-none absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/25 bg-[#FFFFFF]/88 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] text-[#32145F]/85 shadow-sm max-w-full truncate">
              <Info className="h-3.5 w-3.5 text-[#8055D9] shrink-0" />
              <span className="truncate">{spec.subtitle}</span>
            </span>
          </div>

          {/* 3D Canvas or Fallback Visual */}
          <div className="relative h-[360px] sm:h-[450px] lg:h-auto lg:flex-1 min-h-[320px]">
            {webglOk === null ? (
              <div className="h-full w-full flex flex-col items-center justify-center bg-[#F3EDFF]/80">
                <div className="h-10 w-10 rounded-full border-2 border-[#D7C3FF] border-t-[#8055D9] animate-spin mb-3" />
                <span className="type-micro text-[#32145F]">
                  Initializing Studio View...
                </span>
              </div>
            ) : webglOk ? (
              <ShowcaseCanvasBoundary onError={() => setWebglOk(false)}>
                {!webglReady && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F3EDFF]/80 backdrop-blur-sm">
                    <div className="h-10 w-10 rounded-full border-2 border-[#D7C3FF] border-t-[#8055D9] animate-spin mb-3" />
                    <span className="type-micro text-[#32145F]">
                      Preparing Studio 3D Showcase...
                    </span>
                  </div>
                )}
                <LazyShowcase3DCanvas
                  spec={spec}
                  cameraRequest={cameraRequest}
                  autoRotate={autoRotate}
                  paused={Boolean(prefersReduced)}
                  exploded={exploded}
                  showHotspots={showHotspots}
                  selectedHotspotId={selectedHotspot.id}
                  faultZone={faultZone}
                  shadowListening={shadowListening}
                  onSelectHotspot={handleSelectHotspot}
                  onReady={() => setWebglReady(true)}
                  onWebGLError={() => setWebglOk(false)}
                />
              </ShowcaseCanvasBoundary>
            ) : (
              <div
                data-testid="showcase-webgl-fallback"
                className="relative h-full w-full flex flex-col items-center justify-center p-6 bg-[#F3EDFF]"
              >
                <div className="relative w-full max-w-2xl aspect-[16/10] rounded-2xl overflow-hidden border border-[#8055D9]/25 bg-[#FFFFFF]">
                  <Image
                    src={fallbackProject.image}
                    alt={fallbackProject.imageAlt}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <p className="mt-3 text-xs text-[#32145F]/75">
                  Interactive WebGL is unavailable in this browser context — displaying
                  reference blueprint visual with full hotspot specification inspector.
                </p>
              </div>
            )}
          </div>

          {/* Floating Bottom Studio Control Dock & Hotspot Strip */}
          <div className="relative z-10 border-t border-[#8055D9]/15 bg-[#FFFFFF]/90 backdrop-blur-md px-4 sm:px-6 py-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer ${
                    autoRotate
                      ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                      : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/30"
                  }`}
                >
                  {autoRotate ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                  <span>{autoRotate ? "Pause Orbit" : "Auto-Rotate"}</span>
                </button>

                {spec.supportsExplodedView && (
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer ${
                      exploded
                        ? "bg-[#8055D9] text-[#FFFFFF] border-[#8055D9]"
                        : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/30"
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>{exploded ? "Assemble View" : "Exploded View"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowHotspots((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#32145F] hover:border-[#8055D9] transition-colors cursor-pointer"
                >
                  {showHotspots ? (
                    <Eye className="h-3 w-3 text-[#8055D9]" />
                  ) : (
                    <EyeOff className="h-3 w-3 text-[#8055D9]" />
                  )}
                  <span>Hotspots</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#32145F] hover:border-[#32145F] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3 text-[#8055D9]" />
                  <span>Reset Camera</span>
                </button>
              </div>

              {/* Project-Specific Safe Demo Controls */}
              {spec.slug === "smart-electrical-fault-localization" && (
                <button
                  type="button"
                  onClick={cycleFaultDemo}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] text-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#8055D9] transition-colors cursor-pointer"
                >
                  <Activity className="h-3.5 w-3.5 text-[#D7C3FF]" />
                  <span>
                    Simulated Fault:{" "}
                    {faultZone === "normal"
                      ? "Normal"
                      : faultZone === "room1"
                        ? "Room 1"
                        : "Room 2"}
                  </span>
                </button>
              )}

              {spec.slug === "shadow" && (
                <button
                  type="button"
                  onClick={() => setShadowListening((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer ${
                    shadowListening
                      ? "bg-[#8055D9] text-[#FFFFFF]"
                      : "bg-[#32145F] text-[#FFFFFF] hover:bg-[#8055D9]"
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>
                    {shadowListening ? "State: Listening Demo" : "State: Idle Demo"}
                  </span>
                </button>
              )}
            </div>

            {/* Accessible Keyboard Hotspot Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <span className="type-micro text-[#8055D9] shrink-0 mr-1">
                Hotspots:
              </span>
              {spec.hotspots.map((spot) => {
                const active = selectedHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium cursor-pointer ${
                      active
                        ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                        : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                    }`}
                  >
                    {spot.code} · {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Scrollable Information & Component Specification Panel */}
        <aside className="lg:col-span-4 lg:overflow-y-auto bg-[#FFFFFF]/92 p-5 sm:p-7 space-y-6">
          {/* Active Hotspot Explanation Card */}
          <motion.div
            key={`${spec.slug}-${selectedHotspot.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: GRAND_EASE }}
            className="rounded-2xl bg-[#32145F] text-[#FFFFFF] p-5 shadow-[0_16px_45px_rgba(50,20,95,0.2)] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="type-micro text-[#D7C3FF]">
                Selected Hotspot · {selectedHotspot.code}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#D7C3FF]" />
            </div>
            <h3 className="font-serif text-2xl text-[#FFFFFF]">
              {selectedHotspot.label}
            </h3>
            <span className="block text-xs font-medium text-[#D7C3FF]">
              {selectedHotspot.role}
            </span>
            <p className="text-xs sm:text-sm text-[#F3EDFF]/90 leading-relaxed pt-1">
              {selectedHotspot.description}
            </p>
          </motion.div>

          {/* Conceptual Transparency Disclaimer */}
          <div className="rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF] p-3.5 text-[11px] text-[#32145F]/80 leading-relaxed">
            {spec.modelDisclaimer}
          </div>

          {/* 7-Section Structured Project Information Panel */}
          <div className="space-y-4 text-xs sm:text-sm">
            <div>
              <span className="type-micro text-[#8055D9] block mb-1">
                1. Project Overview
              </span>
              <p className="text-[#32145F]/85 leading-relaxed">{spec.overview}</p>
            </div>

            <div>
              <span className="type-micro text-[#8055D9] block mb-1">
                2. Main Objective
              </span>
              <p className="text-[#32145F]/85 leading-relaxed">{spec.mainObjective}</p>
            </div>

            <div>
              <span className="type-micro text-[#8055D9] block mb-2">
                3. Technologies Used
              </span>
              <div className="flex flex-wrap gap-1.5">
                {spec.technologiesUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/25 px-3 py-1 text-[11px] font-medium text-[#32145F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="type-micro text-[#8055D9] block mb-1.5">
                4. Important Components
              </span>
              <ul className="space-y-1 text-xs text-[#32145F]/85">
                {spec.importantComponents.map((comp) => (
                  <li key={comp} className="flex items-start gap-2">
                    <Cpu className="h-3.5 w-3.5 text-[#8055D9] shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="type-micro text-[#8055D9] block mb-1">
                5. Working Principle
              </span>
              <p className="text-[#32145F]/85 leading-relaxed">
                {spec.workingPrinciple}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F3EDFF] border border-[#8055D9]/20 p-4">
              <span className="type-micro text-[#8055D9] block mb-1">
                6. Development Status
              </span>
              <p className="text-xs text-[#32145F]/85 leading-relaxed">
                {spec.developmentStatus}
              </p>
            </div>

            <div>
              <span className="type-micro text-[#8055D9] block mb-2">
                7. Key Features
              </span>
              <div className="flex flex-wrap gap-1.5">
                {spec.keyFeatures.map((feat) => (
                  <span
                    key={feat}
                    className="rounded-full bg-[#FFFFFF] border border-[#8055D9]/25 px-3 py-1 text-[11px] text-[#32145F]"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#8055D9]/20 flex items-center justify-between gap-3">
            <Link
              href={`/projects/${spec.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8055D9] hover:text-[#32145F] transition-colors"
            >
              <span>Full Written Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
