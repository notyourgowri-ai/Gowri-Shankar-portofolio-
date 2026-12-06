"use client";

import React, { useRef, useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import type { InputState, NearbyInteractable } from "./PlayerController";

export function MobileControls({
  inputRef,
  nearby,
  onTriggerInteract,
}: {
  inputRef: React.MutableRefObject<InputState>;
  nearby: NearbyInteractable;
  onTriggerInteract: () => void;
}) {
  const padRef = useRef<HTMLDivElement>(null);
  const [knobOffset, setKnobOffset] = useState({ x: 0, y: 0 });
  const touchIdRef = useRef<number | null>(null);

  const updateStick = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR && dist > 0) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }

    setKnobOffset({ x: dx, y: dy });
    inputRef.current.joyX = dx / maxR;
    inputRef.current.joyY = -dy / maxR;
    inputRef.current.sprint = dist > maxR * 0.85;
  };

  const resetStick = () => {
    touchIdRef.current = null;
    setKnobOffset({ x: 0, y: 0 });
    inputRef.current.joyX = 0;
    inputRef.current.joyY = 0;
    inputRef.current.sprint = false;
  };

  return (
    <div className="md:hidden pointer-events-none fixed inset-x-0 bottom-5 z-30 flex items-end justify-between px-5">
      {/* Left Virtual Joystick */}
      <div
        ref={padRef}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerMove={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          e.stopPropagation();
          const t = e.changedTouches[0];
          if (!t) return;
          touchIdRef.current = t.identifier;
          updateStick(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          e.stopPropagation();
          const t = Array.from(e.changedTouches).find(
            (item) => item.identifier === touchIdRef.current
          );
          if (t) updateStick(t.clientX, t.clientY);
        }}
        onTouchEnd={(e) => {
          e.stopPropagation();
          resetStick();
        }}
        onTouchCancel={(e) => {
          e.stopPropagation();
          resetStick();
        }}
        aria-label="Movement Joystick"
        className="pointer-events-auto relative h-28 w-28 rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/55 backdrop-blur-md flex items-center justify-center touch-none"
      >
        <div
          style={{
            transform: `translate(${knobOffset.x}px, ${knobOffset.y}px)`,
          }}
          className="h-12 w-12 rounded-full bg-[#FFFFFF] border-2 border-[#8055D9] shadow-[0_6px_20px_rgba(50,20,95,0.45)]"
        />
      </div>

      {/* Right Jump & Interact Buttons */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onPointerMove={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        className="pointer-events-auto flex items-center gap-3"
      >
        {nearby && (
          <button
            type="button"
            onTouchStart={(e) => {
              e.stopPropagation();
              onTriggerInteract();
            }}
            onClick={(e) => {
              e.stopPropagation();
              onTriggerInteract();
            }}
            aria-label="Interact"
            className="flex h-14 px-4 items-center justify-center gap-1.5 rounded-full bg-[#8055D9] border border-[#FFFFFF]/60 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] shadow-lg active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            <span>Interact</span>
          </button>
        )}

        <button
          type="button"
          onTouchStart={(e) => {
            e.stopPropagation();
            inputRef.current.jumpRequested = true;
          }}
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current.jumpRequested = true;
          }}
          aria-label="Jump"
          className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[#D7C3FF]/60 bg-[#32145F]/80 backdrop-blur-md text-[#FFFFFF] shadow-lg active:scale-95"
        >
          <ArrowUp className="h-5 w-5" />
          <span className="text-[9px] uppercase tracking-[0.14em] mt-0.5">Jump</span>
        </button>
      </div>
    </div>
  );
}
