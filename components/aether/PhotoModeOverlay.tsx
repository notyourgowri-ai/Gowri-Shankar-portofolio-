"use client";

import React, { useState } from "react";
import { Camera, Download, Eye, EyeOff, RotateCcw, RotateCw, Sun, X } from "lucide-react";
import type { PhotoEntry, TimeOfDayPhase, WeatherType } from "@/data/aetherWorld";

export function PhotoModeOverlay({
  filter,
  timeMinutes,
  weather,
  lastPhoto,
  onChangeFilter,
  onSetTimePhase,
  onSetWeather,
  onRotateCamera,
  onCapture,
  onClose,
}: {
  filter: PhotoEntry["filter"];
  timeMinutes: number;
  weather: WeatherType;
  lastPhoto: PhotoEntry | null;
  onChangeFilter: (f: PhotoEntry["filter"]) => void;
  onSetTimePhase: (phase: TimeOfDayPhase) => void;
  onSetWeather: (w: WeatherType) => void;
  onRotateCamera: (dyaw: number, dpitch: number) => void;
  onCapture: (title: string) => void;
  onClose: () => void;
}) {
  const [hideUi, setHideUi] = useState(false);
  const [caption, setCaption] = useState("Aether Horizon");

  if (hideUi) {
    return (
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onCapture(caption.trim() || "Aether Snapshot")}
          className="inline-flex items-center gap-2 rounded-full bg-[#8055D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] shadow-xl cursor-pointer"
        >
          <Camera className="h-4 w-4" /> Shutter
        </button>
        <button
          type="button"
          onClick={() => setHideUi(false)}
          className="rounded-full bg-[#32145F]/85 border border-[#D7C3FF]/50 px-4 py-2.5 text-xs text-[#FFFFFF] cursor-pointer"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-5">
      {/* Top Banner */}
      <div className="pointer-events-auto flex items-center justify-between gap-3">
        <div className="rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/88 backdrop-blur-xl px-5 py-2 text-[#FFFFFF]">
          <span className="font-serif text-lg">Photo Mode · Drag View or Adjust Angle</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHideUi(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/45 bg-[#32145F]/88 px-4 py-2 text-xs text-[#FFFFFF] cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" /> Hide HUD
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#32145F] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" /> Exit Photo Mode
          </button>
        </div>
      </div>

      {/* Bottom Studio Controls */}
      <div className="pointer-events-auto mx-auto w-full max-w-3xl rounded-3xl border border-[#D7C3FF]/45 bg-[#32145F]/90 backdrop-blur-xl p-4 text-[#FFFFFF] space-y-3 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#D7C3FF] mr-1">Filter:</span>
            {(
              [
                { id: "none", label: "Natural" },
                { id: "lavender-dream", label: "Lavender" },
                { id: "twilight-violet", label: "Twilight" },
                { id: "crisp-marble", label: "Marble" },
                { id: "monochrome-noir", label: "Noir" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChangeFilter(f.id)}
                className={`rounded-full px-3 py-1 text-[11px] cursor-pointer ${
                  filter === f.id ? "bg-[#FFFFFF] text-[#32145F] font-semibold" : "bg-[#FFFFFF]/10 text-[#FFFFFF]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onRotateCamera(-0.25, 0)}
              aria-label="Orbit left"
              className="rounded-full bg-[#FFFFFF]/12 p-2 hover:bg-[#8055D9] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onRotateCamera(0.25, 0)}
              aria-label="Orbit right"
              className="rounded-full bg-[#FFFFFF]/12 p-2 hover:bg-[#8055D9] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1">
            <Sun className="h-3.5 w-3.5 text-[#D7C3FF] mr-1" />
            {(["sunrise", "morning", "afternoon", "sunset", "night"] as const).map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => onSetTimePhase(tp)}
                className={`rounded-full px-2.5 py-1 capitalize text-[11px] cursor-pointer ${
                  Math.floor(timeMinutes / 60) >= 20 && tp === "night"
                    ? "bg-[#8055D9]"
                    : "bg-[#FFFFFF]/10 hover:bg-[#8055D9]"
                }`}
              >
                {tp}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {(["clear", "fog", "rain", "snow", "sunset-glow"] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => onSetWeather(w)}
                className={`rounded-full px-2.5 py-1 capitalize text-[11px] cursor-pointer ${
                  weather === w ? "bg-[#FFFFFF] text-[#32145F] font-semibold" : "bg-[#FFFFFF]/10"
                }`}
              >
                {w.replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Photograph title..."
            className="flex-1 rounded-full bg-[#FFFFFF]/12 border border-[#D7C3FF]/35 px-4 py-2 text-xs text-[#FFFFFF] outline-none"
          />
          <button
            type="button"
            onClick={() => onCapture(caption.trim() || "Aether Vista")}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#32145F] hover:bg-[#F3EDFF] cursor-pointer"
          >
            <Camera className="h-4 w-4 text-[#8055D9]" /> Capture Photo
          </button>

          {lastPhoto?.dataUrl && (
            <a
              href={lastPhoto.dataUrl}
              download={`${lastPhoto.title.toLowerCase().replace(/\s+/g, "-")}.png`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/45 px-4 py-2 text-xs text-[#FFFFFF] hover:bg-[#8055D9]"
            >
              <Download className="h-3.5 w-3.5" /> Save PNG
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
