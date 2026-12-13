"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoverType, setHoverType] = useState<"default" | "pointer" | "3d">("default");
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='3d']")) {
        setHoverType("3d");
      } else if (target.closest("a, button, input, textarea, select, [role='button'], [role='tab']")) {
        setHoverType("pointer");
      } else {
        setHoverType("default");
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  const ringSize = hoverType === "3d" ? 56 : hoverType === "pointer" ? 40 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 200ms ease" }}
    >
      {/* Trailing Outer Ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          width: ringSize,
          height: ringSize,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor:
            hoverType === "3d"
              ? "rgba(255, 255, 255, 0.9)"
              : hoverType === "pointer"
                ? "#8055D9"
                : "rgba(215, 195, 255, 0.75)",
          backgroundColor:
            hoverType === "pointer"
              ? "rgba(128, 85, 217, 0.14)"
              : "rgba(255, 255, 255, 0.02)",
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px] flex items-center justify-center"
      >
        {hoverType === "3d" && (
          <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#FFFFFF]">
            3D
          </span>
        )}
      </motion.div>

      {/* Precision Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#8055D9] ring-1 ring-[#FFFFFF]/80"
      />
    </div>
  );
}
