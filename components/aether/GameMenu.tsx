"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, LogOut, Sparkles, Sliders, Volume2, VolumeX } from "lucide-react";
import { GRAND_EASE } from "../MotionPrimitives";

export function GameLoadingScreen({
  progress,
  sceneReady,
  onStart,
  onExit,
}: {
  progress: number;
  sceneReady: boolean;
  onStart: () => void;
  onExit: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: GRAND_EASE }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#32145F] text-[#FFFFFF] px-6 text-center overflow-hidden"
    >
      {/* Ambient Lavender Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46rem 46rem at 50% 42%, rgba(128, 85, 217, 0.45), transparent 68%)",
        }}
      />

      {/* Animated Floating Purple Crystal Emblem */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-[#D7C3FF]/50 bg-[#FFFFFF]/8 shadow-[0_0_60px_rgba(215,195,255,0.32)]"
      >
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <polygon
            points="32,4 54,28 32,60 10,28"
            fill="#8055D9"
            stroke="#D7C3FF"
            strokeWidth="2"
          />
          <polygon points="32,4 54,28 32,34" fill="#D7C3FF" fillOpacity="0.65" />
          <polygon points="32,34 54,28 32,60" fill="#32145F" fillOpacity="0.55" />
        </svg>
      </motion.div>

      <span className="type-kicker text-[#D7C3FF]">Interactive 3D Open World</span>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold tracking-[0.06em]">
        AETHER WORLD
      </h1>
      <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#F3EDFF]/90">
        &ldquo;An unexplored world awaits.&rdquo;
      </p>

      {/* Smooth Loading Bar */}
      <div className="mt-8 w-full max-w-xs">
        <div className="h-1.5 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#8055D9] via-[#D7C3FF] to-[#FFFFFF]"
            initial={{ width: "12%" }}
            animate={{ width: `${Math.min(100, progress)}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
        <span className="mt-2.5 block font-mono text-[11px] text-[#D7C3FF]">
          {sceneReady ? "Realm Manifested · Ready" : `Loading Floating Islands (${progress}%)`}
        </span>
      </div>

      {/* Start Exploring CTA */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onStart}
          disabled={!sceneReady}
          className="inline-flex items-center gap-2.5 min-h-[48px] px-8 rounded-full bg-[#FFFFFF] text-[#32145F] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F3EDFF] hover:scale-[1.03] active:scale-[0.97] disabled:opacity-60 transition-all cursor-pointer shadow-[0_14px_35px_rgba(0,0,0,0.3)]"
        >
          <Sparkles className="h-4 w-4 text-[#8055D9]" />
          <span>Start Exploring</span>
        </button>

        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-[#D7C3FF]/45 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </motion.div>
  );
}

export function GamePauseMenu({
  soundEnabled,
  highQuality,
  sensitivity,
  onToggleSound,
  onToggleQuality,
  onChangeSensitivity,
  onResume,
  onResetWorld,
  onExit,
}: {
  soundEnabled: boolean;
  highQuality: boolean;
  sensitivity: number;
  onToggleSound: () => void;
  onToggleQuality: () => void;
  onChangeSensitivity: (val: number) => void;
  onResume: () => void;
  onResetWorld: () => void;
  onExit: () => void;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Aether World Pause Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: GRAND_EASE }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/82 backdrop-blur-xl p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3, ease: GRAND_EASE }}
        className="w-full max-w-md rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] p-7 shadow-[0_32px_90px_rgba(20,5,50,0.5)]"
      >
        <div className="flex items-center justify-between border-b border-[#8055D9]/20 pb-4">
          <div>
            <span className="type-micro text-[#8055D9]">Realm Paused</span>
            <h2 className="font-serif text-3xl text-[#32145F]">AETHER WORLD</h2>
          </div>
          <Sliders className="h-5 w-5 text-[#8055D9]" />
        </div>

        {/* Settings */}
        <div className="mt-5 space-y-3.5 text-sm">
          <div className="flex items-center justify-between rounded-2xl bg-[#F3EDFF] px-4 py-3">
            <span className="font-medium">Sound Effects</span>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundEnabled ? "On" : "Muted"}</span>
            </button>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#F3EDFF] px-4 py-3">
            <div>
              <span className="font-medium block">Graphics Preset</span>
              <span className="text-[11px] text-[#32145F]/70">
                {highQuality ? "Real-time shadows & high particles" : "Optimized for battery / mobile"}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleQuality}
              className="rounded-full bg-[#8055D9] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
            >
              {highQuality ? "High" : "Lite"}
            </button>
          </div>

          <div className="rounded-2xl bg-[#F3EDFF] px-4 py-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-medium">Camera Sensitivity</span>
              <span className="font-mono text-xs text-[#8055D9]">{sensitivity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={sensitivity}
              onChange={(e) => onChangeSensitivity(parseFloat(e.target.value))}
              className="w-full accent-[#8055D9]"
            />
          </div>
        </div>

        {/* Controls Reference */}
        <div className="mt-4 rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/50 p-3.5 text-xs text-[#32145F]/80 leading-relaxed">
          <strong className="text-[#32145F]">Controls:</strong> WASD / Arrows to Move · Shift Sprint · Space Jump · Drag Mouse / Touch Camera · E Interact · Esc Pause
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#32145F] text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
          >
            <Play className="h-4 w-4" />
            <span>Resume Exploring</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onResetWorld}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] text-xs font-semibold uppercase tracking-[0.14em] text-[#32145F] hover:bg-[#D7C3FF] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[#32145F]/35 bg-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Exit Game</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
