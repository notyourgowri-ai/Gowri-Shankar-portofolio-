"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  PILLAR_OBSTACLES,
  REGION_LIST,
  RESOURCE_NODES,
  WALKABLE_SURFACES,
  WORLD_EVENTS,
  WORLD_STATIONS,
  getActiveStreamedRegions,
  type RegionId,
  type SeasonType,
  type SurfaceShape,
} from "@/data/aetherWorld";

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
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.5, 1.45]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.55} />
      </mesh>
      <mesh position={[0, actualHeight * 0.5 + 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.56, actualHeight, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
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
  foliageColor = "#D7C3FF",
}: {
  position: [number, number, number];
  scale?: number;
  foliageColor?: string;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.42, 3.4, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
      </mesh>
      <mesh position={[0, 4.1, 0]} castShadow>
        <icosahedronGeometry args={[1.75, 1]} />
        <meshStandardMaterial color={foliageColor} roughness={0.75} flatShading />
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
        <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.55} roughness={0.2} />
      </mesh>
      <mesh position={[0.62, 0.55, 0.32]} rotation={[-0.2, 0.5, -0.3]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.42} roughness={0.2} />
      </mesh>
      <mesh position={[-0.55, 0.45, -0.22]} rotation={[0.25, -0.3, 0.28]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#32145F" emissive="#8055D9" emissiveIntensity={0.35} roughness={0.25} />
      </mesh>
    </group>
  );
}

function AnimatedWaterfall({
  position,
  paused,
  height = 16,
}: {
  position: [number, number, number];
  paused: boolean;
  height?: number;
}) {
  const streamRef = useRef<THREE.Mesh>(null);
  const mistRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    if (streamRef.current) {
      streamRef.current.position.y = -height * 0.45 - ((t * 2.2) % 1.2) * 0.25;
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
      <mesh position={[-1.4, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 2.8, 0.14, 18]} />
        <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.28} transparent opacity={0.88} />
      </mesh>
      <mesh ref={streamRef} position={[1.2, -height * 0.45, 0]}>
        <boxGeometry args={[0.9, height, 3.2]} />
        <meshStandardMaterial color="#F3EDFF" emissive="#D7C3FF" emissiveIntensity={0.45} transparent opacity={0.75} />
      </mesh>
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
  topColor = "#FFFFFF",
  trimColor = "#F3EDFF",
  undersideDepth = 8.5,
  isWater = false,
}: {
  x: number;
  topY: number;
  z: number;
  radius: number;
  topColor?: string;
  trimColor?: string;
  undersideDepth?: number;
  isWater?: boolean;
}) {
  return (
    <group position={[x, topY, z]}>
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius * 0.96, 0.64, 28]} />
        <meshStandardMaterial
          color={topColor}
          roughness={isWater ? 0.15 : 0.48}
          metalness={isWater ? 0.25 : 0.04}
          transparent={isWater}
          opacity={isWater ? 0.86 : 1}
        />
      </mesh>
      <mesh position={[0, -0.7, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.97, radius * 0.9, 0.36, 24]} />
        <meshStandardMaterial color={trimColor} roughness={0.6} />
      </mesh>
      <mesh position={[0, -undersideDepth * 0.5 - 0.8, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius * 0.86, undersideDepth, 10]} />
        <meshStandardMaterial color="#32145F" roughness={0.88} flatShading />
      </mesh>
    </group>
  );
}

function SimpleBuilding({
  position,
  size = [4.5, 4.2, 4.5],
  roofColor = "#8055D9",
  wallColor = "#FFFFFF",
}: {
  position: [number, number, number];
  size?: [number, number, number];
  roofColor?: string;
  wallColor?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, size[1] + 1.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[Math.max(size[0], size[2]) * 0.82, 2.4, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.1, size[2] / 2 + 0.04]}>
        <boxGeometry args={[1.1, 2.1, 0.12]} />
        <meshStandardMaterial color="#32145F" emissive="#8055D9" emissiveIntensity={0.28} />
      </mesh>
    </group>
  );
}

function StationBeacon({
  position,
  color = "#8055D9",
  label,
}: {
  position: [number, number, number];
  color?: string;
  label?: string;
}) {
  void label;
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[0.95, 1.1, 0.24, 16]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.85} />
      </mesh>
      <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.04, 8, 24]} />
        <meshBasicMaterial color="#D7C3FF" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export function FloatingWorldGeometry({
  vaultOpen,
  paused,
  currentRegion,
  playerPosition,
  season,
  activeEventIds,
  gatheredNodes,
}: {
  vaultOpen: boolean;
  paused: boolean;
  currentRegion: RegionId;
  playerPosition: [number, number, number];
  season: SeasonType;
  activeEventIds: Set<string>;
  gatheredNodes: Set<string>;
}) {
  const streamed = useMemo(
    () => getActiveStreamedRegions(currentRegion, playerPosition),
    [currentRegion, playerPosition]
  );

  const foliageColor =
    season === "winter" ? "#FFFFFF" : season === "autumn" ? "#9E78EE" : "#D7C3FF";

  const surfaceBoxes = useMemo(
    () =>
      WALKABLE_SURFACES.filter(
        (s): s is Extract<SurfaceShape, { kind: "box" }> => s.kind === "box"
      ),
    []
  );
  const secondaryDiscs = useMemo(
    () =>
      WALKABLE_SURFACES.filter(
        (s): s is Extract<SurfaceShape, { kind: "disc" }> =>
          s.kind === "disc" &&
          !s.id.endsWith("-main") &&
          s.id !== "mirror-lake-water"
      ),
    []
  );

  return (
    <group>
      {/* Main 14 Region Island Bases (LOD-aware) */}
      {REGION_LIST.map((r) => (
        <IslandBody
          key={r.id}
          x={r.center[0]}
          topY={r.floorY}
          z={r.center[2]}
          radius={r.radius}
          topColor={r.hasWater ? "#D7C3FF" : r.groundColor}
          trimColor={r.trimColor}
          undersideDepth={r.radius * 0.45}
          isWater={Boolean(r.hasWater)}
        />
      ))}

      {/* Secondary Discs & Bridges */}
      {secondaryDiscs.map((d) => (
        <IslandBody
          key={d.id}
          x={d.x}
          topY={d.topY}
          z={d.z}
          radius={d.radius}
          topColor={d.color ?? "#FFFFFF"}
          trimColor="#D7C3FF"
          undersideDepth={2.2}
        />
      ))}

      {surfaceBoxes.map((b) => (
        <group
          key={b.id}
          position={[b.x, b.topY - 0.25, b.z]}
          rotation={[0, b.rotationY ?? 0, 0]}
        >
          <mesh receiveShadow castShadow={streamed.has(b.regionId)}>
            <boxGeometry args={[b.halfX * 2, 0.5, b.halfZ * 2]} />
            <meshStandardMaterial color={b.color ?? "#FFFFFF"} roughness={0.46} />
          </mesh>
          <mesh position={[0, -0.32, 0]}>
            <boxGeometry args={[b.halfX * 1.9, 0.16, b.halfZ * 1.9]} />
            <meshStandardMaterial color="#8055D9" roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Streamed Structural Pillars */}
      {PILLAR_OBSTACLES.filter((p) => streamed.has(p.regionId)).map((p, idx) => (
        <WhiteMarblePillar
          key={p.id}
          x={p.x}
          y={p.yMin}
          z={p.z}
          height={p.yMin > 3 ? 6.4 : 5.4}
          broken={idx % 3 === 2 && p.regionId === "ancient-realm"}
        />
      ))}

      {/* REGION 1: CELESTIA CITY */}
      {streamed.has("celestia") && (
        <group>
          <mesh position={[0, 0.02, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[5.4, 6.2, 40]} />
            <meshBasicMaterial color="#D7C3FF" />
          </mesh>
          <SimpleBuilding position={[-15, 0, 10]} size={[5.5, 5.2, 5.2]} roofColor="#8055D9" />
          <SimpleBuilding position={[13, 0, 12]} size={[5.0, 3.8, 4.6]} roofColor="#D7C3FF" />
          <SimpleBuilding position={[14, 0, -4]} size={[4.8, 4.2, 4.4]} roofColor="#8055D9" />
          <SimpleBuilding position={[-15, 0, -8]} size={[5.8, 5.0, 5.0]} roofColor="#32145F" />
          <WhiteBlossomTree position={[-11, 0, -14]} foliageColor={foliageColor} />
          <WhiteBlossomTree position={[11, 0, -14]} foliageColor={foliageColor} />
          <CrystalFormation position={[9.5, 0, 1.5]} scale={1.1} />
          <CrystalFormation position={[-9.8, 0, -1.5]} scale={1.0} />
        </group>
      )}

      {/* REGION 2: SKY GARDENS */}
      {streamed.has("sky-gardens") && (
        <group>
          <WhiteBlossomTree position={[38, 2.2, -11]} scale={1.12} foliageColor={foliageColor} />
          <WhiteBlossomTree position={[50, 2.2, -12.5]} scale={1.25} foliageColor={foliageColor} />
          <WhiteBlossomTree position={[44, 2.2, -23]} scale={0.95} foliageColor={foliageColor} />
          <AnimatedWaterfall position={[58, 2.2, -15.5]} paused={paused} />
          <CrystalFormation position={[49, 2.2, -22]} scale={1.1} />
        </group>
      )}

      {/* REGION 3: VIOLET FOREST */}
      {streamed.has("violet-forest") && (
        <group>
          <WhiteBlossomTree position={[-38, 1.2, 12]} scale={1.25} foliageColor="#8055D9" />
          <WhiteBlossomTree position={[-46, 1.2, 14]} scale={1.1} foliageColor="#D7C3FF" />
          <WhiteBlossomTree position={[-52, 1.2, 2]} scale={1.3} foliageColor="#8055D9" />
          <WhiteBlossomTree position={[-40, 1.2, -5]} scale={1.15} foliageColor="#D7C3FF" />
          <SimpleBuilding position={[-53, 1.2, 17]} size={[4.2, 3.2, 4.2]} roofColor="#8055D9" />
          {/* Hedge Maze Stylised Walls */}
          <mesh position={[-48, 2.2, -6]} castShadow receiveShadow>
            <boxGeometry args={[6.5, 2.0, 0.5]} />
            <meshStandardMaterial color="#8055D9" roughness={0.7} />
          </mesh>
          <mesh position={[-50, 2.2, -9]} castShadow receiveShadow>
            <boxGeometry args={[0.5, 2.0, 5.5]} />
            <meshStandardMaterial color="#D7C3FF" roughness={0.7} />
          </mesh>
        </group>
      )}

      {/* REGION 4: EVERGREEN VALLEY */}
      {streamed.has("evergreen-valley") && (
        <group>
          <SimpleBuilding position={[-12, 0.4, 57]} size={[4.8, 3.6, 4.5]} roofColor="#8055D9" />
          <SimpleBuilding position={[12, 0.4, 49]} size={[3.6, 6.2, 3.6]} roofColor="#D7C3FF" />
          <WhiteBlossomTree position={[-6, 0.4, 44]} foliageColor={foliageColor} />
          <WhiteBlossomTree position={[10, 0.4, 58]} foliageColor={foliageColor} />
          <CrystalFormation position={[0, 0.4, 64]} scale={1.2} />
        </group>
      )}

      {/* REGION 5: FROSTPEAK MOUNTAINS */}
      {streamed.has("frostpeak") && (
        <group>
          <SimpleBuilding position={[-44, 8.5, -39]} size={[5.0, 3.8, 4.5]} roofColor="#D7C3FF" />
          <mesh position={[-60, 15.2, -56]} castShadow>
            <coneGeometry args={[3.8, 6.2, 6]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.5} flatShading />
          </mesh>
          <CrystalFormation position={[-56, 8.5, -45]} scale={1.3} />
          <CrystalFormation position={[-44, 8.5, -52]} scale={1.15} />
        </group>
      )}

      {/* REGION 6: LAVENDER COAST */}
      {streamed.has("lavender-coast") && (
        <group>
          <SimpleBuilding position={[48, -0.4, 34]} size={[5.2, 3.6, 4.4]} roofColor="#D7C3FF" />
          <SimpleBuilding position={[60, -0.4, 30]} size={[4.2, 3.4, 3.8]} roofColor="#8055D9" />
          <CrystalFormation position={[56, -0.4, 48]} scale={1.2} />
        </group>
      )}

      {/* REGION 7: ANCIENT REALM */}
      {streamed.has("ancient-realm") && (
        <group>
          <mesh position={[0, 7.6, -50.8]} castShadow>
            <boxGeometry args={[8.4, 5.2, 0.9]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
          </mesh>
          {!vaultOpen && (
            <mesh position={[0, 7.4, -50.2]}>
              <boxGeometry args={[7.2, 4.4, 0.4]} />
              <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.65} transparent opacity={0.48} />
            </mesh>
          )}
          <CrystalFormation position={[12, 5.0, -45]} scale={1.25} />
        </group>
      )}

      {/* REGION 8: SUNSET DESERT (GREAT PYRAMID, OASIS, VILLAGE) */}
      {streamed.has("sunset-desert") && (
        <group>
          {/* Great Pyramid */}
          <mesh position={[114, 6.5, -10]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
            <coneGeometry args={[9.5, 11.4, 4]} />
            <meshStandardMaterial color="#F3EDFF" roughness={0.72} flatShading />
          </mesh>
          {/* Pyramid Capstone */}
          <mesh position={[114, 12.6, -10]} rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.9} />
          </mesh>
          {/* Oasis Pool */}
          <mesh position={[88, 0.9, -12]} receiveShadow>
            <cylinderGeometry args={[5.5, 5.5, 0.12, 24]} />
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.22} transparent opacity={0.9} />
          </mesh>
          <WhiteBlossomTree position={[84, 0.8, -15]} scale={0.95} foliageColor="#9E78EE" />
          <SimpleBuilding position={[94, 0.8, 14]} size={[4.5, 3.2, 4.5]} roofColor="#A56CE8" />
        </group>
      )}

      {/* REGION 9: CRYSTAL CAVERNS */}
      {streamed.has("crystal-caverns") && (
        <group>
          {/* Translucent Subterranean Vault Dome */}
          <mesh position={[52, -9.0, -68]}>
            <sphereGeometry args={[26, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#32145F" side={THREE.BackSide} roughness={0.9} flatShading />
          </mesh>
          {/* Underground Lake */}
          <mesh position={[54, -8.92, -72]} receiveShadow>
            <cylinderGeometry args={[7.2, 7.2, 0.1, 24]} />
            <meshStandardMaterial color="#8055D9" emissive="#D7C3FF" emissiveIntensity={0.35} transparent opacity={0.85} />
          </mesh>
          <CrystalFormation position={[44, -9.0, -62]} scale={2.4} />
          <CrystalFormation position={[62, -9.0, -70]} scale={2.8} />
          <CrystalFormation position={[54, -9.0, -82]} scale={2.6} />
        </group>
      )}

      {/* REGION 10: MOONLIGHT ISLAND */}
      {streamed.has("moonlight-island") && (
        <group>
          {/* Ancient Lighthouse */}
          <mesh position={[138, 6.2, 82]} castShadow>
            <cylinderGeometry args={[1.1, 1.8, 9.6, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
          </mesh>
          <mesh position={[138, 11.4, 82]}>
            <sphereGeometry args={[1.15, 16, 16]} />
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={1.4} />
          </mesh>
          <AnimatedWaterfall position={[129, 0.2, 79]} paused={paused} height={9} />
          <WhiteBlossomTree position={[118, -0.2, 74]} scale={1.15} foliageColor="#C8AEFF" />
          <SimpleBuilding position={[118, -0.2, 66]} size={[4.0, 3.0, 4.0]} roofColor="#8055D9" />
        </group>
      )}

      {/* REGION 11: ROYAL HIGHLANDS */}
      {streamed.has("royal-highlands") && (
        <group>
          {/* Royal Castle Keep & Twin Turrets */}
          <SimpleBuilding position={[-116, 4.8, -14]} size={[8.2, 8.0, 7.2]} roofColor="#32145F" />
          <mesh position={[-121, 9.5, -18]} castShadow>
            <cylinderGeometry args={[1.5, 1.7, 10.5, 12]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
          </mesh>
          <mesh position={[-121, 16.0, -18]}>
            <coneGeometry args={[2.0, 3.2, 12]} />
            <meshStandardMaterial color="#8055D9" />
          </mesh>
          <SimpleBuilding position={[-96, 4.2, 8]} size={[5.8, 4.5, 5.2]} roofColor="#8055D9" />
          {/* Equestrian Track Oval */}
          <mesh position={[-94, 4.28, -16]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[7.2, 9.2, 36]} />
            <meshStandardMaterial color="#D7C3FF" roughness={0.8} />
          </mesh>
        </group>
      )}

      {/* REGION 12: THE LOST FRONTIER */}
      {streamed.has("lost-frontier") && (
        <group>
          <WhiteBlossomTree position={[-98, 2.5, -72]} scale={1.35} foliageColor="#6B42C4" />
          <WhiteBlossomTree position={[-112, 2.5, -82]} scale={1.25} foliageColor="#D7C3FF" />
          {/* Ancient Star Monoliths */}
          <mesh position={[-116, 6.2, -74]} rotation={[0.08, 0.4, 0]} castShadow>
            <boxGeometry args={[1.6, 7.6, 1.6]} />
            <meshStandardMaterial color="#32145F" roughness={0.65} />
          </mesh>
          <SimpleBuilding position={[-106, 2.5, -86]} size={[3.6, 2.8, 3.6]} roofColor="#8055D9" />
        </group>
      )}

      {/* REGION 13: MIRROR LAKE */}
      {streamed.has("mirror-lake") && (
        <group>
          <SimpleBuilding position={[-18, 0.2, 98]} size={[4.2, 3.2, 4.0]} roofColor="#8A62E0" />
          <WhiteBlossomTree position={[-4, 0.2, 114]} scale={1.05} foliageColor={foliageColor} />
          <CrystalFormation position={[4, 0.2, 114]} scale={1.15} />
        </group>
      )}

      {/* REGION 14: THE FORGOTTEN CITY */}
      {streamed.has("forgotten-city") && (
        <group>
          <SimpleBuilding position={[-15, 6.2, -118]} size={[6.6, 5.2, 5.8]} roofColor="#50289E" />
          <SimpleBuilding position={[14, 6.2, -112]} size={[5.2, 4.4, 4.8]} roofColor="#8055D9" />
          {/* Grand Astral Core Obelisk Tower */}
          <mesh position={[0, 12.2, -130]} castShadow>
            <cylinderGeometry args={[1.8, 2.6, 10.5, 8]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
          </mesh>
          <CrystalFormation position={[0, 7.0, -130]} scale={2.4} />
        </group>
      )}

      {/* Streamed Interactive Stations */}
      {WORLD_STATIONS.filter((st) => streamed.has(st.regionId)).map((st) => (
        <StationBeacon key={st.id} position={st.position} label={st.title} />
      ))}

      {/* Streamed Resource Nodes */}
      {RESOURCE_NODES.filter(
        (res) => streamed.has(res.regionId) && !gatheredNodes.has(res.id)
      ).map((res) => (
        <group key={res.id} position={res.position}>
          <mesh position={[0, 0.45, 0]} castShadow>
            {res.resourceType === "wood" ? (
              <cylinderGeometry args={[0.25, 0.3, 0.9, 8]} />
            ) : res.resourceType === "flower" || res.resourceType === "herb" ? (
              <dodecahedronGeometry args={[0.38, 0]} />
            ) : (
              <octahedronGeometry args={[0.42, 0]} />
            )}
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Streamed World Event Beacons */}
      {WORLD_EVENTS.filter(
        (ev) => streamed.has(ev.regionId) && !activeEventIds.has(ev.id)
      ).map((ev) => (
        <group key={ev.id} position={ev.position}>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.16, 0.35, 4.4, 12]} />
            <meshBasicMaterial color="#D7C3FF" transparent opacity={0.48} />
          </mesh>
          <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.7, 24]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
