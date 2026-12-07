"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getAtmospherePalette,
  type RegionId,
  type SeasonType,
  type WeatherType,
} from "@/data/aetherWorld";

const HORIZON_CLOUDS = [
  { pos: [-75, 22, -95] as [number, number, number], scale: 2.6, speed: 0.28 },
  { pos: [65, 24, -105] as [number, number, number], scale: 2.9, speed: 0.22 },
  { pos: [120, 14, 15] as [number, number, number], scale: 2.5, speed: 0.34 },
  { pos: [-115, 16, 28] as [number, number, number], scale: 2.7, speed: 0.26 },
  { pos: [20, -10, -35] as [number, number, number], scale: 2.6, speed: 0.2 },
  { pos: [-26, -12, 34] as [number, number, number], scale: 2.4, speed: 0.25 },
  { pos: [78, -9, 76] as [number, number, number], scale: 2.5, speed: 0.3 },
  { pos: [-80, 26, -32] as [number, number, number], scale: 2.3, speed: 0.24 },
  { pos: [0, 28, -148] as [number, number, number], scale: 3.1, speed: 0.18 },
  { pos: [0, 16, 138] as [number, number, number], scale: 2.8, speed: 0.24 },
];

const DISTANT_MOUNTAINS = [
  { pos: [-148, 12, -135] as [number, number, number], scale: [22, 36, 22] as [number, number, number], rot: 0.3 },
  { pos: [142, 16, -130] as [number, number, number], scale: [24, 42, 24] as [number, number, number], rot: 1.1 },
  { pos: [165, 0, 25] as [number, number, number], scale: [20, 32, 20] as [number, number, number], rot: 2.1 },
  { pos: [-158, 8, 45] as [number, number, number], scale: [22, 34, 22] as [number, number, number], rot: 0.8 },
  { pos: [18, 22, -172] as [number, number, number], scale: [28, 46, 26] as [number, number, number], rot: 1.7 },
  { pos: [-35, -4, 162] as [number, number, number], scale: [22, 30, 22] as [number, number, number], rot: 2.6 },
  { pos: [152, 2, 124] as [number, number, number], scale: [20, 32, 20] as [number, number, number], rot: 0.4 },
];

function MovingCloud({
  initialPos,
  scale,
  speed,
  paused,
  tint,
}: {
  initialPos: [number, number, number];
  scale: number;
  speed: number;
  paused: boolean;
  tint: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    const t = clock.getElapsedTime() * speed;
    ref.current.position.x = initialPos[0] + Math.sin(t * 0.2) * 14;
    ref.current.position.y = initialPos[1] + Math.cos(t * 0.32) * 0.85;
  });

  return (
    <group ref={ref} position={initialPos} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} flatShading transparent opacity={0.86} />
      </mesh>
      <mesh position={[2.6, -0.4, 0.4]}>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.95} flatShading transparent opacity={0.82} />
      </mesh>
      <mesh position={[-2.5, -0.5, -0.3]}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial color={tint} roughness={0.95} flatShading transparent opacity={0.78} />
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
  peakColor,
}: {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: number;
  paused: boolean;
  index: number;
  peakColor: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    ref.current.position.y = pos[1] + Math.sin(clock.getElapsedTime() * 0.3 + index) * 0.8;
  });

  return (
    <group ref={ref} position={pos} rotation={[0, rot, 0]}>
      <mesh position={[0, scale[1] * 0.25, 0]}>
        <coneGeometry args={[scale[0] * 0.75, scale[1] * 0.7, 6]} />
        <meshStandardMaterial color={peakColor} roughness={0.88} flatShading />
      </mesh>
      <mesh position={[0, -scale[1] * 0.28, 0]} rotation={[Math.PI, 0.3, 0]}>
        <coneGeometry args={[scale[0] * 0.72, scale[1] * 0.55, 6]} />
        <meshStandardMaterial color="#32145F" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function AtmosphereParticles({
  highQuality,
  paused,
  weather,
  season,
  starOpacity,
  reducedEffects,
}: {
  highQuality: boolean;
  paused: boolean;
  weather: WeatherType;
  season: SeasonType;
  starOpacity: number;
  reducedEffects: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const precipRef = useRef<THREE.Points>(null);

  const count = highQuality ? 260 : 120;
  const precipCount = reducedEffects ? 0 : highQuality ? 240 : 100;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const dist = 10 + ((i * 37) % 130);
      arr[i * 3] = Math.cos(angle) * dist;
      arr[i * 3 + 1] = -8 + ((i * 19) % 44);
      arr[i * 3 + 2] = Math.sin(angle) * dist - 12;
    }
    return arr;
  }, [count]);

  const precipPositions = useMemo(() => {
    const arr = new Float32Array(Math.max(1, precipCount) * 3);
    for (let i = 0; i < precipCount; i++) {
      arr[i * 3] = ((i * 53) % 160) - 80;
      arr[i * 3 + 1] = (i * 17) % 34;
      arr[i * 3 + 2] = ((i * 71) % 160) - 80;
    }
    return arr;
  }, [precipCount]);

  useFrame(({ clock }, rawDelta) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    const dt = Math.min(rawDelta, 0.08);
    if (ref.current) {
      ref.current.rotation.y = t * 0.015;
    }
    if (precipRef.current && precipCount > 0) {
      const fallSpeed =
        weather === "rain" || weather === "heavy-rain" || weather === "thunderstorm"
          ? 22
          : weather === "snow" || season === "winter"
          ? 3.8
          : weather === "windy"
          ? 1.5
          : 2.0;
      const driftX = weather === "windy" || weather === "thunderstorm" ? 8 : 0.8;
      const attr = precipRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < precipCount; i++) {
        let x = attr.getX(i) + driftX * dt;
        let y = attr.getY(i) - fallSpeed * dt;
        if (y < -6) y = 28;
        if (x > 80) x = -80;
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    }
  });

  const showPrecip =
    precipCount > 0 &&
    (weather === "rain" ||
      weather === "heavy-rain" ||
      weather === "thunderstorm" ||
      weather === "snow" ||
      weather === "windy" ||
      season === "spring" ||
      season === "winter");

  const particleColor =
    weather === "snow" || season === "winter"
      ? "#FFFFFF"
      : season === "spring"
      ? "#D7C3FF"
      : "#F3EDFF";

  return (
    <>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={starOpacity > 0.4 ? 0.34 : 0.2}
          color="#FFFFFF"
          transparent
          opacity={Math.max(0.65, starOpacity)}
          sizeAttenuation
        />
      </points>

      {showPrecip && (
        <points ref={precipRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[precipPositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={weather === "rain" || weather === "heavy-rain" || weather === "thunderstorm" ? 0.24 : 0.32}
            color={particleColor}
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>
      )}
    </>
  );
}

export function WorldEnvironment({
  highQuality,
  paused,
  timeMinutes,
  weather,
  season,
  currentRegion,
  reducedVisualEffects,
}: {
  highQuality: boolean;
  paused: boolean;
  timeMinutes: number;
  weather: WeatherType;
  season: SeasonType;
  currentRegion: RegionId;
  reducedVisualEffects: boolean;
}) {
  const palette = useMemo(
    () => getAtmospherePalette(timeMinutes, weather, season, currentRegion),
    [timeMinutes, weather, season, currentRegion]
  );

  const lightningRef = useRef<THREE.DirectionalLight>(null);

  useFrame(({ clock }) => {
    if (paused || !lightningRef.current) return;
    if (weather === "thunderstorm" && !reducedVisualEffects) {
      const pulse = Math.sin(clock.getElapsedTime() * 1.9) * Math.sin(clock.getElapsedTime() * 7.3);
      lightningRef.current.intensity = pulse > 0.94 ? 2.4 : 0;
    } else {
      lightningRef.current.intensity = 0;
    }
  });

  const clouds = highQuality ? HORIZON_CLOUDS : HORIZON_CLOUDS.slice(0, 6);
  const peakColor = season === "winter" ? "#FFFFFF" : palette.phase === "night" ? "#5A38A3" : "#D7C3FF";

  return (
    <>
      <color attach="background" args={[palette.skyColor]} />
      <fog attach="fog" args={[palette.fogColor, palette.fogNear, palette.fogFar]} />

      {/* Sky Dome */}
      <mesh scale={260}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial side={THREE.BackSide} color={palette.skyColor} />
      </mesh>

      {/* Sun or Moon Celestial Disc */}
      <mesh position={palette.sunPosition}>
        <sphereGeometry args={[palette.phase === "night" ? 4.2 : 5.6, 20, 20]} />
        <meshBasicMaterial color={palette.phase === "night" ? "#F3EDFF" : "#FFFFFF"} />
      </mesh>

      <ambientLight intensity={palette.ambientIntensity} color={palette.ambientColor} />
      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, 0.7]} />
      <directionalLight
        position={palette.sunPosition}
        intensity={palette.sunIntensity}
        color={palette.sunColor}
        castShadow={highQuality}
        shadow-mapSize-width={highQuality ? 1024 : 512}
        shadow-mapSize-height={highQuality ? 1024 : 512}
        shadow-camera-near={5}
        shadow-camera-far={160}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-40, 24, -50]} intensity={0.48} color="#8055D9" />
      <directionalLight ref={lightningRef} position={[12, 80, -20]} intensity={0} color="#F3EDFF" />

      {clouds.map((c, idx) => (
        <MovingCloud
          key={idx}
          initialPos={c.pos}
          scale={c.scale}
          speed={c.speed}
          paused={paused}
          tint={palette.phase === "night" ? "#6842BA" : "#D7C3FF"}
        />
      ))}

      {DISTANT_MOUNTAINS.map((m, idx) => (
        <DistantMountain
          key={idx}
          pos={m.pos}
          scale={m.scale}
          rot={m.rot}
          paused={paused}
          index={idx}
          peakColor={peakColor}
        />
      ))}

      <AtmosphereParticles
        highQuality={highQuality}
        paused={paused}
        weather={weather}
        season={season}
        starOpacity={palette.starOpacity}
        reducedEffects={reducedVisualEffects}
      />
    </>
  );
}
