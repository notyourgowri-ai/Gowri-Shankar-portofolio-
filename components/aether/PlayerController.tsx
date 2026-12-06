"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  AREAS,
  CRYSTALS,
  PILLAR_OBSTACLES,
  PORTALS,
  TEMPLE_OBELISKS,
  WALKABLE_SURFACES,
  detectAreaAt,
  type AreaId,
  type ObeliskDefinition,
  type PortalDefinition,
  type SurfaceShape,
} from "@/data/aetherWorld";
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
  | null;

interface PlayerControllerProps {
  paused: boolean;
  vaultOpen: boolean;
  collectedCrystals: Set<string>;
  activatedObelisks: Set<string>;
  inputRef: React.MutableRefObject<InputState>;
  cameraAnglesRef: React.MutableRefObject<CameraAngles>;
  teleportRef: React.MutableRefObject<[number, number, number] | null>;
  interactTriggerRef: React.MutableRefObject<boolean>;
  sensitivity: number;
  onCollectCrystal: (crystalId: string) => void;
  onAreaChange: (areaId: AreaId) => void;
  onNearbyChange: (item: NearbyInteractable) => void;
  onInteract: (item: NonNullable<NearbyInteractable>) => void;
  onCompassUpdate: (yaw: number, nearestCrystalAngle: number | null) => void;
  onFallRespawn: () => void;
}

function isInsideSurface(px: number, pz: number, s: SurfaceShape): boolean {
  if (s.kind === "disc") {
    return Math.hypot(px - s.x, pz - s.z) <= s.radius + 0.16;
  }
  const dx = px - s.x;
  const dz = pz - s.z;
  const angle = -(s.rotationY ?? 0);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const lx = dx * cos - dz * sin;
  const lz = dx * sin + dz * cos;
  return Math.abs(lx) <= s.halfX + 0.18 && Math.abs(lz) <= s.halfZ + 0.18;
}

function findGroundY(px: number, py: number, pz: number): number | null {
  let highest: number | null = null;
  for (const s of WALKABLE_SURFACES) {
    if (isInsideSurface(px, pz, s) && s.topY <= py + 0.68) {
      if (highest === null || s.topY > highest) {
        highest = s.topY;
      }
    }
  }
  return highest;
}

export function PlayerController({
  paused,
  vaultOpen,
  collectedCrystals,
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
}: PlayerControllerProps) {
  const { camera } = useThree();

  const characterGroupRef = useRef<THREE.Group>(null);
  const bodyTiltRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const scarfRef = useRef<THREE.Mesh>(null);

  const posRef = useRef(new THREE.Vector3(...AREAS.arrival.spawnPoint));
  const velRef = useRef(new THREE.Vector3(0, 0, 0));
  const lastSafeRef = useRef(new THREE.Vector3(...AREAS.arrival.spawnPoint));
  const groundedRef = useRef(true);
  const facingYawRef = useRef(Math.PI);
  const animTimeRef = useRef(0);
  const hudTimerRef = useRef(0);
  const lastAreaRef = useRef<AreaId>("arrival");
  const lastNearbyKeyRef = useRef<string>("none");
  const portalCooldownRef = useRef(0);
  const camCurrentPos = useRef(new THREE.Vector3(0, 4.5, 15));
  const camLookTarget = useRef(new THREE.Vector3(0, 1.4, 7.5));

  const tempMove = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    posRef.current.set(...AREAS.arrival.spawnPoint);
    lastSafeRef.current.set(...AREAS.arrival.spawnPoint);
  }, []);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.1);
    if (portalCooldownRef.current > 0) {
      portalCooldownRef.current = Math.max(0, portalCooldownRef.current - dt);
    }

    // Handle pending portal teleport
    if (teleportRef.current) {
      const [tx, ty, tz] = teleportRef.current;
      const arrivalY = ty + 0.35;
      posRef.current.set(tx, arrivalY, tz);
      velRef.current.set(0, 0, 0);
      lastSafeRef.current.set(tx, arrivalY, tz);
      groundedRef.current = false;
      portalCooldownRef.current = 1.6;
      teleportRef.current = null;
      lastAreaRef.current = detectAreaAt(tx, arrivalY, tz);

      const snapPitch = THREE.MathUtils.clamp(cameraAnglesRef.current.pitch, 0.12, 1.05);
      const snapHoriz = Math.cos(snapPitch) * 7.6;
      camCurrentPos.current.set(
        tx + Math.sin(cameraAnglesRef.current.yaw) * snapHoriz,
        arrivalY + 1.65 + Math.sin(snapPitch) * 7.6,
        tz + Math.cos(cameraAnglesRef.current.yaw) * snapHoriz
      );
      camLookTarget.current.set(tx, arrivalY + 1.35, tz);
    }

    const pos = posRef.current;
    const vel = velRef.current;
    const input = inputRef.current;
    const angles = cameraAnglesRef.current;

    if (!paused) {
      // Camera-relative horizontal movement vector
      let moveForward = (input.forward ? 1 : 0) - (input.backward ? 1 : 0) + input.joyY;
      let moveRight = (input.right ? 1 : 0) - (input.left ? 1 : 0) + input.joyX;

      const mag = Math.hypot(moveForward, moveRight);
      if (mag > 1) {
        moveForward /= mag;
        moveRight /= mag;
      }

      const sinYaw = Math.sin(angles.yaw);
      const cosYaw = Math.cos(angles.yaw);
      // Forward vector in XZ from camera yaw: (-sinYaw, -cosYaw)
      const dirX = -sinYaw * moveForward + cosYaw * moveRight;
      const dirZ = -cosYaw * moveForward - sinYaw * moveRight;

      const targetSpeed = input.sprint ? 13.5 : 8.4;
      const targetVx = dirX * targetSpeed;
      const targetVz = dirZ * targetSpeed;

      const accel = groundedRef.current ? 14 : 6.5;
      vel.x = THREE.MathUtils.lerp(vel.x, targetVx, 1 - Math.exp(-accel * dt));
      vel.z = THREE.MathUtils.lerp(vel.z, targetVz, 1 - Math.exp(-accel * dt));

      // Jump
      if (input.jumpRequested && groundedRef.current) {
        vel.y = 11.6;
        groundedRef.current = false;
        aetherSound.playJump();
      }
      input.jumpRequested = false;

      // Gravity
      vel.y -= 26 * dt;

      // Candidate XZ move
      let nextX = pos.x + vel.x * dt;
      let nextZ = pos.z + vel.z * dt;

      // Vault energy barrier collision until 3 obelisks harmonized
      if (!vaultOpen && pos.y >= 4.5 && pos.y <= 9.5) {
        if (Math.abs(nextX) < 3.6 && pos.z > -46.5 && nextZ <= -46.1) {
          nextZ = -46.1;
          vel.z = Math.max(0, vel.z);
        }
      }

      // Soft pillar collision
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

      // Ground check
      const nextY = pos.y + vel.y * dt;
      const groundY = findGroundY(pos.x, pos.y, pos.z);

      if (groundY !== null && nextY <= groundY + 0.02 && vel.y <= 0) {
        pos.y = groundY;
        vel.y = 0;
        groundedRef.current = true;
        lastSafeRef.current.set(pos.x, groundY + 0.4, pos.z);
      } else {
        pos.y = nextY;
        if (groundY === null || pos.y > groundY + 0.15) {
          groundedRef.current = false;
        }
      }

      // Gentle fall recovery
      if (pos.y < -10.5) {
        pos.copy(lastSafeRef.current);
        vel.set(0, 0, 0);
        groundedRef.current = true;
        onFallRespawn();
      }

      // Rotate character smoothly toward movement direction
      const horizSpeed = Math.hypot(vel.x, vel.z);
      if (horizSpeed > 0.35) {
        const targetFace = Math.atan2(vel.x, vel.z);
        let diff = targetFace - facingYawRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        facingYawRef.current += diff * Math.min(1, 12 * dt);
      }

      // Procedural Character Animation
      animTimeRef.current += dt * (horizSpeed > 0.5 ? horizSpeed * 1.15 : 2.2);
      const t = animTimeRef.current;
      const moveRatio = Math.min(1, horizSpeed / 10);

      if (leftLegRef.current && rightLegRef.current && leftArmRef.current && rightArmRef.current) {
        if (!groundedRef.current) {
          leftLegRef.current.rotation.x = 0.35;
          rightLegRef.current.rotation.x = -0.35;
          leftArmRef.current.rotation.x = -0.75;
          rightArmRef.current.rotation.x = -0.75;
        } else {
          const swing = Math.sin(t) * 0.68 * moveRatio;
          leftLegRef.current.rotation.x = swing;
          rightLegRef.current.rotation.x = -swing;
          leftArmRef.current.rotation.x = -swing * 0.78;
          rightArmRef.current.rotation.x = swing * 0.78;
        }
      }

      if (bodyTiltRef.current) {
        const forwardLean = groundedRef.current ? moveRatio * 0.14 : -0.06;
        bodyTiltRef.current.rotation.x = THREE.MathUtils.lerp(
          bodyTiltRef.current.rotation.x,
          forwardLean,
          10 * dt
        );
        bodyTiltRef.current.position.y = groundedRef.current
          ? Math.abs(Math.sin(t)) * 0.06 * moveRatio
          : 0.05;
      }

      if (scarfRef.current) {
        scarfRef.current.rotation.x = 0.25 + moveRatio * 0.65 + Math.sin(t * 1.5) * 0.12;
      }

      // Crystal pickup proximity
      for (const crystal of CRYSTALS) {
        if (collectedCrystals.has(crystal.id)) continue;
        if (crystal.requiresVaultOpen && !vaultOpen) continue;
        const d = Math.hypot(
          pos.x - crystal.position[0],
          pos.y + 0.9 - crystal.position[1],
          pos.z - crystal.position[2]
        );
        if (d < 2.2) {
          onCollectCrystal(crystal.id);
        }
      }

      // Nearby Portal / Obelisk detection + Direct Step-In & E Interact
      let nearby: NearbyInteractable = null;
      let bestNearbyDist = 4.6;

      for (const portal of PORTALS) {
        const d = Math.hypot(
          pos.x - portal.position[0],
          pos.y - portal.position[1],
          pos.z - portal.position[2]
        );
        if (d < 1.65 && portalCooldownRef.current <= 0) {
          portalCooldownRef.current = 1.6;
          onInteract({ kind: "portal", data: portal });
          break;
        }
        if (d < bestNearbyDist) {
          bestNearbyDist = d;
          nearby = { kind: "portal", data: portal };
        }
      }

      for (const ob of TEMPLE_OBELISKS) {
        if (activatedObelisks.has(ob.id)) continue;
        const d = Math.hypot(
          pos.x - ob.position[0],
          pos.y - ob.position[1],
          pos.z - ob.position[2]
        );
        if (d < bestNearbyDist) {
          bestNearbyDist = d;
          nearby = { kind: "obelisk", data: ob };
        }
      }

      const nearbyKey = nearby ? `${nearby.kind}:${nearby.data.id}` : "none";
      if (nearbyKey !== lastNearbyKeyRef.current) {
        lastNearbyKeyRef.current = nearbyKey;
        onNearbyChange(nearby);
      }

      if (interactTriggerRef.current) {
        interactTriggerRef.current = false;
        if (nearby && portalCooldownRef.current <= 0) {
          if (nearby.kind === "portal") portalCooldownRef.current = 1.6;
          onInteract(nearby);
        }
      }

      // Throttled HUD updates (area detection & compass bearing)
      hudTimerRef.current += dt;
      if (hudTimerRef.current > 0.09) {
        hudTimerRef.current = 0;

        const currentArea = detectAreaAt(pos.x, pos.y, pos.z);
        if (currentArea !== lastAreaRef.current) {
          lastAreaRef.current = currentArea;
          onAreaChange(currentArea);
        }

        // Find nearest uncollected crystal bearing for compass marker
        let nearestAngle: number | null = null;
        let minCryDist = Number.POSITIVE_INFINITY;
        for (const c of CRYSTALS) {
          if (collectedCrystals.has(c.id)) continue;
          const dx = c.position[0] - pos.x;
          const dz = c.position[2] - pos.z;
          const d = Math.hypot(dx, dz);
          if (d < minCryDist) {
            minCryDist = d;
            nearestAngle = Math.atan2(dx, -dz);
          }
        }
        onCompassUpdate(angles.yaw, nearestAngle);
      }
    }

    // Apply character world transform
    if (characterGroupRef.current) {
      characterGroupRef.current.position.copy(pos);
      characterGroupRef.current.rotation.y = facingYawRef.current;
    }

    // Smooth Follow Camera
    const dist = 7.6;
    const camPitch = THREE.MathUtils.clamp(angles.pitch, 0.12, 1.05);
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
      <group ref={bodyTiltRef}>
        {/* Ground contact shadow disc */}
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.52, 20]} />
          <meshBasicMaterial color="#32145F" transparent opacity={0.38} />
        </mesh>

        {/* Left & Right Legs */}
        <mesh ref={leftLegRef} position={[-0.18, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.42, 6, 10]} />
          <meshStandardMaterial color="#32145F" roughness={0.6} />
        </mesh>
        <mesh ref={rightLegRef} position={[0.18, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.42, 6, 10]} />
          <meshStandardMaterial color="#32145F" roughness={0.6} />
        </mesh>

        {/* Tunic / Cloak Torso */}
        <mesh position={[0, 1.02, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.42, 0.88, 12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
        </mesh>

        {/* Purple Crystal Core Emblem */}
        <mesh position={[0, 1.12, 0.31]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color="#8055D9"
            emissive="#8055D9"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Flowing Lavender Scarf / Cape */}
        <mesh ref={scarfRef} position={[0, 1.32, -0.26]} rotation={[0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.72, 0.08]} />
          <meshStandardMaterial color="#8055D9" roughness={0.55} />
        </mesh>

        {/* Left & Right Arms */}
        <mesh ref={leftArmRef} position={[-0.38, 1.05, 0]} castShadow>
          <capsuleGeometry args={[0.095, 0.44, 6, 10]} />
          <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
        </mesh>
        <mesh ref={rightArmRef} position={[0.38, 1.05, 0]} castShadow>
          <capsuleGeometry args={[0.095, 0.44, 6, 10]} />
          <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
        </mesh>

        {/* Head & Hood */}
        <mesh position={[0, 1.66, 0]} castShadow>
          <sphereGeometry args={[0.26, 16, 16]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
        </mesh>
        <mesh position={[0, 1.68, -0.05]} castShadow>
          <sphereGeometry args={[0.28, 14, 14]} />
          <meshStandardMaterial color="#D7C3FF" roughness={0.55} />
        </mesh>

        {/* Luminous Halo */}
        <mesh position={[0, 2.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.025, 8, 28]} />
          <meshBasicMaterial color="#D7C3FF" />
        </mesh>
      </group>
    </group>
  );
}
