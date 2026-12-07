"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CollectibleDefinition } from "@/data/aetherWorld";

export function CrystalCollectible({
  crystal,
  collected,
  locked,
  paused,
  reducedMotion = false,
}: {
  crystal: CollectibleDefinition;
  collected: boolean;
  locked: boolean;
  paused: boolean;
  reducedMotion?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (paused || collected || reducedMotion) return;
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 1.4;
      meshRef.current.position.y = Math.sin(t * 2.4 + crystal.position[0]) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 1.1;
      ringRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 1.5) * 0.2;
    }
  });

  if (collected) return null;

  const isCrystal = crystal.category === "crystal";
  const isFolio =
    crystal.category === "ancient-book" ||
    crystal.category === "historical-doc" ||
    crystal.category === "postcard" ||
    crystal.category === "treasure-map";
  const isFlower = crystal.category === "rare-flower";

  const color = locked
    ? "#D7C3FF"
    : isFlower
    ? "#F3EDFF"
    : isFolio
    ? "#FFFFFF"
    : "#8055D9";

  return (
    <group position={crystal.position}>
      <mesh ref={meshRef} castShadow>
        {isFolio ? (
          <boxGeometry args={[0.56, 0.72, 0.14]} />
        ) : isFlower ? (
          <dodecahedronGeometry args={[0.42, 0]} />
        ) : isCrystal ? (
          <octahedronGeometry args={[0.46, 0]} />
        ) : (
          <icosahedronGeometry args={[0.42, 0]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive="#8055D9"
          emissiveIntensity={locked ? 0.35 : 0.92}
          roughness={0.2}
          metalness={0.2}
          transparent={locked}
          opacity={locked ? 0.55 : 1}
        />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[0.72, 0.025, 8, 28]} />
        <meshBasicMaterial color="#D7C3FF" transparent opacity={locked ? 0.3 : 0.85} />
      </mesh>
    </group>
  );
}
