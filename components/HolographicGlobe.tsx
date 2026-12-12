"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, Globe2 } from "lucide-react";

interface GlobeNodeData {
  id: string;
  label: string;
  domain: string;
  focus: string;
  lat: number;
  lon: number;
  coordLabel: string;
}

const GLOBE_NODES: GlobeNodeData[] = [
  {
    id: "cyber-core",
    label: "Cybersecurity Core",
    domain: "B.Tech CSE — Cyber Security",
    focus: "Defensive computing, threat awareness & system security foundations",
    lat: 11,
    lon: 77,
    coordLabel: "11.0° N · 77.0° E",
  },
  {
    id: "mobile-shield",
    label: "MobileCyberShield",
    domain: "Mobile Security Concept",
    focus: "SMS scam cues, suspicious URL verification & OTP safety workflows",
    lat: 28,
    lon: 14,
    coordLabel: "28.0° N · 14.0° E",
  },
  {
    id: "net-defense",
    label: "Network Telemetry",
    domain: "Computer Networking",
    focus: "Packet flow, CIDR topologies, protocols & boundary visibility",
    lat: 42,
    lon: -74,
    coordLabel: "42.0° N · 74.0° W",
  },
  {
    id: "fault-iot",
    label: "Fault Localization",
    domain: "ESP32 IoT Concept",
    focus: "Dual-room INA219 current & DS18B20 temperature diagnostics",
    lat: -18,
    lon: 134,
    coordLabel: "18.0° S · 134.0° E",
  },
  {
    id: "shadow-s3",
    label: "SHADOW Hardware",
    domain: "ESP32-S3 Prototype",
    focus: "Wake-word voice assistant, I2S audio amp & TFT touchscreen",
    lat: 35,
    lon: 139,
    coordLabel: "35.0° N · 139.0° E",
  },
  {
    id: "systems-code",
    label: "Systems & Data",
    domain: "C · Python · SQL · MATLAB",
    focus: "Structured code execution, relational audit queries & signal checks",
    lat: -23,
    lon: -46,
    coordLabel: "23.0° S · 46.0° W",
  },
];

const ARC_CONNECTIONS: [number, number][] = [
  [0, 1],
  [0, 3],
  [0, 4],
  [1, 2],
  [2, 5],
  [3, 4],
  [5, 0],
  [1, 4],
];

const GLOBE_RADIUS = 1.84;

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function buildArcPoints(
  start: THREE.Vector3,
  end: THREE.Vector3,
  segments = 48
): { points: [number, number, number][]; curve: THREE.QuadraticBezierCurve3 } {
  const mid = start.clone().add(end).multiplyScalar(0.5);
  const dist = start.distanceTo(end);
  mid.normalize().multiplyScalar(GLOBE_RADIUS + Math.min(0.68, dist * 0.25));
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const points: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const pt = curve.getPoint(i / segments);
    points.push([pt.x, pt.y, pt.z]);
  }
  return { points, curve };
}

function WhiteSignalArc({
  start,
  end,
  speed,
  offset,
  highlighted,
  paused,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  offset: number;
  highlighted: boolean;
  paused: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const { points, curve } = useMemo(() => buildArcPoints(start, end, 44), [start, end]);

  useFrame(({ clock }) => {
    if (paused || !pulseRef.current) return;
    const t = (clock.getElapsedTime() * (highlighted ? speed * 1.35 : speed) + offset) % 1;
    pulseRef.current.position.copy(curve.getPoint(t));
  });

  return (
    <group>
      <Line
        points={points}
        color="#FFFFFF"
        lineWidth={highlighted ? 1.75 : 0.7}
        transparent
        opacity={highlighted ? 0.9 : 0.22}
      />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[highlighted ? 0.036 : 0.02, 10, 10]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

function WhiteGraticule({ isMobile }: { isMobile: boolean }) {
  const latAngles = [-60, -30, 0, 30, 60];
  const lonCount = isMobile ? 8 : 12;
  const segs = isMobile ? 44 : 64;

  const latRings = useMemo(
    () =>
      latAngles.map((lat) => {
        const phi = (90 - lat) * (Math.PI / 180);
        const r = GLOBE_RADIUS * Math.sin(phi);
        const y = GLOBE_RADIUS * Math.cos(phi);
        const pts: [number, number, number][] = [];
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          pts.push([r * Math.cos(theta), y, r * Math.sin(theta)]);
        }
        return { lat, pts };
      }),
    [segs]
  );

  const lonRings = useMemo(
    () =>
      Array.from({ length: lonCount }, (_, idx) => {
        const lonAngle = (idx / lonCount) * Math.PI;
        const pts: [number, number, number][] = [];
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          pts.push([
            GLOBE_RADIUS * Math.cos(theta) * Math.cos(lonAngle),
            GLOBE_RADIUS * Math.sin(theta),
            GLOBE_RADIUS * Math.cos(theta) * Math.sin(lonAngle),
          ]);
        }
        return { idx, pts };
      }),
    [lonCount, segs]
  );

  return (
    <group>
      {latRings.map((ring) => (
        <Line
          key={`lat-${ring.lat}`}
          points={ring.pts}
          color="#FFFFFF"
          lineWidth={ring.lat === 0 ? 1.3 : 0.75}
          transparent
          opacity={ring.lat === 0 ? 0.65 : 0.28}
        />
      ))}
      {lonRings.map((ring) => (
        <Line
          key={`lon-${ring.idx}`}
          points={ring.pts}
          color="#FFFFFF"
          lineWidth={0.7}
          transparent
          opacity={0.25}
        />
      ))}
    </group>
  );
}

function WhiteParticleField({ paused, isMobile }: { paused: boolean; isMobile: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = isMobile ? 140 : 280;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      const radius = 2.15 + ((i * 19) % 23) * 0.042;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi);
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (paused || !ref.current) return;
    ref.current.rotation.y += delta * 0.035;
    ref.current.rotation.x += delta * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#FFFFFF"
        transparent
        opacity={0.78}
        sizeAttenuation
      />
    </points>
  );
}

function RevolvingWhiteOrbits({ paused }: { paused: boolean }) {
  const orbit1 = useRef<THREE.Group>(null);
  const orbit2 = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (paused) return;
    if (orbit1.current) orbit1.current.rotation.z += delta * 0.16;
    if (orbit2.current) orbit2.current.rotation.z -= delta * 0.11;
  });

  return (
    <group>
      <group ref={orbit1} rotation={[Math.PI * 0.36, Math.PI * 0.15, 0]}>
        <mesh>
          <torusGeometry args={[2.32, 0.007, 10, 120]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.55} />
        </mesh>
        <mesh position={[2.32, 0, 0]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>

      <group ref={orbit2} rotation={[-Math.PI * 0.27, Math.PI * 0.34, 0]}>
        <mesh>
          <torusGeometry args={[2.58, 0.005, 10, 120]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.32} />
        </mesh>
        <mesh position={[-2.58, 0, 0]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>
    </group>
  );
}

function CameraSmoothRig({ resetTrigger }: { resetTrigger: number }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.25, 5.45));

  useEffect(() => {
    if (resetTrigger > 0) {
      camera.position.lerp(targetPos.current, 1);
      camera.lookAt(0, 0, 0);
    }
  }, [resetTrigger, camera]);

  return null;
}

function PureMonochromeGlobeScene({
  selectedIndex,
  onSelectIndex,
  paused,
  pointerOffset,
  isMobile,
  resetTrigger,
}: {
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
  paused: boolean;
  pointerOffset: { x: number; y: number };
  isMobile: boolean;
  resetTrigger: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const nodePositions = useMemo(
    () =>
      GLOBE_NODES.map((n) => ({
        ...n,
        vec: latLonToVec3(n.lat, n.lon, GLOBE_RADIUS + 0.018),
      })),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!paused) {
      groupRef.current.rotation.y += delta * 0.14;
    }
    const targetX = pointerOffset.y * 0.16;
    const targetZ = -pointerOffset.x * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.045
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetZ,
      0.045
    );
  });

  return (
    <>
      {/* Strictly monochrome pure white lighting for pure black/white globe */}
      <ambientLight intensity={0.42} color="#FFFFFF" />
      <directionalLight position={[4, 4, 5]} intensity={1.85} color="#FFFFFF" />
      <directionalLight position={[-4, -3, -5]} intensity={0.45} color="#FFFFFF" />

      <CameraSmoothRig resetTrigger={resetTrigger} />

      <group ref={groupRef}>
        {/* Pure Black internal sphere depth with subtle surface shadow shading */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.985, isMobile ? 32 : 48, isMobile ? 32 : 48]} />
          <meshStandardMaterial
            color="#000000"
            roughness={0.82}
            metalness={0.18}
          />
        </mesh>

        {/* Inner dark shadow core */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.72, 24, 24]} />
          <meshBasicMaterial color="#000000" />
        </mesh>

        {/* Fine Pure White Geodesic Wireframe */}
        <mesh>
          <icosahedronGeometry args={[GLOBE_RADIUS * 1.003, isMobile ? 1 : 2]} />
          <meshBasicMaterial
            color="#FFFFFF"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Pure White Longitude & Latitude Grid */}
        <WhiteGraticule isMobile={isMobile} />

        {/* Animated White Connections highlighting paths to selected node */}
        {ARC_CONNECTIONS.map(([aIdx, bIdx], idx) => {
          const isConnectedToSelected =
            aIdx === selectedIndex || bIdx === selectedIndex;
          return (
            <WhiteSignalArc
              key={`${aIdx}-${bIdx}`}
              start={nodePositions[aIdx].vec}
              end={nodePositions[bIdx].vec}
              speed={0.22 + (idx % 3) * 0.05}
              offset={idx * 0.14}
              highlighted={isConnectedToSelected}
              paused={paused}
            />
          );
        })}

        {/* Floating Pure White Network Nodes */}
        {nodePositions.map((node, idx) => {
          const isSelected = idx === selectedIndex;
          const isHovered = idx === hoveredIdx;
          const active = isSelected || isHovered;
          return (
            <group key={node.id} position={node.vec}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectIndex(idx);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredIdx(idx);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredIdx(null);
                  document.body.style.cursor = "auto";
                }}
              >
                <sphereGeometry args={[active ? 0.072 : 0.046, 16, 16]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              <mesh scale={isSelected ? 1.95 : 1.3}>
                <sphereGeometry args={[0.075, 16, 16]} />
                <meshBasicMaterial
                  color="#FFFFFF"
                  wireframe
                  transparent
                  opacity={isSelected ? 0.65 : 0.22}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      <RevolvingWhiteOrbits paused={paused} />
      <WhiteParticleField paused={paused} isMobile={isMobile} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.65}
      />
    </>
  );
}

export default function HolographicGlobe() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [visitedNodes, setVisitedNodes] = useState<number[]>([0]);
  const [secretWhisper, setSecretWhisper] = useState(false);
  const [paused, setPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const selectGlobeNode = (idx: number) => {
    setSelectedIndex(idx);
    setVisitedNodes((prev) => {
      if (prev.includes(idx)) return prev;
      const next = [...prev, idx];
      if (next.length >= GLOBE_NODES.length) {
        setSecretWhisper(true);
      }
      return next;
    });
  };

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const activeNode = GLOBE_NODES[selectedIndex] ?? GLOBE_NODES[0];

  return (
    <div
      data-cursor="3d"
      className="relative w-full h-[430px] sm:h-[490px] lg:h-[560px] rounded-3xl border border-[#D7C3FF]/30 bg-[#000000] overflow-hidden shadow-[0_32px_95px_rgba(18,5,45,0.55)]"
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointerOffset({ x, y });
      }}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
    >
      {/* Subtle monochrome depth radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.08), transparent 64%)",
        }}
      />

      {/* Coordinate-style Interface Header */}
      <div className="pointer-events-none absolute top-4 left-4 right-24 z-10 flex flex-wrap items-center gap-2.5">
        <span
          onClick={(e) => {
            if (e.shiftKey) setSecretWhisper((v) => !v);
          }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#000000]/80 backdrop-blur-md px-3 py-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
          <span className="type-micro text-[#FFFFFF]">
            DIGITAL EXPLORATION SYSTEM
          </span>
        </span>
        <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.14em] text-[#FFFFFF]/70">
          {activeNode.coordLabel}
        </span>
        {secretWhisper && (
          <span className="inline-block rounded-full border border-[#FFFFFF]/35 bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[10px] text-[#000000]">
            CONSTELLATION SYNCED ({visitedNodes.length}/{GLOBE_NODES.length})
          </span>
        )}
      </div>

      {/* Interactive Controls */}
      <div className="absolute top-3.5 right-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume globe rotation" : "Pause globe rotation"}
          className="flex items-center gap-1.5 min-h-[36px] px-3 rounded-full border border-[#FFFFFF]/25 bg-[#000000]/85 backdrop-blur-md text-[10px] uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors cursor-pointer"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span className="hidden sm:inline">{paused ? "Orbit" : "Pause"}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setResetKey((k) => k + 1);
            selectGlobeNode(0);
          }}
          aria-label="Reset 3D globe camera"
          className="flex items-center justify-center h-9 w-9 rounded-full border border-[#FFFFFF]/25 bg-[#000000]/85 backdrop-blur-md text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Pure White & Black Interactive 3D Globe Canvas */}
      <Canvas
        key={resetKey}
        camera={{ position: [0, 0.25, 5.45], fov: 44 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        className="touch-none"
      >
        <color attach="background" args={["#000000"]} />
        <PureMonochromeGlobeScene
          selectedIndex={selectedIndex}
          onSelectIndex={selectGlobeNode}
          paused={paused}
          pointerOffset={pointerOffset}
          isMobile={isMobile}
          resetTrigger={resetKey}
        />
      </Canvas>

      {/* Coordinate Readout & Interactive Node Selector */}
      <div className="absolute inset-x-4 bottom-4 z-10 flex flex-col gap-2 pointer-events-none">
        <div className="pointer-events-auto rounded-2xl border border-[#FFFFFF]/20 bg-[#000000]/82 backdrop-blur-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <Globe2 className="h-4 w-4 text-[#FFFFFF] shrink-0 mt-0.5" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#FFFFFF]">
                  {activeNode.label}
                </span>
                <span className="type-micro text-[#FFFFFF]/70">
                  · {activeNode.domain}
                </span>
              </div>
              <p className="text-[11px] text-[#FFFFFF]/75 leading-snug mt-0.5">
                {activeNode.focus}
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#FFFFFF]/65 shrink-0">
            DRAG / TOUCH TO ORBIT
          </span>
        </div>

        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {GLOBE_NODES.map((node, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => selectGlobeNode(idx)}
                className={`px-2.5 py-1 rounded-full text-[10px] tracking-[0.12em] uppercase transition-all cursor-pointer border ${
                  active
                    ? "bg-[#FFFFFF] text-[#000000] border-[#FFFFFF] font-semibold"
                    : "bg-[#000000]/75 text-[#FFFFFF]/80 border-[#FFFFFF]/25 hover:border-[#FFFFFF]"
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
