"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import type { ProjectShowcaseSpec } from "@/data/projectShowcase3d";

const LazyProjectShowcaseOverlay = dynamic(
  () => import("./ProjectShowcaseOverlay").then((m) => m.ProjectShowcaseOverlay),
  { ssr: false, loading: () => null }
);

const VALID_SLUGS: ProjectShowcaseSpec["slug"][] = [
  "mobile-cybershield",
  "smart-electrical-fault-localization",
  "shadow",
];

export function Showcase3DModalHost() {
  const [activeSlug, setActiveSlug] =
    useState<ProjectShowcaseSpec["slug"] | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ slug?: string }>;
      const reqSlug = custom.detail?.slug as ProjectShowcaseSpec["slug"] | undefined;
      if (reqSlug && VALID_SLUGS.includes(reqSlug)) {
        setActiveSlug(reqSlug);
      } else {
        setActiveSlug("mobile-cybershield");
      }
    };

    window.addEventListener("gs:open-3d-showcase", onOpen);
    return () => window.removeEventListener("gs:open-3d-showcase", onOpen);
  }, []);

  return (
    <AnimatePresence>
      {activeSlug && (
        <LazyProjectShowcaseOverlay
          key={`showcase-${activeSlug}`}
          initialSlug={activeSlug}
          onClose={() => setActiveSlug(null)}
        />
      )}
    </AnimatePresence>
  );
}
