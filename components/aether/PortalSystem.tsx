"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ObeliskDefinition, PortalDefinition } from "@/data/aetherWorld";

export function MagicPortal({
  portal,
  activated,
  paused,
}: {
  portal: PortalDefinition;
  activated: boolean;
  paused: boolean;
}) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * (activated ? 1.15 : 0.45);
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * (activated ? 1.5 : 0.65);
    }
  });

  return (
    <group position={portal.position}>
      {/* Marble Base Pad */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[2.3, 2.55, 0.24, 28]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.45} />
      </mesh>

      {/* White Marble Portal Pillars */}
      <mesh position={[-1.95, 2.0, 0]} castShadow>
        <boxGeometry args={[0.45, 3.8, 0.55]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
      </mesh>
      <mesh position={[1.95, 2.0, 0]} castShadow>
        <boxGeometry args={[0.45, 3.8, 0.55]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
      </mesh>

      {/* Deep Purple Portal Vortex Core */}
      <mesh position={[0, 2.15, 0]}>
        <circleGeometry args={[1.55, 32]} />
        <meshBasicMaterial
          color="#32145F"
          side={THREE.DoubleSide}
          transparent
          opacity={activated ? 0.96 : 0.78}
        />
      </mesh>

      {/* Rotating Outer Lavender Ring */}
      <mesh ref={outerRingRef} position={[0, 2.15, 0]}>
        <torusGeometry args={[1.65, 0.075, 12, 48]} />
        <meshStandardMaterial
          color="#D7C3FF"
          emissive="#8055D9"
          emissiveIntensity={activated ? 1.1 : 0.55}
        />
      </mesh>

      {/* Counter-rotating White Inner Ring */}
      <mesh ref={innerRingRef} position={[0, 2.15, 0]}>
        <torusGeometry args={[1.18, 0.04, 10, 40]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
      </mesh>

      <pointLight
        position={[0, 2.2, 0.4]}
        color="#8055D9"
        intensity={activated ? 3.5 : 1.8}
        distance={9}
      />
    </group>
  );
}

export function TempleObelisk({
  obelisk,
  activated,
  paused,
}: {
  obelisk: ObeliskDefinition;
  activated: boolean;
  paused: boolean;
}) {
  const gemRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (paused || !gemRef.current) return;
    const t = clock.getElapsedTime();
    gemRef.current.rotation.y = t * (activated ? 2.2 : 0.7);
    gemRef.current.position.y = 2.65 + Math.sin(t * 2.2) * 0.1;
  });

  return (
    <group position={obelisk.position}>
      {/* Pedestal */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.45, 0.65, 2.0, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
      </mesh>

      {/* Resonance Gem */}
      <mesh ref={gemRef} position={[0, 2.65, 0]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={activated ? "#FFFFFF" : "#8055D9"}
          emissive="#8055D9"
          emissiveIntensity={activated ? 1.4 : 0.4}
        />
      </mesh>

      {/* Resonance Beam when activated */}
      {activated && (
        <mesh position={[0, 6.2, 0]}>
          <cylinderGeometry args={[0.08, 0.2, 7.5, 10]} />
          <meshBasicMaterial color="#D7C3FF" transparent opacity={0.55} />
        </mesh>
      )}
    </group>
  );
}
