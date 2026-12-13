"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import type { ProjectShowcaseSpec, ShowcaseHotspot } from "@/data/projectShowcase3d";
import { ProductStudioStage, type CameraTargetState } from "./ProductStudioStage";
import { MobileCyberShieldModel } from "./models/MobileCyberShieldModel";
import {
  SmartElectricalModel,
  type FaultDemoZone,
} from "./models/SmartElectricalModel";
import { ShadowDeviceModel } from "./models/ShadowDeviceModel";

export interface Showcase3DCanvasProps {
  spec: ProjectShowcaseSpec;
  cameraRequest: CameraTargetState;
  autoRotate: boolean;
  paused: boolean;
  exploded: boolean;
  showHotspots: boolean;
  selectedHotspotId: string | null;
  faultZone: FaultDemoZone;
  shadowListening: boolean;
  onSelectHotspot: (spot: ShowcaseHotspot) => void;
  onReady?: () => void;
  onWebGLError?: () => void;
}

export default function Showcase3DCanvas({
  spec,
  cameraRequest,
  autoRotate,
  paused,
  exploded,
  showHotspots,
  selectedHotspotId,
  faultZone,
  shadowListening,
  onSelectHotspot,
  onReady,
  onWebGLError,
}: Showcase3DCanvasProps) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.5]}
      camera={{ position: spec.defaultCameraPos, fov: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        onReady?.();
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onWebGLError?.();
        });
      }}
      className="touch-none"
      style={{ width: "100%", height: "100%" }}
    >
      <ProductStudioStage
        cameraRequest={cameraRequest}
        autoRotate={autoRotate}
        paused={paused}
        hotspots={spec.hotspots}
        selectedHotspotId={selectedHotspotId}
        showHotspots={showHotspots}
        onSelectHotspot={onSelectHotspot}
      />

      {spec.slug === "mobile-cybershield" && (
        <MobileCyberShieldModel
          selectedHotspotId={selectedHotspotId}
          exploded={exploded}
          paused={paused}
        />
      )}

      {spec.slug === "smart-electrical-fault-localization" && (
        <SmartElectricalModel
          selectedHotspotId={selectedHotspotId}
          exploded={exploded}
          paused={paused}
          faultZone={faultZone}
        />
      )}

      {spec.slug === "shadow" && (
        <ShadowDeviceModel
          selectedHotspotId={selectedHotspotId}
          exploded={exploded}
          paused={paused}
          listeningDemo={shadowListening}
        />
      )}
    </Canvas>
  );
}
