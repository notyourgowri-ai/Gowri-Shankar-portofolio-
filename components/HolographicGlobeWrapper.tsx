"use client";

import React, { Component, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const HolographicGlobe = dynamic(() => import("./HolographicGlobe"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[430px] sm:h-[490px] lg:h-[560px] rounded-3xl border border-[#D7C3FF]/30 bg-[#000000] flex flex-col items-center justify-center">
      <div className="h-44 w-44 rounded-full border border-[#FFFFFF]/35 animate-pulse flex items-center justify-center">
        <div className="h-28 w-28 rounded-full border border-dashed border-[#FFFFFF]/55" />
      </div>
      <span className="mt-5 type-micro text-[#FFFFFF]">
        DIGITAL EXPLORATION SYSTEM
      </span>
    </div>
  ),
});

function StaticGlobeFallback() {
  return (
    <div className="relative w-full h-[430px] sm:h-[490px] lg:h-[560px] rounded-3xl border border-[#D7C3FF]/30 bg-[#000000] flex flex-col items-center justify-center p-8 text-center">
      <svg
        viewBox="0 0 200 200"
        className="h-56 w-56 text-[#FFFFFF]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="82" strokeOpacity="0.8" />
        <ellipse cx="100" cy="100" rx="82" ry="30" strokeOpacity="0.5" />
        <ellipse cx="100" cy="100" rx="34" ry="82" strokeOpacity="0.5" />
        <ellipse cx="100" cy="100" rx="64" ry="82" strokeOpacity="0.3" />
        <circle cx="62" cy="78" r="3.5" fill="#FFFFFF" />
        <circle cx="136" cy="86" r="3.5" fill="#FFFFFF" />
        <circle cx="108" cy="134" r="3.5" fill="#FFFFFF" />
      </svg>
      <span className="mt-4 type-kicker text-[#FFFFFF]">
        DIGITAL EXPLORATION SYSTEM
      </span>
      <p className="mt-2 text-xs text-[#FFFFFF]/75 max-w-xs">
        WebGL is currently unavailable on this device. Core portfolio content and interactions remain accessible.
      </p>
    </div>
  );
}

interface BoundaryState {
  hasError: boolean;
}

class GlobeErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <StaticGlobeFallback />;
    }
    return this.props.children;
  }
}

export function HolographicGlobeWrapper() {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return <StaticGlobeFallback />;
  }

  return (
    <GlobeErrorBoundary>
      <HolographicGlobe />
    </GlobeErrorBoundary>
  );
}
