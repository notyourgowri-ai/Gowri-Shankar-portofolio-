"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CLOUD_CLUSTERS = [
  { pos: [-45, 16, -55] as [number, number, number], scale: 1.8, speed: 0.35 },
  { pos: [35, 18, -62] as [number, number, number], scale: 2.1, speed: 0.25 },
  { pos: [58, 9, -8] as [number, number, number], scale: 1.6, speed: 0.4 },
  { pos: [-55, 11, 22] as [number, number, number], scale: 1.9, speed: 0.3 },
  { pos: [14, -9, -22] as [number, number, number], scale: 2.4, speed: 0.22 },
  { pos: [-18, -11, 18] as [number, number, number], scale: 2.2, speed: 0.28 },
  { pos: [42, -8, 28] as [number, number, number], scale: 1.9, speed: 0.32 },
  { pos: [-48, 20, -25] as [number, number, number], scale: 1.7, speed: 0.26 },
];

const DISTANT_MOUNTAINS = [
  { pos: [-78, 8, -72] as [number, number, number], scale: [14, 24, 14] as [number, number, number], rot: 0.3 },
  { pos: [74, 12, -78] as [number, number, number], scale: [16, 28, 16] as [number, number, number], rot: 1.1 },
  { pos: [88, -2, 16] as [number, number, number], scale: [13, 20, 13] as [number, number, number], rot: 2.1 },
  { pos: [-84, 5, 24] as [number, number, number], scale: [15, 22, 15] as [number, number, number], rot: 0.8 },
  { pos: [6, 15, -96] as [number, number, number], scale: [20, 32, 18] as [number, number, number], rot: 1.7 },
  { pos: [-22, -6, 76] as [number, number, number], scale: [14, 19, 14] as [number, number, number], rot: 2.6 },
];

function MovingCloud({
  initialPos,
  scale,
  speed,
  paused,
}: {
  initialPos: [number, number, number];
  scale: number;
  speed: number;
  paused: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    const t = clock.getElapsedTime() * speed;
    ref.current.position.x = initialPos[0] + Math.sin(t * 0.25) * 9;
    ref.current.position.y = initialPos[1] + Math.cos(t * 0.35) * 0.7;
  });

  return (
    <group ref={ref} position={initialPos} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} flatShading transparent opacity={0.9} />
      </mesh>
      <mesh position={[2.6, -0.4, 0.4]}>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.95} flatShading transparent opacity={0.86} />
      </mesh>
      <mesh position={[-2.5, -0.5, -0.3]}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial color="#D7C3FF" roughness={0.95} flatShading transparent opacity={0.82} />
      </mesh>
    </group>
  );
}

function DistantMountain({
  pos,
  scale,
  rot,
  paused,
  index,
}: {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: number;
  paused: boolean;
  index: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    ref.current.position.y = pos[1] + Math.sin(clock.getElapsedTime() * 0.35 + index) * 0.85;
  });

  return (
    <group ref={ref} position={pos} rotation={[0, rot, 0]}>
      {/* Upper peak */}
      <mesh position={[0, scale[1] * 0.25, 0]}>
        <coneGeometry args={[scale[0] * 0.75, scale[1] * 0.7, 6]} />
        <meshStandardMaterial color="#D7C3FF" roughness={0.88} flatShading />
      </mesh>
      {/* Floating rocky underside */}
      <mesh position={[0, -scale[1] * 0.28, 0]} rotation={[Math.PI, 0.3, 0]}>
        <coneGeometry args={[scale[0] * 0.72, scale[1] * 0.55, 6]} />
        <meshStandardMaterial color="#32145F" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function SkyParticles({ highQuality, paused }: { highQuality: boolean; paused: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = highQuality ? 260 : 120;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const dist = 6 + ((i * 29) % 52);
      arr[i * 3] = Math.cos(angle) * dist;
      arr[i * 3 + 1] = -6 + ((i * 13) % 24);
      arr[i * 3 + 2] = Math.sin(angle) * dist - 14;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.018;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.4) * 0.45;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        color="#FFFFFF"
        transparent
        opacity={0.78}
        sizeAttenuation
      />
    </points>
  );
}

export function WorldEnvironment({
  highQuality,
  paused,
}: {
  highQuality: boolean;
  paused: boolean;
}) {
  const clouds = highQuality ? CLOUD_CLUSTERS : CLOUD_CLUSTERS.slice(0, 5);

  return (
    <>
      <color attach="background" args={["#E7D9FF"]} />
      <fog attach="fog" args={["#E7D9FF", 38, 128]} />

      {/* Lavender Sky Dome Gradient */}
      <mesh scale={145}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial side={THREE.BackSide} color="#D7C3FF" />
      </mesh>

      {/* Soft Purple & White Atmospheric Lighting */}
      <ambientLight intensity={0.72} color="#F3EDFF" />
      <hemisphereLight args={["#FFFFFF", "#32145F", 0.68]} />
      <directionalLight
        position={[36, 52, 28]}
        intensity={1.55}
        color="#FFFFFF"
        castShadow={highQuality}
        shadow-mapSize-width={highQuality ? 1024 : 512}
        shadow-mapSize-height={highQuality ? 1024 : 512}
        shadow-camera-near={5}
        shadow-camera-far={130}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-30, 18, -42]} intensity={0.55} color="#8055D9" />

      {/* Moving Lavender Clouds */}
      {clouds.map((c, idx) => (
        <MovingCloud
          key={idx}
          initialPos={c.pos}
          scale={c.scale}
          speed={c.speed}
          paused={paused}
        />
      ))}

      {/* Distant Floating Mountains */}
      {DISTANT_MOUNTAINS.map((m, idx) => (
        <DistantMountain
          key={idx}
          pos={m.pos}
          scale={m.scale}
          rot={m.rot}
          paused={paused}
          index={idx}
        />
      ))}

      {/* Subtle Floating Sky Motes */}
      <SkyParticles highQuality={highQuality} paused={paused} />
    </>
  );
}
