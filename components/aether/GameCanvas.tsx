"use client";

import React, { useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  COLLECTIBLES,
  PORTALS,
  TEMPLE_OBELISKS,
  type CharacterAppearance,
  type CollectibleDefinition,
  type CompanionId,
  type OwnedCompanionState,
  type RegionId,
  type SeasonType,
  type VehicleId,
  type WeatherType,
} from "@/data/aetherWorld";
import { WorldEnvironment } from "./WorldEnvironment";
import { FloatingWorldGeometry } from "./FloatingIsland";
import { CrystalCollectible } from "./CrystalCollectible";
import { MagicPortal, TempleObelisk } from "./PortalSystem";
import { CompanionFollower3D, NpcAndWildlifeLayer } from "./WorldActors3D";
import {
  PlayerController,
  type CameraAngles,
  type InputState,
  type NearbyInteractable,
} from "./PlayerController";

function PhotoCaptureBridge({
  captureRequestRef,
}: {
  captureRequestRef: React.MutableRefObject<((dataUrl: string) => void) | null>;
}) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    const id = window.setInterval(() => {
      if (captureRequestRef.current) {
        const cb = captureRequestRef.current;
        captureRequestRef.current = null;
        try {
          gl.render(scene, camera);
          cb(gl.domElement.toDataURL("image/png"));
        } catch {
          cb("");
        }
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [gl, scene, camera, captureRequestRef]);
  return null;
}

interface GameCanvasProps {
  paused: boolean;
  photoMode: boolean;
  highQuality: boolean;
  resolutionScale: number;
  reducedVisualEffects: boolean;
  reducedMotion: boolean;
  vaultOpen: boolean;
  currentRegion: RegionId;
  playerPosition: [number, number, number];
  timeMinutes: number;
  weather: WeatherType;
  season: SeasonType;
  appearance: CharacterAppearance;
  activeCompanionId: CompanionId | null;
  activeCompanionState?: OwnedCompanionState;
  petPlayPulseTime: number;
  activeVehicleId: VehicleId | null;
  vehicleColor: string;
  collectedIds: Set<string>;
  activatedPortals: Set<string>;
  activatedObelisks: Set<string>;
  gatheredNodes: Set<string>;
  completedEvents: Set<string>;
  activeQuests: Set<string>;
  potionBuffs: { swiftUntil: number; featherUntil: number; compassUntil: number };
  inputRef: React.MutableRefObject<InputState>;
  cameraAnglesRef: React.MutableRefObject<CameraAngles>;
  teleportRef: React.MutableRefObject<[number, number, number] | null>;
  interactTriggerRef: React.MutableRefObject<boolean>;
  captureRequestRef: React.MutableRefObject<((dataUrl: string) => void) | null>;
  sensitivity: number;
  onCollectItem: (item: CollectibleDefinition) => void;
  onRegionChange: (id: RegionId) => void;
  onNearbyChange: (item: NearbyInteractable) => void;
  onInteract: (item: NonNullable<NearbyInteractable>) => void;
  onCompassUpdate: (yaw: number, nearestCrystalAngle: number | null, pos: [number, number, number]) => void;
  onFallRespawn: () => void;
  onCanvasCreated: () => void;
}

export function GameCanvas({
  paused,
  photoMode,
  highQuality,
  resolutionScale,
  reducedVisualEffects,
  reducedMotion,
  vaultOpen,
  currentRegion,
  playerPosition,
  timeMinutes,
  weather,
  season,
  appearance,
  activeCompanionId,
  activeCompanionState,
  petPlayPulseTime,
  activeVehicleId,
  vehicleColor,
  collectedIds,
  activatedPortals,
  activatedObelisks,
  gatheredNodes,
  completedEvents,
  activeQuests,
  potionBuffs,
  inputRef,
  cameraAnglesRef,
  teleportRef,
  interactTriggerRef,
  captureRequestRef,
  sensitivity,
  onCollectItem,
  onRegionChange,
  onNearbyChange,
  onInteract,
  onCompassUpdate,
  onFallRespawn,
  onCanvasCreated,
}: GameCanvasProps) {
  const playerPosRef = useRef(new THREE.Vector3(...playerPosition));

  return (
    <Canvas
      shadows={highQuality}
      dpr={highQuality ? [1, Math.min(1.8, 1.4 * resolutionScale)] : [0.85, 1.1]}
      camera={{ position: [0, 4.5, 15], fov: 56, near: 0.2, far: 380 }}
      gl={{
        antialias: highQuality,
        powerPreference: "high-performance",
      }}
      onCreated={() => onCanvasCreated()}
      className="w-full h-full touch-none select-none"
    >
      <PhotoCaptureBridge captureRequestRef={captureRequestRef} />

      <WorldEnvironment
        highQuality={highQuality}
        paused={paused}
        timeMinutes={timeMinutes}
        weather={weather}
        season={season}
        currentRegion={currentRegion}
        reducedVisualEffects={reducedVisualEffects}
      />

      <FloatingWorldGeometry
        vaultOpen={vaultOpen}
        paused={paused}
        currentRegion={currentRegion}
        playerPosition={playerPosition}
        season={season}
        activeEventIds={completedEvents}
        gatheredNodes={gatheredNodes}
      />

      {COLLECTIBLES.map((item) => (
        <CrystalCollectible
          key={item.id}
          crystal={item}
          collected={collectedIds.has(item.id)}
          locked={Boolean(item.requiresVaultOpen && !vaultOpen)}
          paused={paused}
          reducedMotion={reducedMotion}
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

      <NpcAndWildlifeLayer
        currentRegion={currentRegion}
        playerPosition={playerPosition}
        timeMinutes={timeMinutes}
        paused={paused}
        activeQuests={activeQuests}
      />

      <CompanionFollower3D
        companionId={activeCompanionId}
        companionState={activeCompanionState}
        targetPosition={playerPosRef}
        paused={paused}
        playPulseTime={petPlayPulseTime}
      />

      <PlayerController
        paused={paused}
        vaultOpen={vaultOpen}
        appearance={appearance}
        activeVehicleId={activeVehicleId}
        vehicleColor={vehicleColor}
        collectedIds={collectedIds}
        activatedObelisks={activatedObelisks}
        gatheredNodes={gatheredNodes}
        completedEvents={completedEvents}
        timeMinutes={timeMinutes}
        weather={weather}
        potionBuffs={potionBuffs}
        inputRef={inputRef}
        cameraAnglesRef={cameraAnglesRef}
        teleportRef={teleportRef}
        interactTriggerRef={interactTriggerRef}
        playerPosRef={playerPosRef}
        sensitivity={sensitivity}
        photoMode={photoMode}
        onCollectItem={onCollectItem}
        onRegionChange={onRegionChange}
        onNearbyChange={onNearbyChange}
        onInteract={onInteract}
        onCompassUpdate={onCompassUpdate}
        onFallRespawn={onFallRespawn}
      />
    </Canvas>
  );
}
