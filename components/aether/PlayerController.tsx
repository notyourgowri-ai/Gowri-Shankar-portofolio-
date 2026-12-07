"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  COLLECTIBLES,
  DUNGEONS,
  NPCS,
  PILLAR_OBSTACLES,
  PORTALS,
  REGIONS,
  RESOURCE_NODES,
  TEMPLE_OBELISKS,
  VEHICLES,
  WILDLIFE_SPECIES,
  WORLD_EVENTS,
  WORLD_STATIONS,
  detectRegionAt,
  findGroundY,
  getTimePhase,
  type CharacterAppearance,
  type CollectibleDefinition,
  type DungeonDefinition,
  type NpcDefinition,
  type ObeliskDefinition,
  type PortalDefinition,
  type RegionId,
  type ResourceNode,
  type VehicleDefinition,
  type VehicleId,
  type WeatherType,
  type WildlifeDefinition,
  type WorldEventDefinition,
  type WorldStation,
} from "@/data/aetherWorld";
import { CharacterMesh3D, VehicleMesh3D } from "./WorldActors3D";
import { aetherSound } from "./sound";

export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  jumpRequested: boolean;
  joyX: number;
  joyY: number;
}

export interface CameraAngles {
  yaw: number;
  pitch: number;
}

export type NearbyInteractable =
  | { kind: "portal"; data: PortalDefinition }
  | { kind: "obelisk"; data: ObeliskDefinition }
  | { kind: "npc"; data: NpcDefinition }
  | { kind: "station"; data: WorldStation }
  | { kind: "resource"; data: ResourceNode }
  | { kind: "dungeon"; data: DungeonDefinition }
  | { kind: "event"; data: WorldEventDefinition }
  | { kind: "wildlife"; data: WildlifeDefinition }
  | null;

interface PlayerControllerProps {
  paused: boolean;
  vaultOpen: boolean;
  appearance: CharacterAppearance;
  activeVehicleId: VehicleId | null;
  vehicleColor: string;
  collectedIds: Set<string>;
  activatedObelisks: Set<string>;
  gatheredNodes: Set<string>;
  completedEvents: Set<string>;
  timeMinutes: number;
  weather: WeatherType;
  potionBuffs: { swiftUntil: number; featherUntil: number; compassUntil: number };
  inputRef: React.MutableRefObject<InputState>;
  cameraAnglesRef: React.MutableRefObject<CameraAngles>;
  teleportRef: React.MutableRefObject<[number, number, number] | null>;
  interactTriggerRef: React.MutableRefObject<boolean>;
  playerPosRef: React.MutableRefObject<THREE.Vector3>;
  sensitivity: number;
  photoMode: boolean;
  onCollectItem: (item: CollectibleDefinition) => void;
  onRegionChange: (regionId: RegionId) => void;
  onNearbyChange: (item: NearbyInteractable) => void;
  onInteract: (item: NonNullable<NearbyInteractable>) => void;
  onCompassUpdate: (yaw: number, nearestCrystalAngle: number | null, pos: [number, number, number]) => void;
  onFallRespawn: () => void;
}

export function PlayerController({
  paused,
  vaultOpen,
  appearance,
  activeVehicleId,
  vehicleColor,
  collectedIds,
  activatedObelisks,
  gatheredNodes,
  completedEvents,
  timeMinutes,
  weather,
  potionBuffs,
  inputRef,
  cameraAnglesRef,
  teleportRef,
  interactTriggerRef,
  playerPosRef,
  sensitivity,
  photoMode,
  onCollectItem,
  onRegionChange,
  onNearbyChange,
  onInteract,
  onCompassUpdate,
  onFallRespawn,
}: PlayerControllerProps) {
  const { camera } = useThree();

  const characterGroupRef = useRef<THREE.Group>(null);
  const bodyTiltRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const scarfRef = useRef<THREE.Mesh>(null);

  const velRef = useRef(new THREE.Vector3(0, 0, 0));
  const lastSafeRef = useRef(new THREE.Vector3(...REGIONS.celestia.spawnPoint));
  const groundedRef = useRef(true);
  const facingYawRef = useRef(Math.PI);
  const animTimeRef = useRef(0);
  const hudTimerRef = useRef(0);
  const lastRegionRef = useRef<RegionId>("celestia");
  const lastNearbyKeyRef = useRef<string>("none");
  const portalCooldownRef = useRef(0);
  const camCurrentPos = useRef(new THREE.Vector3(0, 4.5, 15));
  const camLookTarget = useRef(new THREE.Vector3(0, 1.4, 7.5));
  const tempMove = useMemo(() => new THREE.Vector3(), []);

  const activeVehicle: VehicleDefinition | null = useMemo(
    () => VEHICLES.find((v) => v.id === activeVehicleId) ?? null,
    [activeVehicleId]
  );

  useEffect(() => {
    playerPosRef.current.set(...REGIONS.celestia.spawnPoint);
    lastSafeRef.current.set(...REGIONS.celestia.spawnPoint);
  }, [playerPosRef]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.1);
    if (portalCooldownRef.current > 0) {
      portalCooldownRef.current = Math.max(0, portalCooldownRef.current - dt);
    }

    const pos = playerPosRef.current;

    if (teleportRef.current) {
      const [tx, ty, tz] = teleportRef.current;
      const arrivalY = ty + 0.35;
      pos.set(tx, arrivalY, tz);
      velRef.current.set(0, 0, 0);
      lastSafeRef.current.set(tx, arrivalY, tz);
      groundedRef.current = false;
      portalCooldownRef.current = 1.6;
      teleportRef.current = null;
      lastRegionRef.current = detectRegionAt(tx, arrivalY, tz);

      const snapPitch = THREE.MathUtils.clamp(cameraAnglesRef.current.pitch, 0.12, 1.05);
      const snapHoriz = Math.cos(snapPitch) * 7.6;
      camCurrentPos.current.set(
        tx + Math.sin(cameraAnglesRef.current.yaw) * snapHoriz,
        arrivalY + 1.65 + Math.sin(snapPitch) * 7.6,
        tz + Math.cos(cameraAnglesRef.current.yaw) * snapHoriz
      );
      camLookTarget.current.set(tx, arrivalY + 1.35, tz);
    }

    const vel = velRef.current;
    const input = inputRef.current;
    const angles = cameraAnglesRef.current;
    const nowMs = Date.now();

    if (!paused && !photoMode) {
      let moveForward = (input.forward ? 1 : 0) - (input.backward ? 1 : 0) + input.joyY;
      let moveRight = (input.right ? 1 : 0) - (input.left ? 1 : 0) + input.joyX;

      const mag = Math.hypot(moveForward, moveRight);
      if (mag > 1) {
        moveForward /= mag;
        moveRight /= mag;
      }

      const sinYaw = Math.sin(angles.yaw);
      const cosYaw = Math.cos(angles.yaw);
      const dirX = -sinYaw * moveForward + cosYaw * moveRight;
      const dirZ = -cosYaw * moveForward - sinYaw * moveRight;

      const swiftMul = potionBuffs.swiftUntil > nowMs ? 1.3 : 1.0;
      const windAirMul =
        activeVehicle?.category === "air" && weather === "windy" ? 1.25 : 1.0;

      const baseWalk = appearance.walkStyle === "mystic-float" ? 9.2 : 8.4;
      const targetSpeed = activeVehicle
        ? activeVehicle.maxSpeed * (input.sprint ? 1.15 : 0.92) * windAirMul
        : (input.sprint ? 13.8 : baseWalk) * swiftMul;

      const accel = activeVehicle ? 7.5 : groundedRef.current ? 14 : 6.5;
      vel.x = THREE.MathUtils.lerp(vel.x, dirX * targetSpeed, 1 - Math.exp(-accel * dt));
      vel.z = THREE.MathUtils.lerp(vel.z, dirZ * targetSpeed, 1 - Math.exp(-accel * dt));

      // Jump or Air Lift
      if (activeVehicle?.category === "air") {
        if (input.jumpRequested) {
          vel.y = 7.8;
          groundedRef.current = false;
        } else {
          // Gentle glide hover instead of rapid fall
          vel.y = THREE.MathUtils.lerp(vel.y, input.sprint ? -0.4 : -1.4, 4 * dt);
        }
      } else {
        if (input.jumpRequested && groundedRef.current) {
          const jumpBoost = potionBuffs.featherUntil > nowMs ? 1.28 : 1.0;
          vel.y = 11.8 * jumpBoost;
          groundedRef.current = false;
          aetherSound.playJump();
        }
        vel.y -= 26 * dt;
      }
      input.jumpRequested = false;

      let nextX = pos.x + vel.x * dt;
      let nextZ = pos.z + vel.z * dt;

      // Ancient Temple vault barrier
      if (!vaultOpen && pos.y >= 4.5 && pos.y <= 9.5) {
        if (Math.abs(nextX) < 3.6 && pos.z > -50.2 && nextZ <= -50.2) {
          nextZ = -50.1;
          vel.z = Math.max(0, vel.z);
        }
      }

      for (const pillar of PILLAR_OBSTACLES) {
        if (pos.y + 1.5 >= pillar.yMin && pos.y <= pillar.yMax) {
          const dx = nextX - pillar.x;
          const dz = nextZ - pillar.z;
          const dist = Math.hypot(dx, dz);
          const minDist = pillar.radius + 0.44;
          if (dist < minDist && dist > 0.0001) {
            const push = (minDist - dist) / dist;
            nextX += dx * push;
            nextZ += dz * push;
          }
        }
      }

      pos.x = nextX;
      pos.z = nextZ;

      const nextY = pos.y + vel.y * dt;
      const groundY = findGroundY(pos.x, pos.y, pos.z);

      if (groundY !== null && nextY <= groundY + 0.04 && vel.y <= 0) {
        pos.y = groundY;
        vel.y = 0;
        groundedRef.current = true;
        lastSafeRef.current.set(pos.x, groundY + 0.4, pos.z);
      } else {
        pos.y = nextY;
        if (groundY === null || pos.y > groundY + 0.2) {
          groundedRef.current = false;
        }
      }

      if (pos.y < -20) {
        pos.copy(lastSafeRef.current);
        vel.set(0, 0, 0);
        groundedRef.current = true;
        onFallRespawn();
      }

      const horizSpeed = Math.hypot(vel.x, vel.z);
      if (horizSpeed > 0.35) {
        const targetFace = Math.atan2(vel.x, vel.z);
        let diff = targetFace - facingYawRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        facingYawRef.current += diff * Math.min(1, 12 * dt);
      }

      // Procedural animation
      animTimeRef.current += dt * (horizSpeed > 0.5 ? horizSpeed * 1.15 : 2.2);
      const t = animTimeRef.current;
      const moveRatio = Math.min(1, horizSpeed / 10);

      if (leftLegRef.current && rightLegRef.current && leftArmRef.current && rightArmRef.current) {
        if (activeVehicle) {
          leftLegRef.current.rotation.x = 0.2;
          rightLegRef.current.rotation.x = 0.2;
          leftArmRef.current.rotation.x = -0.5;
          rightArmRef.current.rotation.x = -0.5;
        } else if (!groundedRef.current) {
          leftLegRef.current.rotation.x = 0.35;
          rightLegRef.current.rotation.x = -0.35;
          leftArmRef.current.rotation.x = -0.75;
          rightArmRef.current.rotation.x = -0.75;
        } else {
          const swingAmp = appearance.walkStyle === "heroic" ? 0.82 : 0.65;
          const swing = Math.sin(t) * swingAmp * moveRatio;
          leftLegRef.current.rotation.x = swing;
          rightLegRef.current.rotation.x = -swing;
          leftArmRef.current.rotation.x = -swing * 0.78;
          rightArmRef.current.rotation.x = swing * 0.78;
        }
      }

      if (bodyTiltRef.current) {
        bodyTiltRef.current.position.y = activeVehicle
          ? 0.45
          : appearance.walkStyle === "mystic-float"
          ? 0.14 + Math.sin(t * 1.5) * 0.08
          : groundedRef.current
          ? Math.abs(Math.sin(t)) * 0.06 * moveRatio
          : 0.05;
      }

      if (scarfRef.current) {
        scarfRef.current.rotation.x = 0.25 + moveRatio * 0.65 + Math.sin(t * 1.5) * 0.12;
      }

      // Collectibles auto-pickup (buffed by Compass Elixir)
      const pickupRadius = potionBuffs.compassUntil > nowMs ? 4.8 : 2.3;
      for (const item of COLLECTIBLES) {
        if (collectedIds.has(item.id)) continue;
        if (item.requiresVaultOpen && !vaultOpen) continue;
        const d = Math.hypot(pos.x - item.position[0], pos.y + 0.9 - item.position[1], pos.z - item.position[2]);
        if (d < pickupRadius) {
          onCollectItem(item);
        }
      }

      // Unified Nearby Interactable detection
      let nearby: NearbyInteractable = null;
      let bestDist = 4.8;

      for (const portal of PORTALS) {
        const d = Math.hypot(pos.x - portal.position[0], pos.y - portal.position[1], pos.z - portal.position[2]);
        if (d < 1.65 && portalCooldownRef.current <= 0) {
          portalCooldownRef.current = 1.6;
          onInteract({ kind: "portal", data: portal });
          break;
        }
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "portal", data: portal };
        }
      }

      for (const ob of TEMPLE_OBELISKS) {
        if (activatedObelisks.has(ob.id)) continue;
        const d = Math.hypot(pos.x - ob.position[0], pos.y - ob.position[1], pos.z - ob.position[2]);
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "obelisk", data: ob };
        }
      }

      const phase = getTimePhase(timeMinutes);
      for (const npc of NPCS) {
        const sched = npc.schedule[phase];
        const nx = npc.position[0] + sched.offset[0];
        const ny = npc.position[1] + sched.offset[1];
        const nz = npc.position[2] + sched.offset[2];
        const d = Math.hypot(pos.x - nx, pos.y - ny, pos.z - nz);
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "npc", data: npc };
        }
      }

      for (const st of WORLD_STATIONS) {
        const d = Math.hypot(pos.x - st.position[0], pos.y - st.position[1], pos.z - st.position[2]);
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "station", data: st };
        }
      }

      for (const res of RESOURCE_NODES) {
        if (gatheredNodes.has(res.id)) continue;
        const d = Math.hypot(pos.x - res.position[0], pos.y - res.position[1], pos.z - res.position[2]);
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "resource", data: res };
        }
      }

      for (const dng of DUNGEONS) {
        const d = Math.hypot(
          pos.x - dng.entrancePosition[0],
          pos.y - dng.entrancePosition[1],
          pos.z - dng.entrancePosition[2]
        );
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "dungeon", data: dng };
        }
      }

      for (const evt of WORLD_EVENTS) {
        if (completedEvents.has(evt.id)) continue;
        const d = Math.hypot(pos.x - evt.position[0], pos.y - evt.position[1], pos.z - evt.position[2]);
        if (d < bestDist) {
          bestDist = d;
          nearby = { kind: "event", data: evt };
        }
      }

      for (const wl of WILDLIFE_SPECIES) {
        const d = Math.hypot(pos.x - wl.position[0], pos.y - wl.position[1], pos.z - wl.position[2]);
        if (d < 6.5 && bestDist > 3.6) {
          bestDist = d;
          nearby = { kind: "wildlife", data: wl };
        }
      }

      const nearbyKey = nearby ? `${nearby.kind}:${nearby.data.id}` : "none";
      if (nearbyKey !== lastNearbyKeyRef.current) {
        lastNearbyKeyRef.current = nearbyKey;
        onNearbyChange(nearby);
      }

      if (interactTriggerRef.current) {
        interactTriggerRef.current = false;
        if (nearby && (nearby.kind !== "portal" || portalCooldownRef.current <= 0)) {
          if (nearby.kind === "portal") portalCooldownRef.current = 1.6;
          onInteract(nearby);
        }
      }

      hudTimerRef.current += dt;
      if (hudTimerRef.current > 0.09) {
        hudTimerRef.current = 0;
        const currentRegion = detectRegionAt(pos.x, pos.y, pos.z);
        if (currentRegion !== lastRegionRef.current) {
          lastRegionRef.current = currentRegion;
          onRegionChange(currentRegion);
        }

        let nearestAngle: number | null = null;
        let minCryDist = Number.POSITIVE_INFINITY;
        for (const c of COLLECTIBLES) {
          if (collectedIds.has(c.id)) continue;
          const dx = c.position[0] - pos.x;
          const dz = c.position[2] - pos.z;
          const d = Math.hypot(dx, dz);
          if (d < minCryDist) {
            minCryDist = d;
            nearestAngle = Math.atan2(dx, -dz);
          }
        }
        onCompassUpdate(angles.yaw, nearestAngle, [pos.x, pos.y, pos.z]);
      }
    }

    if (characterGroupRef.current) {
      characterGroupRef.current.position.copy(pos);
      characterGroupRef.current.rotation.y = facingYawRef.current;
    }

    // Smooth camera (supports Photo Mode free angle & zoom!)
    const dist = photoMode ? 5.8 : activeVehicle?.category === "air" ? 10.5 : 7.8;
    const camPitch = THREE.MathUtils.clamp(angles.pitch, 0.08, 1.1);
    const horizDist = Math.cos(camPitch) * dist;
    const desiredCamX = pos.x + Math.sin(angles.yaw) * horizDist;
    const desiredCamY = pos.y + 1.65 + Math.sin(camPitch) * dist;
    const desiredCamZ = pos.z + Math.cos(angles.yaw) * horizDist;

    tempMove.set(desiredCamX, desiredCamY, desiredCamZ);
    const camLerp = 1 - Math.exp(-(9 + sensitivity * 2) * dt);
    camCurrentPos.current.lerp(tempMove, camLerp);
    camera.position.copy(camCurrentPos.current);

    tempMove.set(pos.x, pos.y + 1.35, pos.z);
    camLookTarget.current.lerp(tempMove, camLerp * 1.15);
    camera.lookAt(camLookTarget.current);
  });

  return (
    <group ref={characterGroupRef}>
      {activeVehicle && <VehicleMesh3D vehicle={activeVehicle} color={vehicleColor} />}
      <group ref={bodyTiltRef}>
        <CharacterMesh3D
          appearance={appearance}
          leftLegRef={leftLegRef}
          rightLegRef={rightLegRef}
          leftArmRef={leftArmRef}
          rightArmRef={rightArmRef}
          scarfRef={scarfRef}
        />
      </group>
    </group>
  );
}
