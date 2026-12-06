"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Compass,
  LogOut,
  Pause,
  Sparkles,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { AREAS, CRYSTALS, type AreaId } from "@/data/aetherWorld";
import type { NearbyInteractable } from "./PlayerController";
import { GRAND_EASE } from "../MotionPrimitives";

export interface ObjectiveItem {
  id: string;
  label: string;
  progress: string;
  completed: boolean;
}

interface GameHUDProps {
  currentArea: AreaId;
  collectedCount: number;
  totalCrystals: number;
  compassYaw: number;
  nearestCrystalAngle: number | null;
  objectives: ObjectiveItem[];
  nearby: NearbyInteractable;
  toast: { title: string; subtitle: string } | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenPause: () => void;
  onReturnToPortfolio: () => void;
  onTriggerInteract: () => void;
}

export function GameHUD({
  currentArea,
  collectedCount,
  totalCrystals,
  compassYaw,
  nearestCrystalAngle,
  objectives,
  nearby,
  toast,
  soundEnabled,
  onToggleSound,
  onOpenPause,
  onReturnToPortfolio,
  onTriggerInteract,
}: GameHUDProps) {
  const [objectivesOpen, setObjectivesOpen] = useState(true);
  const area = AREAS[currentArea];

  // Convert camera yaw to cardinal direction
  const headingDeg = (((-compassYaw * 180) / Math.PI) % 360 + 360) % 360;
  const cardinals = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const cardinal = cardinals[Math.round(headingDeg / 45) % 8];

  const relativeCrystalDeg =
    nearestCrystalAngle !== null
      ? (((nearestCrystalAngle * 180) / Math.PI - headingDeg) % 360 + 360) % 360
      : null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-3">
        {/* Top-left: Location + Crystal Counter */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="rounded-2xl border border-[#D7C3FF]/40 bg-[#32145F]/80 backdrop-blur-xl px-4 py-2.5 text-[#FFFFFF] shadow-[0_14px_40px_rgba(25,8,55,0.3)]">
            <span className="type-micro text-[#D7C3FF] block">Current Realm</span>
            <p className="font-serif text-lg sm:text-xl leading-tight">{area.name}</p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-4 py-1.5 text-[#FFFFFF]">
            <Sparkles className="h-3.5 w-3.5 text-[#D7C3FF]" />
            <span className="font-mono text-xs font-semibold">
              {collectedCount} / {totalCrystals} Crystals
            </span>
          </div>
        </div>

        {/* Top-center: Minimal Compass */}
        <div className="hidden md:flex items-center gap-3 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/80 backdrop-blur-xl px-5 py-2 text-[#FFFFFF] shadow-[0_14px_40px_rgba(25,8,55,0.28)]">
          <Compass
            className="h-4 w-4 text-[#D7C3FF] transition-transform duration-150"
            style={{ transform: `rotate(${-headingDeg}deg)` }}
          />
          <span className="font-mono text-xs font-semibold tracking-[0.18em]">
            {cardinal} · {Math.round(headingDeg)}°
          </span>
          {relativeCrystalDeg !== null && (
            <span className="inline-flex items-center gap-1 border-l border-[#D7C3FF]/25 pl-3 text-[11px] text-[#D7C3FF]">
              <span
                aria-hidden="true"
                className="inline-block text-[#FFFFFF] transition-transform duration-150"
                style={{ transform: `rotate(${relativeCrystalDeg}deg)` }}
              >
                ↑
              </span>
              Crystal
            </span>
          )}
        </div>

        {/* Top-right: Sound, Pause/Settings, Return to Portfolio */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute game sound" : "Enable game sound"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            aria-label="Open Pause and Settings menu"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-3.5 text-xs uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <button
            type="button"
            onClick={onReturnToPortfolio}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#32145F] hover:bg-[#F3EDFF] transition-colors cursor-pointer shadow-lg"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Return to Portfolio</span>
            <span className="sm:hidden">Exit</span>
          </button>
        </div>
      </div>

      {/* CENTER TOAST NOTIFICATION */}
      <div className="flex flex-col items-center justify-center pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.title}
              initial={{ opacity: 0, y: -14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.35, ease: GRAND_EASE }}
              className="rounded-2xl border border-[#D7C3FF]/60 bg-[#32145F]/90 backdrop-blur-xl px-6 py-3 text-center text-[#FFFFFF] shadow-[0_18px_50px_rgba(25,8,55,0.45)]"
            >
              <span className="type-micro text-[#D7C3FF] block">{toast.subtitle}</span>
              <p className="font-serif text-xl sm:text-2xl mt-0.5">{toast.title}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM BAR */}
      <div className="flex items-end justify-between gap-4">
        {/* Bottom-left: Compact Objectives Tracker (desktop & tablet) */}
        <div className="pointer-events-auto hidden md:block w-72 rounded-2xl border border-[#D7C3FF]/35 bg-[#32145F]/82 backdrop-blur-xl text-[#FFFFFF] overflow-hidden shadow-[0_18px_45px_rgba(25,8,55,0.32)]">
          <button
            type="button"
            onClick={() => setObjectivesOpen((o) => !o)}
            className="w-full flex items-center justify-between px-4 py-2.5 border-b border-[#D7C3FF]/20 text-left cursor-pointer"
          >
            <span className="type-micro text-[#D7C3FF]">Exploration Objectives</span>
            {objectivesOpen ? (
              <ChevronDown className="h-3.5 w-3.5 text-[#D7C3FF]" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 text-[#D7C3FF]" />
            )}
          </button>
          {objectivesOpen && (
            <ul className="p-3.5 space-y-2 text-xs">
              {objectives.map((obj) => (
                <li
                  key={obj.id}
                  className={`flex items-center justify-between gap-2 ${
                    obj.completed ? "text-[#FFFFFF]" : "text-[#F3EDFF]/80"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {obj.completed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D7C3FF] shrink-0" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 text-[#8055D9] shrink-0" />
                    )}
                    <span className={obj.completed ? "line-through opacity-75" : ""}>
                      {obj.label}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-[#D7C3FF] shrink-0">
                    {obj.progress}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bottom-center: Interaction Prompt + Desktop Controls Hint */}
        <div className="mx-auto flex flex-col items-center gap-2.5">
          <AnimatePresence>
            {nearby && (
              <motion.button
                key={nearby.data.id}
                type="button"
                onClick={onTriggerInteract}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="pointer-events-auto hidden md:inline-flex items-center gap-2.5 rounded-full border border-[#FFFFFF]/60 bg-[#8055D9] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] shadow-[0_12px_32px_rgba(50,20,95,0.45)] cursor-pointer hover:bg-[#32145F] transition-colors"
              >
                <span className="rounded-md bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[11px] text-[#32145F]">
                  E
                </span>
                <span>
                  {nearby.kind === "portal"
                    ? `${nearby.data.name} — ${nearby.data.label}`
                    : `Harmonize ${nearby.data.label}`}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <div className="hidden md:flex items-center gap-3 rounded-full border border-[#D7C3FF]/30 bg-[#32145F]/75 backdrop-blur-md px-4 py-1.5 text-[11px] text-[#F3EDFF]/90">
            <span>WASD Move</span>
            <span>·</span>
            <span>Shift Sprint</span>
            <span>·</span>
            <span>Space Jump</span>
            <span>·</span>
            <span>Drag Mouse Look</span>
            <span>·</span>
            <span>E Interact</span>
            <span>·</span>
            <span>Esc Menu</span>
          </div>
        </div>

        {/* Right spacer to keep center balanced */}
        <div className="hidden md:block w-32 text-right">
          <span className="type-micro text-[#32145F]/75 bg-[#FFFFFF]/80 px-3 py-1 rounded-full">
            {CRYSTALS.length - collectedCount} Remaining
          </span>
        </div>
      </div>
    </div>
  );
}
