"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type FaultDemoZone = "normal" | "room1" | "room2";

function drawLcdCanvas(canvas: HTMLCanvasElement, faultZone: FaultDemoZone) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#0F2B6B";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(215,195,255,0.45)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.font = "bold 24px monospace";
  ctx.fillStyle = "#F3EDFF";
  ctx.fillText("Smart Fault System", 24, 48);

  ctx.font = "600 22px monospace";
  ctx.fillStyle = faultZone === "room1" ? "#FFD6D6" : "#DDFCE8";
  ctx.fillText(
    faultZone === "room1" ? "Room 1: FAULT (3.4A)" : "Room 1: Normal",
    24,
    88
  );

  ctx.fillStyle = faultZone === "room2" ? "#FFD6D6" : "#DDFCE8";
  ctx.fillText(
    faultZone === "room2" ? "Room 2: FAULT (51C)" : "Room 2: Normal",
    24,
    126
  );

  ctx.font = "500 16px monospace";
  ctx.fillStyle = "#D7C3FF";
  ctx.fillText("SIMULATED 20x4 I2C LCD DEMO", 24, 166);
}

function CeilingFan({
  position,
  faulted,
  paused,
}: {
  position: [number, number, number];
  faulted: boolean;
  paused: boolean;
}) {
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rotorRef.current || paused) return;
    const speed = faulted ? 1.4 : 4.2;
    rotorRef.current.rotation.y += Math.min(delta, 0.05) * speed;
  });

  return (
    <group position={position}>
      {/* Ceiling Downrod & Housing */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.28, 12]} />
        <meshStandardMaterial color="#8055D9" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.15, 0.07, 24]} />
        <meshStandardMaterial
          color={faulted ? "#8055D9" : "#32145F"}
          metalness={0.65}
          roughness={0.28}
        />
      </mesh>

      {/* 3 Spinning Fan Blades */}
      <group ref={rotorRef} position={[0, -0.01, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            <mesh position={[0.26, 0, 0]} rotation={[0.12, 0, 0]} castShadow>
              <boxGeometry args={[0.42, 0.015, 0.085]} />
              <meshStandardMaterial color="#FFFFFF" metalness={0.25} roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export function SmartElectricalModel({
  selectedHotspotId,
  exploded,
  paused,
  faultZone,
}: {
  selectedHotspotId: string | null;
  exploded: boolean;
  paused: boolean;
  faultZone: FaultDemoZone;
}) {
  const roofGroupRef = useRef<THREE.Group>(null);
  const deckGroupRef = useRef<THREE.Group>(null);
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);

  const effectiveFault: FaultDemoZone =
    faultZone !== "normal"
      ? faultZone
      : selectedHotspotId === "room-1"
        ? "room1"
        : selectedHotspotId === "room-2"
          ? "room2"
          : "normal";

  const { lcdCanvas, lcdTexture, wireResources } = useMemo(() => {
    const lCanvas = document.createElement("canvas");
    lCanvas.width = 512;
    lCanvas.height = 192;
    drawLcdCanvas(lCanvas, "normal");

    const lTex = new THREE.CanvasTexture(lCanvas);
    lTex.colorSpace = THREE.SRGBColorSpace;
    lTex.needsUpdate = true;

    const curveRoom1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.14, 1.38),
      new THREE.Vector3(-0.98, 0.14, 0.85),
      new THREE.Vector3(-1.05, 0.14, -0.42),
      new THREE.Vector3(-1.05, 1.45, -0.42),
      new THREE.Vector3(-1.02, 1.45, 0.0),
    ]);

    const curveRoom2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.18, 0.14, 1.38),
      new THREE.Vector3(0.98, 0.14, 0.85),
      new THREE.Vector3(1.05, 0.14, -0.42),
      new THREE.Vector3(1.05, 1.45, -0.42),
      new THREE.Vector3(1.02, 1.45, 0.0),
    ]);

    const curveLcd = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.12, 1.45),
      new THREE.Vector3(0.65, 0.12, 1.52),
      new THREE.Vector3(0.95, 0.18, 1.44),
    ]);

    const tube1 = new THREE.TubeGeometry(curveRoom1, 40, 0.018, 8, false);
    const tube2 = new THREE.TubeGeometry(curveRoom2, 40, 0.018, 8, false);
    const tube3 = new THREE.TubeGeometry(curveLcd, 20, 0.015, 8, false);

    return {
      lcdCanvas: lCanvas,
      lcdTexture: lTex,
      wireResources: { curveRoom1, curveRoom2, tube1, tube2, tube3 },
    };
  }, []);

  useEffect(() => {
    drawLcdCanvas(lcdCanvas, effectiveFault);
    lcdTexture.needsUpdate = true;
  }, [lcdCanvas, lcdTexture, effectiveFault]);

  useEffect(() => {
    return () => {
      lcdTexture.dispose();
      wireResources.tube1.dispose();
      wireResources.tube2.dispose();
      wireResources.tube3.dispose();
    };
  }, [lcdTexture, wireResources]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-6 * dt);
    const t = clock.getElapsedTime();

    if (roofGroupRef.current) {
      roofGroupRef.current.position.y = THREE.MathUtils.lerp(
        roofGroupRef.current.position.y,
        exploded ? 0.65 : 0,
        alpha
      );
    }

    if (deckGroupRef.current) {
      deckGroupRef.current.position.z = THREE.MathUtils.lerp(
        deckGroupRef.current.position.z,
        exploded ? 0.48 : 0,
        alpha
      );
    }

    if (!paused) {
      if (pulse1Ref.current) {
        const u1 = (t * 0.42) % 1;
        wireResources.curveRoom1.getPoint(u1, pulse1Ref.current.position);
      }
      if (pulse2Ref.current) {
        const u2 = (t * 0.42 + 0.5) % 1;
        wireResources.curveRoom2.getPoint(u2, pulse2Ref.current.position);
      }
    }
  });

  const room1Faulted = effectiveFault === "room1";
  const room2Faulted = effectiveFault === "room2";

  return (
    <group position={[0, -0.4, 0]}>
      {/* Main Architectural Studio Base Plinth */}
      <mesh position={[0, -0.05, 0.35]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.22, 3.35]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.38} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.065, -0.08]} receiveShadow>
        <boxGeometry args={[4.15, 0.04, 1.95]} />
        <meshStandardMaterial color="#DCD2F2" roughness={0.65} metalness={0.05} />
      </mesh>

      {/* Building Interior Rooms (Room 1 Left, Room 2 Right) */}
      <group position={[0, 0.08, -0.08]}>
        {/* Rear Opposing Interior Wall */}
        <mesh position={[0, 0.72, -0.92]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 1.44, 0.08]} />
          <meshStandardMaterial color="#F3EDFF" roughness={0.6} />
        </mesh>

        {/* Central Dividing Wall Partition with Doorway Opening Look */}
        <mesh position={[0, 0.72, -0.15]} castShadow receiveShadow>
          <boxGeometry args={[0.08, 1.44, 1.45]} />
          <meshStandardMaterial color="#8055D9" roughness={0.45} metalness={0.12} />
        </mesh>

        {/* Room 1 Interior Floor & Simulated Fault Tint */}
        <mesh position={[-1.02, 0.015, 0]} receiveShadow>
          <boxGeometry args={[1.95, 0.02, 1.82]} />
          <meshStandardMaterial
            color={room1Faulted ? "#C59BFF" : "#FFFFFF"}
            emissive={room1Faulted ? "#8055D9" : "#000000"}
            emissiveIntensity={room1Faulted ? 0.25 : 0}
            roughness={0.5}
          />
        </mesh>

        {/* Room 2 Interior Floor & Simulated Fault Tint */}
        <mesh position={[1.02, 0.015, 0]} receiveShadow>
          <boxGeometry args={[1.95, 0.02, 1.82]} />
          <meshStandardMaterial
            color={room2Faulted ? "#C59BFF" : "#FFFFFF"}
            emissive={room2Faulted ? "#8055D9" : "#000000"}
            emissiveIntensity={room2Faulted ? 0.25 : 0}
            roughness={0.5}
          />
        </mesh>

        {/* Minimalist Interior Desk Furniture Blocks for Scale */}
        <mesh position={[-1.45, 0.24, -0.52]} castShadow>
          <boxGeometry args={[0.68, 0.44, 0.42]} />
          <meshStandardMaterial color="#32145F" roughness={0.4} metalness={0.15} />
        </mesh>
        <mesh position={[1.45, 0.24, -0.52]} castShadow>
          <boxGeometry args={[0.68, 0.44, 0.42]} />
          <meshStandardMaterial color="#32145F" roughness={0.4} metalness={0.15} />
        </mesh>

        {/* Electrical Conduit Wiring Tubes + Signal Beads */}
        <mesh geometry={wireResources.tube1}>
          <meshStandardMaterial
            color={room1Faulted ? "#FF6B6B" : "#F0B90B"}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>
        <mesh geometry={wireResources.tube2}>
          <meshStandardMaterial
            color={room2Faulted ? "#FF6B6B" : "#3B82F6"}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>
        <mesh geometry={wireResources.tube3}>
          <meshStandardMaterial color="#10B981" roughness={0.35} />
        </mesh>

        <mesh ref={pulse1Ref}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshBasicMaterial color={room1Faulted ? "#FF5C5C" : "#FFFFFF"} />
        </mesh>
        <mesh ref={pulse2Ref}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshBasicMaterial color={room2Faulted ? "#FF5C5C" : "#D7C3FF"} />
        </mesh>

        {/* Translucent Front & Side Architectural Glass Enclosure + Ceiling Fans */}
        <group ref={roofGroupRef}>
          {/* Ceiling Slab */}
          <mesh position={[0, 1.46, 0]} castShadow>
            <boxGeometry args={[4.12, 0.05, 1.92]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.42}
              roughness={0.12}
              clearcoat={0.9}
            />
          </mesh>

          {/* Left Glass Wall */}
          <mesh position={[-2.04, 0.72, 0]}>
            <boxGeometry args={[0.03, 1.42, 1.88]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.24}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>

          {/* Right Glass Wall */}
          <mesh position={[2.04, 0.72, 0]}>
            <boxGeometry args={[0.03, 1.42, 1.88]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.24}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>

          {/* Front Transparent Inspection Glass */}
          <mesh position={[0, 0.72, 0.92]}>
            <boxGeometry args={[4.06, 1.42, 0.025]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.18}
              roughness={0.06}
              clearcoat={1}
            />
          </mesh>

          {/* Architectural Frame Mullions */}
          {[-2.04, 0, 2.04].map((xPos, idx) => (
            <mesh key={idx} position={[xPos, 0.72, 0.93]}>
              <boxGeometry args={[0.045, 1.46, 0.045]} />
              <meshStandardMaterial color="#32145F" metalness={0.7} roughness={0.25} />
            </mesh>
          ))}

          {/* Spinning Ceiling Fans inside Room 1 & Room 2 */}
          <CeilingFan position={[-1.02, 1.24, 0]} faulted={room1Faulted} paused={paused} />
          <CeilingFan position={[1.02, 1.24, 0]} faulted={room2Faulted} paused={paused} />
        </group>
      </group>

      {/* Front Engineering Control Deck (ESP32, Dual INA219, DS18B20+4.7k, 20x4 LCD, Buzzer, LEDs) */}
      <group ref={deckGroupRef} position={[0, 0.08, 0]}>
        {/* Central ESP32 Controller Board */}
        <group position={[0, 0.03, 1.45]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.04, 0.78]} />
            <meshStandardMaterial
              color={selectedHotspotId === "esp32" ? "#4C258C" : "#18181D"}
              roughness={0.45}
              metalness={0.2}
            />
          </mesh>
          {/* Metallic Wi-Fi/BLE RF Shield Cap */}
          <mesh position={[0, 0.036, -0.14]} castShadow>
            <boxGeometry args={[0.32, 0.035, 0.28]} />
            <meshStandardMaterial color="#C8CED8" metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Dual Pin Header Rails */}
          {[-0.24, 0.24].map((px, i) => (
            <mesh key={i} position={[px, 0.028, 0]}>
              <boxGeometry args={[0.045, 0.025, 0.72]} />
              <meshStandardMaterial color="#EAB308" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* Left Side: 2 x INA219 Current Modules + DS18B20 Probes & 4.7k Resistor */}
        <group position={[-1.18, 0.03, 1.42]}>
          {/* INA219 Room 1 & Room 2 PCBs */}
          {[-0.22, 0.26].map((ox, idx) => (
            <group key={idx} position={[ox, 0, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.38, 0.032, 0.42]} />
                <meshStandardMaterial color="#1D4ED8" roughness={0.35} metalness={0.25} />
              </mesh>
              <mesh position={[0.12, 0.035, 0]} castShadow>
                <boxGeometry args={[0.11, 0.055, 0.22]} />
                <meshStandardMaterial color="#2563EB" roughness={0.4} />
              </mesh>
              <mesh position={[-0.04, 0.022, 0]}>
                <boxGeometry args={[0.09, 0.015, 0.09]} />
                <meshStandardMaterial color="#111827" roughness={0.3} />
              </mesh>
            </group>
          ))}

          {/* DS18B20 Sensors & 4.7k Ohm Pull-up */}
          {[-0.64, -0.5].map((tx, idx) => (
            <group key={idx} position={[tx, 0.06, 0.08]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.035, 0.035, 0.09, 12]} />
                <meshStandardMaterial color="#111827" roughness={0.35} />
              </mesh>
            </group>
          ))}
          <mesh position={[-0.57, 0.075, -0.14]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 0.14, 10]} />
            <meshStandardMaterial color="#D4A373" roughness={0.4} />
          </mesh>
        </group>

        {/* Right Side: Tilted 20x4 I2C LCD Module + Piezo Buzzer + Red/Green LEDs */}
        <group position={[1.18, 0.12, 1.42]} rotation={[-0.38, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.12, 0.46, 0.05]} />
            <meshStandardMaterial color="#15803D" roughness={0.42} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0, 0.032]}>
            <boxGeometry args={[0.98, 0.36, 0.025]} />
            <meshStandardMaterial color="#18181D" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.046]}>
            <planeGeometry args={[0.92, 0.31]} />
            <meshStandardMaterial
              map={lcdTexture}
              emissive="#FFFFFF"
              emissiveMap={lcdTexture}
              emissiveIntensity={0.4}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Piezo Buzzer + Red & Green Status Indicator LEDs */}
        <group position={[1.86, 0.06, 1.45]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.09, 20]} />
            <meshStandardMaterial color="#18181D" roughness={0.35} />
          </mesh>
          {[
            [-0.22, room1Faulted || room2Faulted ? "#EF4444" : "#7F1D1D", room1Faulted || room2Faulted],
            [-0.11, "#22C55E", !room1Faulted && !room2Faulted],
          ].map(([lx, col, lit], idx) => (
            <mesh key={idx} position={[lx as number, 0.04, 0.22]}>
              <sphereGeometry args={[0.032, 14, 14]} />
              <meshStandardMaterial
                color={col as string}
                emissive={col as string}
                emissiveIntensity={lit ? 1.1 : 0.15}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
