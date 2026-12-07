"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  COMPANIONS,
  NPCS,
  WILDLIFE_SPECIES,
  getActiveStreamedRegions,
  getTimePhase,
  type CharacterAppearance,
  type CompanionId,
  type OwnedCompanionState,
  type RegionId,
  type VehicleDefinition,
} from "@/data/aetherWorld";

export function CharacterMesh3D({
  appearance,
  leftLegRef,
  rightLegRef,
  leftArmRef,
  rightArmRef,
  scarfRef,
}: {
  appearance: CharacterAppearance;
  leftLegRef?: React.RefObject<THREE.Mesh | null>;
  rightLegRef?: React.RefObject<THREE.Mesh | null>;
  leftArmRef?: React.RefObject<THREE.Mesh | null>;
  rightArmRef?: React.RefObject<THREE.Mesh | null>;
  scarfRef?: React.RefObject<THREE.Mesh | null>;
}) {
  const isRobe =
    appearance.outfit === "celestial-robe" || appearance.outfit === "desert-cloak";
  const isCoat =
    appearance.outfit === "highland-coat" || appearance.outfit === "frontier-ranger";

  return (
    <group>
      {/* Contact shadow */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.52, 20]} />
        <meshBasicMaterial color="#32145F" transparent opacity={0.35} />
      </mesh>

      {/* Legs / Shoes */}
      <mesh ref={leftLegRef} position={[-0.18, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.11, 0.42, 6, 10]} />
        <meshStandardMaterial color={appearance.shoeColor} roughness={0.6} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.18, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.11, 0.42, 6, 10]} />
        <meshStandardMaterial color={appearance.shoeColor} roughness={0.6} />
      </mesh>

      {/* Torso / Tunic / Coat */}
      <mesh position={[0, 1.02, 0]} castShadow>
        <cylinderGeometry
          args={[isCoat ? 0.31 : 0.27, isRobe ? 0.48 : 0.38, 0.9, 12]}
        />
        <meshStandardMaterial color={appearance.outfitColor} roughness={0.44} />
      </mesh>

      {/* Emblem / Jewellery */}
      {appearance.jewellery !== "none" && (
        <mesh position={[0, 1.18, 0.3]}>
          <octahedronGeometry args={[appearance.jewellery === "royal-signet" ? 0.13 : 0.1, 0]} />
          <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.85} />
        </mesh>
      )}

      {/* Scarf / Backpack */}
      {appearance.backpack === "none" && (
        <mesh ref={scarfRef} position={[0, 1.32, -0.26]} rotation={[0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.72, 0.08]} />
          <meshStandardMaterial color="#8055D9" roughness={0.55} />
        </mesh>
      )}
      {appearance.backpack === "crystal-pack" && (
        <group position={[0, 1.12, -0.34]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.5, 0.24]} />
            <meshStandardMaterial color="#32145F" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}
      {appearance.backpack === "expedition-roll" && (
        <mesh position={[0, 1.14, -0.32]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.58, 10]} />
          <meshStandardMaterial color="#D7C3FF" roughness={0.6} />
        </mesh>
      )}
      {appearance.backpack === "ranger-quiver" && (
        <mesh position={[0.14, 1.2, -0.3]} rotation={[0.1, 0, -0.35]} castShadow>
          <cylinderGeometry args={[0.09, 0.07, 0.65, 8]} />
          <meshStandardMaterial color="#32145F" />
        </mesh>
      )}
      {appearance.backpack === "aether-wings" && (
        <group position={[0, 1.18, -0.26]}>
          <mesh position={[-0.36, 0.1, -0.05]} rotation={[0, -0.35, 0.35]}>
            <boxGeometry args={[0.55, 0.85, 0.06]} />
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.55} transparent opacity={0.85} />
          </mesh>
          <mesh position={[0.36, 0.1, -0.05]} rotation={[0, 0.35, -0.35]}>
            <boxGeometry args={[0.55, 0.85, 0.06]} />
            <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.55} transparent opacity={0.85} />
          </mesh>
        </group>
      )}

      {/* Arms */}
      <mesh ref={leftArmRef} position={[-0.38, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.095, 0.44, 6, 10]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.38, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.095, 0.44, 6, 10]} />
        <meshStandardMaterial color="#F3EDFF" roughness={0.5} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.66, 0]} castShadow>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
      </mesh>

      {/* Hairstyle variants */}
      <mesh position={[0, 1.72, -0.06]} castShadow>
        <sphereGeometry
          args={[appearance.hairstyle === "mystic-long" ? 0.3 : 0.28, 14, 14]}
        />
        <meshStandardMaterial color={appearance.hairColor} roughness={0.55} />
      </mesh>
      {appearance.hairstyle === "mystic-long" && (
        <mesh position={[0, 1.44, -0.18]} castShadow>
          <boxGeometry args={[0.34, 0.48, 0.14]} />
          <meshStandardMaterial color={appearance.hairColor} />
        </mesh>
      )}
      {appearance.hairstyle === "scholar-bun" && (
        <mesh position={[0, 1.98, -0.08]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color={appearance.hairColor} />
        </mesh>
      )}
      {appearance.hairstyle === "sky-crest" && (
        <mesh position={[0, 1.96, 0.06]} rotation={[0.35, 0, 0]}>
          <coneGeometry args={[0.14, 0.28, 6]} />
          <meshStandardMaterial color={appearance.hairColor} />
        </mesh>
      )}

      {/* Glasses */}
      {appearance.glasses !== "none" && (
        <mesh position={[0, 1.68, 0.25]}>
          <boxGeometry
            args={[appearance.glasses === "scholar-monocle" ? 0.14 : 0.34, 0.08, 0.04]}
          />
          <meshStandardMaterial color="#8055D9" emissive="#D7C3FF" emissiveIntensity={0.45} />
        </mesh>
      )}

      {/* Hats & Circlets */}
      {appearance.hat === "astral-circlet" && (
        <mesh position={[0, 2.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.025, 8, 28]} />
          <meshBasicMaterial color="#D7C3FF" />
        </mesh>
      )}
      {appearance.hat === "sun-brim" || appearance.hat === "explorer-hat" ? (
        <group position={[0, 1.9, 0]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.44, 0.04, 18]} />
            <meshStandardMaterial color={appearance.hat === "sun-brim" ? "#F3EDFF" : "#32145F"} />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.22, 0.25, 0.22, 14]} />
            <meshStandardMaterial color="#8055D9" />
          </mesh>
        </group>
      ) : null}
      {appearance.hat === "star-beret" && (
        <mesh position={[0.04, 1.92, 0]} rotation={[0.1, 0, -0.22]}>
          <cylinderGeometry args={[0.28, 0.24, 0.1, 14]} />
          <meshStandardMaterial color="#8055D9" />
        </mesh>
      )}
      {appearance.hat === "royal-crown" && (
        <mesh position={[0, 1.96, 0]}>
          <cylinderGeometry args={[0.22, 0.18, 0.18, 6]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#D7C3FF" emissiveIntensity={0.7} />
        </mesh>
      )}
    </group>
  );
}

export function VehicleMesh3D({
  vehicle,
  color,
}: {
  vehicle: VehicleDefinition;
  color: string;
}) {
  if (vehicle.category === "water") {
    return (
      <group position={[0, -0.1, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.45, 3.2]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        {vehicle.id === "sailboat" && (
          <group>
            <mesh position={[0, 1.7, -0.1]}>
              <cylinderGeometry args={[0.06, 0.08, 3.2, 8]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[0, 1.9, 0.25]} rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[0.06, 2.2, 1.5]} />
              <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.25} />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  if (vehicle.category === "air") {
    return (
      <group>
        {vehicle.id === "hot-air-balloon" && (
          <group position={[0, 3.4, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[1.55, 16, 14]} />
              <meshStandardMaterial color="#8055D9" emissive="#8055D9" emissiveIntensity={0.3} flatShading />
            </mesh>
            <mesh position={[0, -3.1, 0]}>
              <boxGeometry args={[1.2, 0.7, 1.2]} />
              <meshStandardMaterial color={color} />
            </mesh>
          </group>
        )}
        {vehicle.id === "aether-airship" && (
          <group>
            <mesh position={[0, 0.05, 0]} castShadow>
              <boxGeometry args={[2.0, 0.65, 4.4]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh position={[0, 3.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[1.05, 3.2, 8, 12]} />
              <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.35} />
            </mesh>
          </group>
        )}
        {(vehicle.id === "sky-glider" || vehicle.id === "flying-griffin") && (
          <group position={[0, 1.4, 0]}>
            <mesh castShadow>
              <boxGeometry args={[3.8, 0.08, 1.1]} />
              <meshStandardMaterial color={color} emissive="#D7C3FF" emissiveIntensity={0.4} />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  // Land vehicles
  if (vehicle.id === "highland-horse") {
    return (
      <group position={[0, 0.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.65, 1.85]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.55, 0.78]} rotation={[-0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.35, 0.75, 0.42]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, 0.25, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry
          args={[
            vehicle.id === "bicycle" || vehicle.id === "scooter" || vehicle.id === "motorcycle" ? 0.55 : 1.55,
            0.42,
            vehicle.id === "royal-carriage" ? 3.2 : 2.3,
          ]}
        />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[-0.5, -0.1, 0.85]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.14, 12]} />
        <meshStandardMaterial color="#32145F" />
      </mesh>
      <mesh position={[0.5, -0.1, 0.85]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.14, 12]} />
        <meshStandardMaterial color="#32145F" />
      </mesh>
      <mesh position={[-0.5, -0.1, -0.85]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.14, 12]} />
        <meshStandardMaterial color="#32145F" />
      </mesh>
      <mesh position={[0.5, -0.1, -0.85]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.14, 12]} />
        <meshStandardMaterial color="#32145F" />
      </mesh>
    </group>
  );
}

export function CompanionFollower3D({
  companionId,
  companionState,
  targetPosition,
  paused,
  playPulseTime,
}: {
  companionId: CompanionId | null;
  companionState?: OwnedCompanionState;
  targetPosition: React.MutableRefObject<THREE.Vector3>;
  paused: boolean;
  playPulseTime: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const spec = useMemo(
    () => COMPANIONS.find((c) => c.id === companionId) ?? null,
    [companionId]
  );

  useFrame(({ clock }, rawDelta) => {
    if (paused || !ref.current || !spec) return;
    const dt = Math.min(rawDelta, 0.08);
    const desired = new THREE.Vector3(
      targetPosition.current.x + 1.45,
      targetPosition.current.y + (spec.movementMode === "fly" ? 1.45 : 0.08),
      targetPosition.current.z + 1.25
    );
    ref.current.position.lerp(desired, 1 - Math.exp(-5.5 * dt));

    const t = clock.getElapsedTime();
    if (spec.movementMode === "fly") {
      ref.current.position.y += Math.sin(t * 3.2) * 0.18;
    } else if (spec.movementMode === "hop") {
      ref.current.position.y += Math.abs(Math.sin(t * 4.5)) * 0.28;
    }
    if (Date.now() - playPulseTime < 2200) {
      ref.current.rotation.y += dt * 7.5;
      ref.current.position.y += Math.abs(Math.sin(t * 9)) * 0.22;
    } else {
      ref.current.rotation.y = Math.sin(t * 0.9) * 0.4;
    }
  });

  if (!spec) return null;

  return (
    <group ref={ref} scale={spec.scale}>
      {/* Stylized Pet Silhouette */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.28, 6, 10]} />
        <meshStandardMaterial color={spec.primaryColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.56, 0.22]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color={spec.primaryColor} roughness={0.4} />
      </mesh>
      {/* Ears / Horns / Wings */}
      <mesh position={[-0.1, 0.78, 0.2]} rotation={[0, 0, 0.25]}>
        <coneGeometry args={[0.07, 0.22, 6]} />
        <meshStandardMaterial color={spec.accentColor} />
      </mesh>
      <mesh position={[0.1, 0.78, 0.2]} rotation={[0, 0, -0.25]}>
        <coneGeometry args={[0.07, 0.22, 6]} />
        <meshStandardMaterial color={spec.accentColor} />
      </mesh>
      {spec.movementMode === "fly" && (
        <>
          <mesh position={[-0.28, 0.48, 0]} rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.36, 0.05, 0.22]} />
            <meshStandardMaterial color={spec.accentColor} emissive={spec.accentColor} emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.28, 0.48, 0]} rotation={[0, 0, -0.4]}>
            <boxGeometry args={[0.36, 0.05, 0.22]} />
            <meshStandardMaterial color={spec.accentColor} emissive={spec.accentColor} emissiveIntensity={0.45} />
          </mesh>
        </>
      )}
      {companionState?.accessory === "mini-halo" && (
        <mesh position={[0, 0.98, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.16, 0.02, 6, 20]} />
          <meshBasicMaterial color="#D7C3FF" />
        </mesh>
      )}
      {companionState?.accessory === "lavender-ribbon" && (
        <mesh position={[0, 0.48, 0.08]}>
          <torusGeometry args={[0.18, 0.035, 6, 16]} />
          <meshStandardMaterial color="#8055D9" />
        </mesh>
      )}
      {companionState?.accessory === "lantern-collar" && (
        <mesh position={[0, 0.42, 0.28]}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#8055D9" emissiveIntensity={1.2} />
        </mesh>
      )}
    </group>
  );
}

export function NpcAndWildlifeLayer({
  currentRegion,
  playerPosition,
  timeMinutes,
  paused,
  activeQuests,
}: {
  currentRegion: RegionId;
  playerPosition: [number, number, number];
  timeMinutes: number;
  paused: boolean;
  activeQuests: Set<string>;
}) {
  const streamed = useMemo(
    () => getActiveStreamedRegions(currentRegion, playerPosition),
    [currentRegion, playerPosition]
  );
  const phase = getTimePhase(timeMinutes);

  const visibleNpcs = useMemo(
    () => NPCS.filter((n) => streamed.has(n.regionId)),
    [streamed]
  );
  const visibleWildlife = useMemo(
    () => WILDLIFE_SPECIES.filter((w) => streamed.has(w.regionId)),
    [streamed]
  );

  return (
    <group>
      {visibleNpcs.map((npc) => {
        const sched = npc.schedule[phase];
        const px = npc.position[0] + sched.offset[0];
        const py = npc.position[1] + sched.offset[1];
        const pz = npc.position[2] + sched.offset[2];
        const hasAvailableQuest = npc.questIds.some((qid) => !activeQuests.has(qid));

        return (
          <group key={npc.id} position={[px, py, pz]}>
            <mesh position={[0, 0.95, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.38, 1.15, 10]} />
              <meshStandardMaterial color={npc.outfitColor} roughness={0.5} />
            </mesh>
            <mesh position={[0, 1.72, 0]} castShadow>
              <sphereGeometry args={[0.25, 14, 14]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
            </mesh>
            <mesh position={[0, 1.76, -0.05]}>
              <sphereGeometry args={[0.26, 12, 12]} />
              <meshStandardMaterial color={npc.hairColor} />
            </mesh>
            {hasAvailableQuest && (
              <mesh position={[0, 2.38, 0]}>
                <octahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={1.1} />
              </mesh>
            )}
          </group>
        );
      })}

      {visibleWildlife.map((w, idx) => (
        <WildlifeUnit
          key={w.id}
          spec={w}
          paused={paused}
          index={idx}
          playerPos={playerPosition}
        />
      ))}
    </group>
  );
}

function WildlifeUnit({
  spec,
  paused,
  index,
  playerPos,
}: {
  spec: (typeof WILDLIFE_SPECIES)[number];
  paused: boolean;
  index: number;
  playerPos: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    const t = clock.getElapsedTime() * 0.55 + index * 1.4;
    let x = spec.position[0] + Math.cos(t) * spec.roamRadius * 0.6;
    let z = spec.position[2] + Math.sin(t * 0.85) * spec.roamRadius * 0.6;
    let y = spec.position[1];

    // Reaction to player proximity
    const dx = x - playerPos[0];
    const dz = z - playerPos[2];
    const dist = Math.hypot(dx, dz);
    if (dist < 4.5 && dist > 0.05) {
      x += (dx / dist) * (4.5 - dist) * 0.55;
      z += (dz / dist) * (4.5 - dist) * 0.55;
    }

    if (spec.category === "bird" || spec.category === "butterfly" || spec.category === "fantasy") {
      y += Math.sin(t * 3.2) * 0.55;
    } else if (spec.category === "rabbit") {
      y += Math.abs(Math.sin(t * 4.5)) * 0.25;
    }

    ref.current.position.set(x, y, z);
    ref.current.rotation.y = Math.atan2(-Math.sin(t), Math.cos(t * 0.85));
  });

  return (
    <group ref={ref} position={spec.position}>
      <mesh position={[0, 0.32, 0]} castShadow>
        {spec.category === "butterfly" || spec.category === "fantasy" ? (
          <octahedronGeometry args={[0.26, 0]} />
        ) : (
          <capsuleGeometry args={[0.18, 0.34, 6, 8]} />
        )}
        <meshStandardMaterial color={spec.color} emissive={spec.accentColor} emissiveIntensity={0.28} />
      </mesh>
      {spec.category === "deer" && (
        <mesh position={[0, 0.72, 0.14]}>
          <boxGeometry args={[0.42, 0.24, 0.06]} />
          <meshStandardMaterial color="#D7C3FF" emissive="#8055D9" emissiveIntensity={0.7} />
        </mesh>
      )}
    </group>
  );
}
