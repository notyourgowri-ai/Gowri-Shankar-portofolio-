"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CrystalDefinition } from "@/data/aetherWorld";

export function CrystalCollectible({
  crystal,
  collected,
  locked,
  paused,
}: {
  crystal: CrystalDefinition;
  collected: boolean;
  locked: boolean;
  paused: boolean;
}) {
  const crystalRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (paused || collected) return;
    const t = clock.getElapsedTime();
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 1.4;
      crystalRef.current.position.y = Math.sin(t * 2.4 + crystal.position[0]) * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 1.1;
      ringRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 1.5) * 0.2;
    }
  });

  if (collected) return null;

  return (
    <group position={crystal.position}>
      {/* Faceted Purple Crystal */}
      <mesh ref={crystalRef} castShadow>
        <octahedronGeometry args={[0.46, 0]} />
        <meshStandardMaterial
          color={locked ? "#D7C3FF" : "#8055D9"}
          emissive="#8055D9"
          emissiveIntensity={locked ? 0.35 : 0.95}
          roughness={0.18}
          metalness={0.2}
          transparent={locked}
          opacity={locked ? 0.55 : 1}
        />
      </mesh>

      {/* Halo Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.72, 0.025, 10, 36]} />
        <meshBasicMaterial color="#D7C3FF" transparent opacity={locked ? 0.3 : 0.85} />
      </mesh>

      {/* Subtle Local Point Glow */}
      {!locked && <pointLight color="#8055D9" intensity={2.2} distance={6} />}
    </group>
  );
}
