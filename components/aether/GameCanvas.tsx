"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  CRYSTALS,
  PORTALS,
  TEMPLE_OBELISKS,
  type AreaId,
} from "@/data/aetherWorld";
import { WorldEnvironment } from "./WorldEnvironment";
import { FloatingWorldGeometry } from "./FloatingIsland";
import { CrystalCollectible } from "./CrystalCollectible";
import { MagicPortal, TempleObelisk } from "./PortalSystem";
import {
  PlayerController,
  type CameraAngles,
  type InputState,
  type NearbyInteractable,
} from "./PlayerController";

interface GameCanvasProps {
  paused: boolean;
  highQuality: boolean;
  vaultOpen: boolean;
  collectedCrystals: Set<string>;
  activatedPortals: Set<string>;
  activatedObelisks: Set<string>;
  inputRef: React.MutableRefObject<InputState>;
  cameraAnglesRef: React.MutableRefObject<CameraAngles>;
  teleportRef: React.MutableRefObject<[number, number, number] | null>;
  interactTriggerRef: React.MutableRefObject<boolean>;
  sensitivity: number;
  onCollectCrystal: (id: string) => void;
  onAreaChange: (id: AreaId) => void;
  onNearbyChange: (item: NearbyInteractable) => void;
  onInteract: (item: NonNullable<NearbyInteractable>) => void;
  onCompassUpdate: (yaw: number, nearestCrystalAngle: number | null) => void;
  onFallRespawn: () => void;
  onCanvasCreated: () => void;
}

export function GameCanvas({
  paused,
  highQuality,
  vaultOpen,
  collectedCrystals,
  activatedPortals,
  activatedObelisks,
  inputRef,
  cameraAnglesRef,
  teleportRef,
  interactTriggerRef,
  sensitivity,
  onCollectCrystal,
  onAreaChange,
  onNearbyChange,
  onInteract,
  onCompassUpdate,
  onFallRespawn,
  onCanvasCreated,
}: GameCanvasProps) {
  return (
    <Canvas
      shadows={highQuality}
      dpr={highQuality ? [1, 1.75] : [1, 1.1]}
      camera={{ position: [0, 4.5, 15], fov: 56, near: 0.2, far: 220 }}
      gl={{
        antialias: highQuality,
        powerPreference: "high-performance",
      }}
      onCreated={() => onCanvasCreated()}
      className="w-full h-full touch-none select-none"
    >
      <WorldEnvironment highQuality={highQuality} paused={paused} />

      <FloatingWorldGeometry vaultOpen={vaultOpen} paused={paused} />

      {CRYSTALS.map((crystal) => (
        <CrystalCollectible
          key={crystal.id}
          crystal={crystal}
          collected={collectedCrystals.has(crystal.id)}
          locked={Boolean(crystal.requiresVaultOpen && !vaultOpen)}
          paused={paused}
        />
      ))}

      {PORTALS.map((portal) => (
        <MagicPortal
          key={portal.id}
          portal={portal}
          activated={activatedPortals.has(portal.id)}
          paused={paused}
        />
      ))}

      {TEMPLE_OBELISKS.map((obelisk) => (
        <TempleObelisk
          key={obelisk.id}
          obelisk={obelisk}
          activated={activatedObelisks.has(obelisk.id)}
          paused={paused}
        />
      ))}

      <PlayerController
        paused={paused}
        vaultOpen={vaultOpen}
        collectedCrystals={collectedCrystals}
        activatedObelisks={activatedObelisks}
        inputRef={inputRef}
        cameraAnglesRef={cameraAnglesRef}
        teleportRef={teleportRef}
        interactTriggerRef={interactTriggerRef}
        sensitivity={sensitivity}
        onCollectCrystal={onCollectCrystal}
        onAreaChange={onAreaChange}
        onNearbyChange={onNearbyChange}
        onInteract={onInteract}
        onCompassUpdate={onCompassUpdate}
        onFallRespawn={onFallRespawn}
      />
    </Canvas>
  );
}
