"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PILLAR_OBSTACLES, WALKABLE_SURFACES } from "@/data/aetherWorld";

function WhiteMarblePillar({
  x,
  y,
  z,
  height = 5.4,
  broken = false,
}: {
  x: number;
  y: number;
  z: number;
  height?: number;
  broken?: boolean;
}) {
  const actualHeight = broken ? height * 0.62 : height;
  return (
    <group position={[x, y, z]}>
      {/* Base plinth */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.5, 1.45]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.55} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, actualHeight * 0.5 + 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.56, actualHeight, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      {/* Purple inlay collar */}
      <mesh position={[0, actualHeight * 0.72, 0]}>
        <cylinderGeometry args={[0.53, 0.53, 0.22, 12]} />
        <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.25} />
      </mesh>
      {!broken && (
        <mesh position={[0, actualHeight + 0.52, 0]} castShadow>
          <boxGeometry args={[1.4, 0.38, 1.4]} />
          <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
        </mesh>
      )}
    </group>
  );
}

function WhiteBlossomTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* White trunk */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.42, 3.4, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
      </mesh>
      {/* Lavender blossom canopies */}
      <mesh position={[0, 4.1, 0]} castShadow>
        <icosahedronGeometry args={[1.75, 1]} />
        <meshStandardMaterial color="#D7C3FF" roughness={0.75} flatShading />
      </mesh>
      <mesh position={[1.05, 3.55, 0.5]} castShadow>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.75} flatShading />
      </mesh>
      <mesh position={[-1.0, 3.45, -0.4]} castShadow>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial color="#8055D9" roughness={0.78} flatShading />
      </mesh>
    </group>
  );
}

function PurpleFlowerPatch({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {[
        [0, 0],
        [0.45, 0.35],
        [-0.4, 0.28],
        [0.18, -0.45],
      ].map(([ox, oz], idx) => (
        <group key={idx} position={[ox, 0, oz]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.44, 6]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#8055D9" : "#D7C3FF"}
              emissive="#8055D9"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CrystalFormation({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.0, 0]} rotation={[0.1, 0.3, 0.12]} castShadow>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#8055D9"
          emissive="#8055D9"
          emissiveIntensity={0.55}
          roughness={0.2}
          metalness={0.15}
        />
      </mesh>
      <mesh position={[0.62, 0.55, 0.32]} rotation={[-0.2, 0.5, -0.3]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#D7C3FF"
          emissive="#8055D9"
          emissiveIntensity={0.45}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[-0.55, 0.45, -0.22]} rotation={[0.25, -0.3, 0.28]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color="#32145F"
          emissive="#8055D9"
          emissiveIntensity={0.35}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function AnimatedWaterfall({
  position,
  paused,
}: {
  position: [number, number, number];
  paused: boolean;
}) {
  const streamRef = useRef<THREE.Mesh>(null);
  const mistRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    if (streamRef.current) {
      streamRef.current.position.y = -7.5 - ((t * 2.2) % 1.2) * 0.25;
      const mat = streamRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = 0.72 + Math.sin(t * 4) * 0.08;
    }
    if (mistRef.current) {
      mistRef.current.rotation.y = t * 0.35;
      mistRef.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.08);
    }
  });

  return (
    <group position={position}>
      {/* Upper spring basin */}
      <mesh position={[-1.4, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 2.8, 0.14, 20]} />
        <meshStandardMaterial
          color="#D7C3FF"
          emissive="#8055D9"
          emissiveIntensity={0.28}
          transparent
          opacity={0.88}
        />
      </mesh>
      {/* Cascading translucent vertical stream */}
      <mesh ref={streamRef} position={[1.2, -7.5, 0]}>
        <boxGeometry args={[0.9, 16, 3.2]} />
        <meshStandardMaterial
          color="#F3EDFF"
          emissive="#D7C3FF"
          emissiveIntensity={0.45}
          transparent
          opacity={0.75}
        />
      </mesh>
      {/* Mist cloud ring */}
      <group ref={mistRef} position={[1.3, -0.6, 0]}>
        <mesh position={[0, 0, 1.1]}>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.65} flatShading />
        </mesh>
        <mesh position={[0, 0, -1.1]}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial color="#F3EDFF" transparent opacity={0.65} flatShading />
        </mesh>
      </group>
    </group>
  );
}

function IslandBody({
  x,
  topY,
  z,
  radius,
  undersideDepth = 7.5,
}: {
  x: number;
  topY: number;
  z: number;
  radius: number;
  undersideDepth?: number;
}) {
  return (
    <group position={[x, topY, z]}>
      {/* Pure White Marble Top Deck */}
      <mesh position={[0, -0.3, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[radius, radius * 0.96, 0.6, 28]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
      </mesh>
      {/* Soft Lavender Trim Ring */}
      <mesh position={[0, -0.65, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.97, radius * 0.9, 0.35, 24]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.55} />
      </mesh>
      {/* Deep Purple Faceted Floating Rock Underside */}
      <mesh position={[0, -undersideDepth * 0.5 - 0.75, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius * 0.88, undersideDepth, 10]} />
        <meshStandardMaterial color="#32145F" roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}

export function FloatingWorldGeometry({
  vaultOpen,
  paused,
}: {
  vaultOpen: boolean;
  paused: boolean;
}) {
  const bridgeAndPlatformSlabs = useMemo(
    () =>
      WALKABLE_SURFACES.filter(
        (s) =>
          s.id !== "arrival-main" &&
          s.id !== "garden-main" &&
          s.id !== "temple-main" &&
          s.id !== "cloud-main"
      ),
    []
  );

  return (
    <group>
      {/* 4 Main Floating Island Bodies */}
      <IslandBody x={0} topY={0} z={0} radius={13.8} undersideDepth={8.5} />
      <IslandBody x={28} topY={2.2} z={-16} radius={12.8} undersideDepth={8.2} />
      <IslandBody x={0} topY={5.0} z={-38} radius={14.8} undersideDepth={9.6} />
      <IslandBody x={-27} topY={7.2} z={-14} radius={12.3} undersideDepth={8.0} />

      {/* Walkable Bridges, Steps, Hidden Ledges & Cloud Spire */}
      {bridgeAndPlatformSlabs.map((slab) => {
        if (slab.kind === "disc") {
          return (
            <group key={slab.id} position={[slab.x, slab.topY, slab.z]}>
              <mesh position={[0, -0.25, 0]} receiveShadow castShadow>
                <cylinderGeometry args={[slab.radius, slab.radius * 0.9, 0.5, 20]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
              </mesh>
              <mesh position={[0, -1.6, 0]} rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[slab.radius * 0.8, 2.4, 7]} />
                <meshStandardMaterial color="#32145F" flatShading roughness={0.85} />
              </mesh>
            </group>
          );
        }
        return (
          <group
            key={slab.id}
            position={[slab.x, slab.topY, slab.z]}
            rotation={[0, slab.rotationY ?? 0, 0]}
          >
            <mesh position={[0, -0.22, 0]} receiveShadow castShadow>
              <boxGeometry args={[slab.halfX * 2, 0.44, slab.halfZ * 2]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.42} />
            </mesh>
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[slab.halfX * 1.9, 0.18, slab.halfZ * 1.9]} />
              <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.22} />
            </mesh>
          </group>
        );
      })}

      {/* AREA 1 DECOR: Arrival Island Marble Rings, Pillars & Tutorial Arch */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[5.5, 6.2, 48]} />
        <meshStandardMaterial color="#D7C3FF" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[10.8, 11.4, 48]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
      </mesh>
      {PILLAR_OBSTACLES.filter((p) => p.id.startsWith("p-arr")).map((p) => (
        <WhiteMarblePillar key={p.id} x={p.x} y={0} z={p.z} height={5.0} />
      ))}
      <CrystalFormation position={[9.5, 0, 4.2]} scale={1.15} />
      <CrystalFormation position={[-9.5, 0, 5.2]} scale={0.95} />

      {/* AREA 2 DECOR: Celestial Garden Trees, Flowers & Animated Waterfall */}
      <WhiteBlossomTree position={[24, 2.2, -11]} scale={1.15} />
      <WhiteBlossomTree position={[33.5, 2.2, -12.5]} scale={1.0} />
      <WhiteBlossomTree position={[29, 2.2, -23]} scale={1.2} />
      <PurpleFlowerPatch position={[25.5, 2.2, -15]} />
      <PurpleFlowerPatch position={[31, 2.2, -18]} />
      <PurpleFlowerPatch position={[22.5, 2.2, -19]} />
      <AnimatedWaterfall position={[39.2, 2.2, -16]} paused={paused} />
      <CrystalFormation position={[34, 2.2, -8.5]} scale={0.9} />

      {/* AREA 3 DECOR: Ancient Temple Colonnade, Broken Ruins & Secret Vault Barrier */}
      {PILLAR_OBSTACLES.filter((p) => p.id.startsWith("p-tem")).map((p, idx) => (
        <WhiteMarblePillar
          key={p.id}
          x={p.x}
          y={5.0}
          z={p.z}
          height={6.6}
          broken={idx === 1}
        />
      ))}
      {/* Temple Architrave Beams */}
      <mesh position={[-8.5, 12.1, -38.5]} castShadow>
        <boxGeometry args={[1.5, 0.85, 10.6]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.45} />
      </mesh>
      {/* Secret Vault Enclosure Framing */}
      <mesh position={[-3.8, 7.3, -49.5]} castShadow>
        <boxGeometry args={[0.9, 4.2, 6.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
      </mesh>
      <mesh position={[3.8, 7.3, -49.5]} castShadow>
        <boxGeometry args={[0.9, 4.2, 6.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
      </mesh>
      <mesh position={[0, 9.6, -49.5]} castShadow>
        <boxGeometry args={[8.6, 0.8, 6.4]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.45} />
      </mesh>
      <mesh position={[0, 7.3, -52.4]} castShadow>
        <boxGeometry args={[8.5, 4.4, 0.7]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
      </mesh>
      {/* Vault Energy Barrier (dissolves when 3 obelisks harmonized) */}
      {!vaultOpen && (
        <mesh position={[0, 7.2, -46.5]}>
          <boxGeometry args={[6.8, 3.8, 0.25]} />
          <meshStandardMaterial
            color="#8055D9"
            emissive="#8055D9"
            emissiveIntensity={0.85}
            transparent
            opacity={0.55}
          />
        </mesh>
      )}
      {/* Hidden Cave Canopy Arch beneath Temple SW rim */}
      <mesh position={[-13.5, 6.0, -27.8]} rotation={[0.15, 0.5, 0]}>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshStandardMaterial color="#32145F" flatShading roughness={0.88} />
      </mesh>

      {/* AREA 4 DECOR: Cloud Kingdom Pavilion & Spire Finial */}
      {PILLAR_OBSTACLES.filter((p) => p.id.startsWith("p-cld")).map((p) => (
        <WhiteMarblePillar key={p.id} x={p.x} y={7.2} z={p.z} height={5.2} />
      ))}
      <CrystalFormation position={[-33.5, 7.2, -16.5]} scale={1.15} />
      <WhiteBlossomTree position={[-22, 7.2, -18]} scale={0.95} />
      {/* Crown Spire Ring */}
      <mesh position={[-33.2, 10.42, -23.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.2, 3.0, 32]} />
        <meshStandardMaterial color="#D7C3FF" />
      </mesh>
    </group>
  );
}
