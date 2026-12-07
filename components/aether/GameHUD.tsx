"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Gamepad2,
  LogOut,
  Map as MapIcon,
  Pause,
  PawPrint,
  ScrollText,
  Sparkles,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  COLLECTIBLES,
  REGIONS,
  SEASON_INFO,
  WEATHER_LABELS,
  formatGameClock,
  type CompanionDefinition,
  type RegionId,
  type SeasonType,
  type VehicleDefinition,
  type WeatherType,
} from "@/data/aetherWorld";
import type { NearbyInteractable } from "./PlayerController";
import { GRAND_EASE } from "../MotionPrimitives";

export interface ObjectiveItem {
  id: string;
  label: string;
  progress: string;
  completed: boolean;
}

export function GameHUD({
  currentRegion,
  collectedCount,
  shards,
  level,
  timeMinutes,
  weather,
  season,
  activeCompanion,
  activeVehicle,
  compassYaw,
  nearestCrystalAngle,
  objectives,
  nearby,
  toast,
  soundEnabled,
  subtitles,
  onToggleSound,
  onOpenPause,
  onOpenModal,
  onOpenPhotoMode,
  onDismountVehicle,
  onReturnToPortfolio,
  onTriggerInteract,
}: {
  currentRegion: RegionId;
  collectedCount: number;
  shards: number;
  level: number;
  timeMinutes: number;
  weather: WeatherType;
  season: SeasonType;
  activeCompanion: CompanionDefinition | null;
  activeVehicle: VehicleDefinition | null;
  compassYaw: number;
  nearestCrystalAngle: number | null;
  objectives: ObjectiveItem[];
  nearby: NearbyInteractable;
  toast: { title: string; subtitle: string } | null;
  soundEnabled: boolean;
  subtitles: boolean;
  onToggleSound: () => void;
  onOpenPause: () => void;
  onOpenModal: (modal: "map" | "quests" | "character" | "pets" | "hub" | "minigames") => void;
  onOpenPhotoMode: () => void;
  onDismountVehicle: () => void;
  onReturnToPortfolio: () => void;
  onTriggerInteract: () => void;
}) {
  const [objectivesOpen, setObjectivesOpen] = useState(true);
  const region = REGIONS[currentRegion];

  const headingDeg = (((-compassYaw * 180) / Math.PI) % 360 + 360) % 360;
  const cardinals = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const cardinal = cardinals[Math.round(headingDeg / 45) % 8];

  const relativeCrystalDeg =
    nearestCrystalAngle !== null
      ? (((nearestCrystalAngle * 180) / Math.PI - headingDeg) % 360 + 360) % 360
      : null;

  const getNearbyLabel = (item: NonNullable<NearbyInteractable>): string => {
    if (item.kind === "portal") return `${item.data.name} — ${item.data.label}`;
    if (item.kind === "obelisk") return `Harmonize ${item.data.label}`;
    if (item.kind === "npc") return `Talk to ${item.data.name}`;
    if (item.kind === "station") return `${item.data.title} · ${item.data.subtitle}`;
    if (item.kind === "resource") return `Harvest ${item.data.label}`;
    if (item.kind === "dungeon") return `Enter ${item.data.name}`;
    if (item.kind === "event") return `Join Event: ${item.data.title}`;
    return `Photograph ${item.data.species}`;
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3.5 sm:p-5">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-2">
        {/* Top-left: Region, Time/Weather/Season, Counters */}
        <div className="pointer-events-auto flex flex-col gap-1.5">
          <div className="rounded-2xl border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-4 py-2 text-[#FFFFFF] shadow-[0_14px_40px_rgba(25,8,55,0.3)]">
            <span className="type-micro text-[#D7C3FF] block">
              {formatGameClock(timeMinutes)} · {WEATHER_LABELS[weather].label} · {SEASON_INFO[season].name.split("·")[0]}
            </span>
            <p className="font-serif text-lg sm:text-xl leading-tight">{region.name}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-3.5 py-1 text-[#FFFFFF]">
              <Sparkles className="h-3.5 w-3.5 text-[#D7C3FF]" />
              <span className="font-mono text-[11px] font-semibold">
                {collectedCount}/{COLLECTIBLES.length} Finds · {shards} Shards · Lv {level}
              </span>
            </div>

            {activeCompanion && (
              <button
                type="button"
                onClick={() => onOpenModal("pets")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/80 px-3 py-1 text-[11px] text-[#F3EDFF] hover:bg-[#8055D9] cursor-pointer"
              >
                <PawPrint className="h-3 w-3 text-[#D7C3FF]" />
                <span>{activeCompanion.defaultName}</span>
              </button>
            )}
          </div>
        </div>

        {/* Top-center: Compass */}
        <div className="hidden lg:flex items-center gap-3 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/80 backdrop-blur-xl px-5 py-2 text-[#FFFFFF]">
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
              Find
            </span>
          )}
        </div>

        {/* Top-right: Game System Shortcuts + Menu + Return to Portfolio */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
          {[
            { modal: "map" as const, Icon: MapIcon, label: "Map" },
            { modal: "quests" as const, Icon: ScrollText, label: "Quests" },
            { modal: "character" as const, Icon: User, label: "Style" },
            { modal: "hub" as const, Icon: Briefcase, label: "Gear" },
            { modal: "minigames" as const, Icon: Gamepad2, label: "Games" },
          ].map(({ modal, Icon, label }) => (
            <button
              key={modal}
              type="button"
              onClick={() => onOpenModal(modal)}
              aria-label={`Open ${label}`}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-2.5 text-[11px] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
            >
              <Icon className="h-3.5 w-3.5 text-[#D7C3FF]" />
              <span className="hidden xl:inline">{label}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={onOpenPhotoMode}
            aria-label="Open Photo Mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute game sound" : "Enable game sound"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            aria-label="Open Pause and Settings menu"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D7C3FF]/40 bg-[#32145F]/82 backdrop-blur-xl px-3 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <button
            type="button"
            onClick={onReturnToPortfolio}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFFFFF] px-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#32145F] hover:bg-[#F3EDFF] cursor-pointer shadow-lg"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Return to Portfolio</span>
            <span className="sm:hidden">Exit</span>
          </button>
        </div>
      </div>

      {/* CENTER TOAST / SUBTITLE NOTIFICATION */}
      <div className="flex flex-col items-center justify-center pointer-events-none">
        <AnimatePresence>
          {toast && (subtitles || !toast.subtitle.includes("·")) && (
            <motion.div
              key={toast.title + toast.subtitle}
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
        <div className="pointer-events-auto hidden md:block w-72 rounded-2xl border border-[#D7C3FF]/35 bg-[#32145F]/82 backdrop-blur-xl text-[#FFFFFF] overflow-hidden shadow-[0_18px_45px_rgba(25,8,55,0.32)]">
          <button
            type="button"
            onClick={() => setObjectivesOpen((o) => !o)}
            className="w-full flex items-center justify-between px-4 py-2 border-b border-[#D7C3FF]/20 text-left cursor-pointer"
          >
            <span className="type-micro text-[#D7C3FF]">Exploration Objectives</span>
            {objectivesOpen ? (
              <ChevronDown className="h-3.5 w-3.5 text-[#D7C3FF]" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 text-[#D7C3FF]" />
            )}
          </button>
          {objectivesOpen && (
            <ul className="p-3 space-y-1.5 text-xs">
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

        {/* Center Interact Prompt & Vehicle Pill */}
        <div className="mx-auto flex flex-col items-center gap-2">
          <AnimatePresence>
            {nearby && (
              <motion.button
                key={nearby.data.id}
                type="button"
                onClick={onTriggerInteract}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="pointer-events-auto hidden md:inline-flex items-center gap-2.5 rounded-full border border-[#FFFFFF]/60 bg-[#8055D9] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] shadow-[0_12px_32px_rgba(50,20,95,0.45)] cursor-pointer hover:bg-[#32145F] transition-colors"
              >
                <span className="rounded-md bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[11px] text-[#32145F]">
                  E
                </span>
                <span>{getNearbyLabel(nearby)}</span>
              </motion.button>
            )}
          </AnimatePresence>

          {activeVehicle && (
            <button
              type="button"
              onClick={onDismountVehicle}
              className="pointer-events-auto rounded-full bg-[#32145F]/90 border border-[#D7C3FF]/50 px-4 py-1 text-[11px] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
            >
              Mounted: {activeVehicle.name} · Click or Press V to Dismount
            </button>
          )}

          <div className="hidden md:flex items-center gap-2.5 rounded-full border border-[#D7C3FF]/30 bg-[#32145F]/75 backdrop-blur-md px-4 py-1.5 text-[11px] text-[#F3EDFF]/90">
            <span>WASD Move</span>
            <span>·</span>
            <span>Shift Sprint</span>
            <span>·</span>
            <span>Space Jump</span>
            <span>·</span>
            <span>E Interact</span>
            <span>·</span>
            <span>M Map · Q Quests · C Style · B Gear</span>
            <span>·</span>
            <span>Esc Menu</span>
          </div>
        </div>

        <div className="hidden md:block w-36 text-right">
          <span className="type-micro text-[#32145F]/80 bg-[#FFFFFF]/85 px-3 py-1 rounded-full">
            {COLLECTIBLES.length - collectedCount} Finds Left
          </span>
        </div>
      </div>
    </div>
  );
}
