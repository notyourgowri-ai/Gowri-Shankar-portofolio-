"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { ShowcaseHotspot } from "@/data/projectShowcase3d";

export interface CameraTargetState {
  cameraPos: [number, number, number];
  target: [number, number, number];
  revision: number;
}

export function ProductStudioStage({
  cameraRequest,
  autoRotate,
  paused,
  hotspots,
  selectedHotspotId,
  showHotspots = true,
  onSelectHotspot,
}: {
  cameraRequest: CameraTargetState;
  autoRotate: boolean;
  paused: boolean;
  hotspots: ShowcaseHotspot[];
  selectedHotspotId: string | null;
  showHotspots?: boolean;
  onSelectHotspot: (hotspot: ShowcaseHotspot) => void;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const animatingRef = useRef(false);
  const desiredPosRef = useRef(new THREE.Vector3(...cameraRequest.cameraPos));
  const desiredTargetRef = useRef(new THREE.Vector3(...cameraRequest.target));
  const { camera } = useThree();

  useEffect(() => {
    const isNarrow = window.innerWidth < 640;
    const scaleZ = isNarrow ? 1.38 : 1;
    desiredPosRef.current.set(
      cameraRequest.cameraPos[0] * scaleZ,
      cameraRequest.cameraPos[1] * (isNarrow ? 1.12 : 1),
      cameraRequest.cameraPos[2] * scaleZ
    );
    desiredTargetRef.current.set(...cameraRequest.target);
    animatingRef.current = true;
  }, [cameraRequest]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    if (animatingRef.current) {
      const alpha = 1 - Math.exp(-6 * dt);
      camera.position.lerp(desiredPosRef.current, alpha);
      controls.target.lerp(desiredTargetRef.current, alpha);
      controls.update();

      if (
        camera.position.distanceTo(desiredPosRef.current) < 0.025 &&
        controls.target.distanceTo(desiredTargetRef.current) < 0.025
      ) {
        animatingRef.current = false;
      }
    }
  });

  return (
    <>
      {/* Clean White-Lavender Studio Lighting */}
      <color attach="background" args={["#F5F0FF"]} />
      <fog attach="fog" args={["#F5F0FF", 11, 24]} />

      <ambientLight intensity={0.6} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#D7C3FF", 0.55]} />

      <directionalLight
        position={[4.5, 6.5, 5.2]}
        intensity={1.75}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
      />

      <directionalLight position={[-5, 3, -3.5]} intensity={0.75} color="#D7C3FF" />
      <pointLight position={[0, 3.2, -3.5]} intensity={0.65} color="#8055D9" />

      {/* 100% Offline Procedural Studio Softbox Environment (Zero external HDR fetch) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#FFFFFF"
            scale={[10, 5, 1]}
            position={[0, 5, -2]}
          />
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#F3EDFF"
            scale={[6, 6, 1]}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#D7C3FF"
            scale={[6, 6, 1]}
            position={[6, 1, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            color="#8055D9"
            scale={4}
            position={[0, -4, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Studio Floor Shadow Receiver & Subtle Architectural Base Ring */}
      <group position={[0, -1.52, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[7, 64]} />
          <meshStandardMaterial color="#EFE8FF" roughness={0.92} metalness={0.05} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <ringGeometry args={[2.15, 2.2, 72]} />
          <meshBasicMaterial color="#8055D9" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Clickable 3D Spatial Pin Markers (compact fixed-pixel scale so models stay clear) */}
      {showHotspots &&
        hotspots.map((spot) => {
          const active = selectedHotspotId === spot.id;
          return (
            <Html
              key={spot.id}
              position={spot.position}
              center
              zIndexRange={[10, 0]}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot(spot);
                }}
                aria-label={`Inspect ${spot.label}: ${spot.role}`}
                title={`${spot.code} · ${spot.label}`}
                className={`group relative flex items-center justify-center rounded-full border transition-transform duration-150 cursor-pointer shadow-[0_4px_14px_rgba(50,20,95,0.28)] ${
                  active
                    ? "h-7 px-2.5 gap-1.5 bg-[#32145F] text-[#FFFFFF] border-[#FFFFFF] scale-105"
                    : "h-6 w-6 bg-[#FFFFFF]/90 text-[#32145F] border-[#8055D9]/65 hover:w-auto hover:px-2.5 hover:gap-1.5 hover:bg-[#8055D9] hover:text-[#FFFFFF]"
                }`}
              >
                <span className="font-mono text-[9px] font-bold leading-none">
                  {spot.code}
                </span>
                <span
                  className={`font-sans text-[10px] font-semibold whitespace-nowrap ${
                    active ? "inline" : "hidden group-hover:inline"
                  }`}
                >
                  {spot.label}
                </span>
              </button>
            </Html>
          );
        })}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        enablePan={false}
        minDistance={2.35}
        maxDistance={9.5}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI * 0.49}
        autoRotate={autoRotate && !paused && !animatingRef.current}
        autoRotateSpeed={0.85}
        onStart={() => {
          animatingRef.current = false;
        }}
      />
    </>
  );
}
