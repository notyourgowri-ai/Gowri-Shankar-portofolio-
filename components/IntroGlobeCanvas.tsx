"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface IntroGlobeCanvasProps {
  elapsedMsRef: React.MutableRefObject<number>;
  viewportTier: "mobile" | "tablet" | "desktop";
  onReady?: () => void;
  onWebGLError?: () => void;
}

const WHITE = "#FFFFFF";
const LAVENDER = "#D7C3FF";
const PURPLE = "#8055D9";
const DEEP_PURPLE = "#32145F";
const BLACK = "#000000";

function createParticleSprite(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.85)");
  grad.addColorStop(0.7, "rgba(255,255,255,0.22)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function clamp01(value: number): number {
  return value <= 0 ? 0 : value >= 1 ? 1 : value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function seededRandom(seed: number): number {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function latLonToVec3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function pushPolylineToSegments(out: number[], pts: THREE.Vector3[]) {
  for (let i = 0; i < pts.length - 1; i++) {
    out.push(pts[i].x, pts[i].y, pts[i].z);
    out.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
  }
}

interface ParticleDatum {
  startPos: THREE.Vector3;
  spherePos: THREE.Vector3;
  orbitRadius: number;
  orbitSpeed: number;
  orbitPhase: number;
  orbitTiltX: number;
  orbitTiltZ: number;
  explodeDir: THREE.Vector3;
}

function IntroUniverseScene({
  elapsedMsRef,
  viewportTier,
  onReady,
}: {
  elapsedMsRef: React.MutableRefObject<number>;
  viewportTier: "mobile" | "tablet" | "desktop";
  onReady?: () => void;
}) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const globeGroupRef = useRef<THREE.Group>(null);
  const trailGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pulseMeshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const readyNotifiedRef = useRef(false);

  const isMobile = viewportTier === "mobile";
  const isTablet = viewportTier === "tablet";

  const globeRadius = isMobile ? 1.12 : isTablet ? 1.28 : 1.36;
  const globeCenterY = isMobile ? 0.72 : isTablet ? 0.62 : 0.6;
  const particleCount = isMobile ? 180 : isTablet ? 300 : 420;

  // Deterministic particle choreography across Scenes 1-5
  const { particleData, particleGeo, particleMat, particleTex } = useMemo(() => {
    const data: ParticleDatum[] = [];
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colDeep = new THREE.Color(DEEP_PURPLE);
    const colPurple = new THREE.Color(PURPLE);
    const colLav = new THREE.Color(LAVENDER);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const tex = createParticleSprite();

    for (let i = 0; i < particleCount; i++) {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 211);
      const r4 = seededRandom(i + 313);

      const y = 1 - (i / (particleCount - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const surfaceOffset = globeRadius * (1.0 + r1 * 0.16);
      const spherePos = new THREE.Vector3(
        Math.cos(theta) * radAtY * surfaceOffset,
        y * surfaceOffset,
        Math.sin(theta) * radAtY * surfaceOffset
      );

      const startPos = new THREE.Vector3(
        (isMobile ? 2.4 : 4.5) * (r2 * 2 - 1),
        (isMobile ? 2.8 : 2.6) * (r3 * 2 - 1),
        2.2 * (r4 * 2 - 1)
      );

      positions[i * 3] = startPos.x;
      positions[i * 3 + 1] = startPos.y;
      positions[i * 3 + 2] = startPos.z;

      // High-contrast purple, deep purple, and lavender orbs readable on white sky
      const c = r1 < 0.35 ? colDeep : r1 < 0.78 ? colPurple : colLav;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      data.push({
        startPos,
        spherePos,
        orbitRadius: globeRadius * (1.22 + r2 * 1.05),
        orbitSpeed: (0.95 + r3 * 1.2) * (r4 > 0.15 ? 1 : -1),
        orbitPhase: r1 * Math.PI * 2,
        orbitTiltX: (r2 - 0.5) * 1.35,
        orbitTiltZ: (r3 - 0.5) * 1.1,
        explodeDir: spherePos.clone().normalize().multiplyScalar(3.4 + r4 * 2.5),
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: isMobile ? 0.12 : 0.105,
      map: tex ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return { particleData: data, particleGeo: geo, particleMat: mat, particleTex: tex };
  }, [globeRadius, isMobile, particleCount]);

  // Batched globe geometries & materials (minimizes WebGL draw calls to stay ultra-fast)
  const { globeResources, nodeVecs, arcCurves } = useMemo(() => {
    const outerCoreGeo = new THREE.SphereGeometry(globeRadius * 0.985, 36, 36);
    const outerCoreMat = new THREE.MeshStandardMaterial({
      color: BLACK,
      roughness: 0.75,
      metalness: 0.18,
      transparent: true,
      opacity: 0,
    });

    const innerCoreGeo = new THREE.SphereGeometry(globeRadius * 0.72, 20, 20);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: BLACK,
      transparent: true,
      opacity: 0,
    });

    const wireGeo = new THREE.IcosahedronGeometry(globeRadius, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: WHITE,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });

    // Batched graticule latitude + longitude LineSegments (1 single draw call)
    const gratPositions: number[] = [];
    const latAngles = [-60, -30, 0, 30, 60];
    const r = globeRadius * 1.004;
    latAngles.forEach((lat) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const y = Math.cos(phi) * r;
      const rad = Math.sin(phi) * r;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const theta = (i / 48) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * rad, y, Math.sin(theta) * rad));
      }
      pushPolylineToSegments(gratPositions, pts);
    });

    const lonSteps = isMobile ? 8 : 12;
    for (let l = 0; l < lonSteps; l++) {
      const lon = (l / lonSteps) * Math.PI;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const phi = (i / 40) * Math.PI;
        pts.push(
          new THREE.Vector3(
            Math.sin(phi) * Math.cos(lon) * r,
            Math.cos(phi) * r,
            Math.sin(phi) * Math.sin(lon) * r
          )
        );
      }
      pushPolylineToSegments(gratPositions, pts);
    }

    const graticuleGeo = new THREE.BufferGeometry();
    graticuleGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gratPositions, 3)
    );
    const graticuleMat = new THREE.LineBasicMaterial({
      color: WHITE,
      transparent: true,
      opacity: 0,
    });

    // Nodes & batched surface connecting arcs (1 single draw call)
    const coords: Array<[number, number]> = [
      [13.08, 80.27],
      [10.94, 76.74],
      [51.5, -0.12],
      [37.77, -122.42],
      [35.68, 139.69],
      [1.35, 103.82],
      [48.85, 2.35],
      [-33.86, 151.21],
      [25.2, 55.27],
      [40.71, -74.0],
    ];
    const vecs = coords.map(([lat, lon]) => latLonToVec3(lat, lon, globeRadius * 1.015));
    const pairs: Array<[number, number]> = [
      [0, 1],
      [0, 8],
      [8, 2],
      [2, 9],
      [9, 3],
      [1, 5],
      [5, 4],
      [5, 7],
      [6, 0],
    ];

    const arcPositions: number[] = [];
    const curves = pairs.map(([from, to]) => {
      const a = vecs[from];
      const b = vecs[to];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const distRatio = a.distanceTo(b) / (globeRadius * 2);
      mid.normalize().multiplyScalar(globeRadius + 0.24 * (0.45 + distRatio));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      pushPolylineToSegments(arcPositions, curve.getPoints(24));
      return curve;
    });

    const arcsGeo = new THREE.BufferGeometry();
    arcsGeo.setAttribute("position", new THREE.Float32BufferAttribute(arcPositions, 3));
    const arcsMat = new THREE.LineBasicMaterial({
      color: WHITE,
      transparent: true,
      opacity: 0,
    });

    // Batched Scene 2 orbital light trails (1 single draw call with vertex colors)
    const trailPositions: number[] = [];
    const trailColors: number[] = [];
    const cPurple = new THREE.Color(PURPLE);
    const cLav = new THREE.Color(LAVENDER);
    const trailCount = isMobile ? 4 : 6;
    for (let idx = 0; idx < trailCount; idx++) {
      const trRad = globeRadius * (1.28 + idx * 0.14);
      const rotX = 0.45 * Math.sin(idx * 1.7);
      const rotZ = 0.65 * Math.cos(idx * 1.3);
      const euler = new THREE.Euler(rotX, 0, rotZ);
      const arcSpan = Math.PI * (0.85 + (idx % 2) * 0.35);
      const startAngle = idx * 1.1;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 32; s++) {
        const a = startAngle + (s / 32) * arcSpan;
        pts.push(
          new THREE.Vector3(Math.cos(a) * trRad, 0, Math.sin(a) * trRad).applyEuler(euler)
        );
      }
      const tc = idx % 2 === 0 ? cPurple : cLav;
      for (let i = 0; i < pts.length - 1; i++) {
        trailPositions.push(pts[i].x, pts[i].y, pts[i].z);
        trailPositions.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
        trailColors.push(tc.r, tc.g, tc.b, tc.r, tc.g, tc.b);
      }
    }

    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute("position", new THREE.Float32BufferAttribute(trailPositions, 3));
    trailGeo.setAttribute("color", new THREE.Float32BufferAttribute(trailColors, 3));
    const trailMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
    });

    // Fine orbital rings framing the globe
    const ring1Geo = new THREE.TorusGeometry(globeRadius * 1.24, 0.009, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: LAVENDER,
      transparent: true,
      opacity: 0,
    });

    const ring2Geo = new THREE.TorusGeometry(globeRadius * 1.39, 0.0065, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: PURPLE,
      transparent: true,
      opacity: 0,
    });

    const nodeGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: WHITE,
      transparent: true,
      opacity: 0,
    });

    const pulseGeo = new THREE.SphereGeometry(0.022, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: WHITE,
      transparent: true,
      opacity: 0,
    });

    return {
      globeResources: {
        outerCoreGeo,
        outerCoreMat,
        innerCoreGeo,
        innerCoreMat,
        wireGeo,
        wireMat,
        graticuleGeo,
        graticuleMat,
        arcsGeo,
        arcsMat,
        trailGeo,
        trailMat,
        ring1Geo,
        ring1Mat,
        ring2Geo,
        ring2Mat,
        nodeGeo,
        nodeMat,
        pulseGeo,
        pulseMat,
      },
      nodeVecs: vecs,
      arcCurves: curves,
    };
  }, [globeRadius, isMobile]);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
      particleMat.dispose();
      particleTex?.dispose();
      Object.values(globeResources).forEach((res) => {
        if (typeof (res as { dispose?: () => void }).dispose === "function") {
          (res as { dispose: () => void }).dispose();
        }
      });
    };
  }, [globeResources, particleGeo, particleMat, particleTex]);

  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const orbitVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!readyNotifiedRef.current) {
      readyNotifiedRef.current = true;
      onReady?.();
    }

    const t = elapsedMsRef.current / 1000;

    // Scene 1: 0.0 -> 1.0  (white opening, inward particle drift)
    // Scene 2: 1.0 -> 2.15 (particle universe orbital rotation + purple trails)
    // Scene 3: 1.95 -> 3.05 (holographic globe formation)
    // Scene 4: 2.65 -> 4.65 (globe serenade + letter-by-letter name below)
    // Scene 5: 4.65 -> 5.45 (particle dispersion + white-purple light wash)

    const appearFactor = smoothstep(0.02, 0.55, t);
    const orbitFactor = smoothstep(0.45, 1.35, t);
    const sphereFactor = smoothstep(1.45, 2.55, t);
    const globeFadeIn = smoothstep(1.55, 2.65, t);
    const trailOpacity =
      smoothstep(0.55, 1.15, t) * (1 - smoothstep(2.75, 3.85, t));
    const disperseFactor = smoothstep(4.65, 5.45, t);
    const exitFade = 1 - smoothstep(4.75, 5.45, t);

    const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const p = particleData[i];
      const angle = p.orbitPhase + t * p.orbitSpeed;
      const ox = Math.cos(angle) * p.orbitRadius;
      const ozRaw = Math.sin(angle) * p.orbitRadius;
      const oy = ozRaw * Math.sin(p.orbitTiltX);
      const oz = ozRaw * Math.cos(p.orbitTiltX);
      orbitVec.set(
        ox * Math.cos(p.orbitTiltZ) - oy * Math.sin(p.orbitTiltZ),
        ox * Math.sin(p.orbitTiltZ) + oy * Math.cos(p.orbitTiltZ),
        oz
      );

      tempVec.lerpVectors(p.startPos, orbitVec, orbitFactor);
      if (orbitFactor < 1) {
        tempVec.multiplyScalar(1 - smoothstep(0, 1.0, t) * 0.25);
      }
      tempVec.lerp(p.spherePos, sphereFactor);

      if (disperseFactor > 0) {
        tempVec.addScaledVector(p.explodeDir, disperseFactor * 1.15);
      }

      posArr[i * 3] = tempVec.x;
      posArr[i * 3 + 1] = tempVec.y;
      posArr[i * 3 + 2] = tempVec.z;
    }
    posAttr.needsUpdate = true;
    particleMat.opacity = appearFactor * (0.9 - sphereFactor * 0.22) * exitFade;

    const globeScale = 0.84 + globeFadeIn * 0.16 + disperseFactor * 0.12;
    if (globeGroupRef.current) {
      globeGroupRef.current.scale.setScalar(globeScale);
      globeGroupRef.current.rotation.y = 0.35 + t * 0.25;
      globeGroupRef.current.rotation.x = Math.sin(t * 0.45) * 0.08;
    }

    if (masterGroupRef.current) {
      masterGroupRef.current.rotation.y = t * 0.12;
    }

    globeResources.outerCoreMat.opacity = globeFadeIn * 0.94 * exitFade;
    globeResources.innerCoreMat.opacity = globeFadeIn * 0.98 * exitFade;
    globeResources.wireMat.opacity = globeFadeIn * 0.24 * exitFade;
    globeResources.graticuleMat.opacity = globeFadeIn * 0.48 * exitFade;
    globeResources.arcsMat.opacity = globeFadeIn * 0.62 * exitFade;
    globeResources.trailMat.opacity = trailOpacity * 0.68 * exitFade;
    globeResources.nodeMat.opacity = globeFadeIn * 0.96 * exitFade;
    globeResources.pulseMat.opacity = globeFadeIn * 0.95 * exitFade;
    globeResources.ring1Mat.opacity = smoothstep(2.15, 3.1, t) * 0.68 * exitFade;
    globeResources.ring2Mat.opacity = smoothstep(2.35, 3.2, t) * 0.46 * exitFade;

    if (trailGroupRef.current) {
      trailGroupRef.current.visible = trailOpacity > 0.01 && exitFade > 0.01;
      trailGroupRef.current.rotation.y = t * 0.95;
      trailGroupRef.current.rotation.z = t * 0.22;
      trailGroupRef.current.scale.setScalar(1.0 - sphereFactor * 0.15);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += 0.004;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= 0.003;
    }

    arcCurves.forEach((curve, idx) => {
      const pulse = pulseMeshRefs.current[idx];
      if (!pulse) return;
      const u = (t * 0.42 + idx * 0.14) % 1;
      curve.getPoint(u, pulse.position);
      pulse.visible = globeFadeIn > 0.2 && exitFade > 0.05;
    });
  });

  return (
    <group position={[0, globeCenterY, 0]}>
      <ambientLight intensity={0.95} color={WHITE} />
      <pointLight position={[4, 4, 5]} intensity={1.8} color={WHITE} />
      <pointLight position={[-4, -3, 3]} intensity={1.2} color={LAVENDER} />

      <group ref={masterGroupRef}>
        <points geometry={particleGeo} material={particleMat} />
      </group>

      <group ref={trailGroupRef} visible={false}>
        <lineSegments
          geometry={globeResources.trailGeo}
          material={globeResources.trailMat}
        />
      </group>

      <group ref={globeGroupRef}>
        <mesh
          geometry={globeResources.outerCoreGeo}
          material={globeResources.outerCoreMat}
        />
        <mesh
          geometry={globeResources.innerCoreGeo}
          material={globeResources.innerCoreMat}
        />
        <mesh
          geometry={globeResources.wireGeo}
          material={globeResources.wireMat}
        />
        <lineSegments
          geometry={globeResources.graticuleGeo}
          material={globeResources.graticuleMat}
        />
        <lineSegments
          geometry={globeResources.arcsGeo}
          material={globeResources.arcsMat}
        />

        {arcCurves.map((_, idx) => (
          <mesh
            key={`pulse-${idx}`}
            ref={(el) => {
              pulseMeshRefs.current[idx] = el;
            }}
            geometry={globeResources.pulseGeo}
            material={globeResources.pulseMat}
            visible={false}
          />
        ))}

        {nodeVecs.map((v, idx) => (
          <mesh
            key={`node-${idx}`}
            position={v}
            geometry={globeResources.nodeGeo}
            material={globeResources.nodeMat}
          />
        ))}
      </group>

      <mesh
        ref={ring1Ref}
        rotation={[Math.PI * 0.38, Math.PI * 0.14, 0]}
        geometry={globeResources.ring1Geo}
        material={globeResources.ring1Mat}
      />
      <mesh
        ref={ring2Ref}
        rotation={[Math.PI * 0.56, -Math.PI * 0.22, 0]}
        geometry={globeResources.ring2Geo}
        material={globeResources.ring2Mat}
      />
    </group>
  );
}

export default function IntroGlobeCanvas({
  elapsedMsRef,
  viewportTier,
  onReady,
  onWebGLError,
}: IntroGlobeCanvasProps) {
  const cameraZ =
    viewportTier === "mobile" ? 10.6 : viewportTier === "tablet" ? 8.4 : 7.6;

  return (
    <Canvas
      camera={{ position: [0, 0, cameraZ], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onWebGLError?.();
        });
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <IntroUniverseScene
        elapsedMsRef={elapsedMsRef}
        viewportTier={viewportTier}
        onReady={onReady}
      />
    </Canvas>
  );
}
