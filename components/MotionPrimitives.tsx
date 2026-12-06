"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export const GRAND_EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "right" | "none";
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "up"
      ? { opacity: 0, y: 28 }
      : direction === "right"
        ? { opacity: 0, x: 28 }
        : { opacity: 0 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.78,
        delay,
        ease: GRAND_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 6,
  glowColor = "rgba(128, 85, 217, 0.22)",
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);
    setTilt({
      rotateX,
      rotateY,
      spotX: px * 100,
      spotY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1200px" }}
      className="h-full"
    >
      <div
        style={{
          transform: prefersReduced
            ? undefined
            : `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
          transition: tilt.active
            ? "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)"
            : "transform 650ms cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {!prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${tilt.spotX}% ${tilt.spotY}%, ${glowColor}, transparent 65%)`,
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light" | "auto";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  className = "",
  as = "h2",
}: SectionHeaderProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  const HeadingTag = as;

  const kickerColor =
    tone === "light"
      ? "text-[#8055D9]"
      : tone === "auto"
        ? "text-[#D7C3FF] html-light:text-[#8055D9]"
        : "text-[#D7C3FF]";
  const ruleBg = tone === "light" ? "bg-[#8055D9]" : "bg-[#D7C3FF]";
  const titleColor = tone === "light" ? "text-[#32145F]" : "text-[#FFFFFF]";
  const subColor = tone === "light" ? "text-[#32145F]/75" : "text-[#D7C3FF]";

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className={`h-[1px] w-7 ${ruleBg}`} aria-hidden="true" />
        <span className={`type-kicker ${kickerColor}`}>{kicker}</span>
      </div>
      <HeadingTag className={`type-headline ${titleColor} tracking-tight break-words max-w-full`}>
        {title}
      </HeadingTag>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg ${subColor} leading-relaxed max-w-2xl`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
