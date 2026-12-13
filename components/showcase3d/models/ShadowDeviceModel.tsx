"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createChamferedEnclosureShape(width: number, height: number, chamfer: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  s.moveTo(-hw + chamfer, -hh);
  s.lineTo(hw - chamfer, -hh);
  s.lineTo(hw, -hh + chamfer);
  s.lineTo(hw, hh - chamfer);
  s.lineTo(hw - chamfer, hh);
  s.lineTo(-hw + chamfer, hh);
  s.lineTo(-hw, hh - chamfer);
  s.lineTo(-hw, -hh + chamfer);
  s.closePath();
  return s;
}

function paintShadowTftCanvas(
  canvas: HTMLCanvasElement,
  angleRad: number,
  listeningDemo: boolean,
  profileIndex: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#08030A";
  ctx.fillRect(0, 0, w, h);

  // Subtle crimson-dark radial display depth matching hardware prototype
  const rad = ctx.createRadialGradient(w / 2, h * 0.44, 12, w / 2, h * 0.44, 195);
  rad.addColorStop(0, listeningDemo ? "rgba(220,38,38,0.42)" : "rgba(185,28,28,0.28)");
  rad.addColorStop(0.55, "rgba(127,29,29,0.16)");
  rad.addColorStop(1, "rgba(8,3,10,0)");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h * 0.43;

  // Outer crimson iris ring
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);

  const eyeGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 108);
  eyeGrad.addColorStop(0, "#7F1D1D");
  eyeGrad.addColorStop(0.65, "#DC2626");
  eyeGrad.addColorStop(0.92, "#991B1B");
  eyeGrad.addColorStop(1, "#000000");

  ctx.fillStyle = eyeGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 108, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#140407";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 108, 0, Math.PI * 2);
  ctx.stroke();

  // Inner tomoe orbital track
  ctx.strokeStyle = "#1A0508";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.stroke();

  // 3 Sharingan-inspired radial tomoe motifs
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const tx = Math.cos(a) * 62;
    const ty = Math.sin(a) * 62;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(a + Math.PI * 0.45);
    ctx.fillStyle = "#080203";
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.quadraticCurveTo(22, -6, 20, -22);
    ctx.quadraticCurveTo(10, -10, 2, -9);
    ctx.fill();
    ctx.restore();
  }

  // Center pupil
  ctx.fillStyle = "#040103";
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Header & Status Pill
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 18px monospace";
  ctx.fillText(`PROFILE 0${profileIndex}`, 24, 38);

  ctx.fillStyle = listeningDemo ? "#FFFFFF" : "rgba(248,113,113,0.92)";
  ctx.font = "600 17px monospace";
  ctx.fillText(
    listeningDemo ? "DEMO · LISTENING" : "DEMO · IDLE READY",
    w - 200,
    38
  );

  // SHADOW logotype bottom + waveform strip
  ctx.fillStyle = "#EF4444";
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SHADOW", cx, h - 52);

  if (listeningDemo) {
    const bars = 15;
    for (let b = 0; b < bars; b++) {
      const bx = cx - (bars - 1) * 9 + b * 18;
      const bh = 10 + Math.abs(Math.sin(angleRad * 4 + b * 0.7)) * 22;
      ctx.fillStyle = "#FCA5A5";
      ctx.fillRect(bx - 3, h - 30 - bh / 2, 6, bh);
    }
  } else {
    ctx.fillStyle = "rgba(243,237,255,0.68)";
    ctx.font = "500 15px monospace";
    ctx.fillText('WAKE WORD: "SHADOW" · CONCEPT PREVIEW', cx, h - 22);
  }
  ctx.textAlign = "left";
}

export function ShadowDeviceModel({
  selectedHotspotId,
  exploded,
  paused,
  listeningDemo,
}: {
  selectedHotspotId: string | null;
  exploded: boolean;
  paused: boolean;
  listeningDemo: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const frontBezelRef = useRef<THREE.Group>(null);
  const topMicGroupRef = useRef<THREE.Group>(null);
  const internalGroupRef = useRef<THREE.Group>(null);
  const waveRing1Ref = useRef<THREE.Mesh>(null);
  const waveRing2Ref = useRef<THREE.Mesh>(null);
  const ledLeftMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ledRightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const eyeAngleRef = useRef(0);
  const frameAccumRef = useRef(0);

  const effectiveExploded = exploded || selectedHotspotId === "esp32-s3";

  const { tftCanvas, tftTexture, enclosureGeo } = useMemo(() => {
    const tCanvas = document.createElement("canvas");
    tCanvas.width = 512;
    tCanvas.height = 384;
    paintShadowTftCanvas(tCanvas, 0, false, 1);

    const tTex = new THREE.CanvasTexture(tCanvas);
    tTex.colorSpace = THREE.SRGBColorSpace;
    tTex.needsUpdate = true;

    const encShape = createChamferedEnclosureShape(2.42, 1.28, 0.22);
    const encGeo = new THREE.ExtrudeGeometry(encShape, {
      depth: 1.08,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 4,
    });
    encGeo.center();

    return { tftCanvas: tCanvas, tftTexture: tTex, enclosureGeo: encGeo };
  }, []);

  useEffect(() => {
    paintShadowTftCanvas(tftCanvas, eyeAngleRef.current, listeningDemo, 1);
    tftTexture.needsUpdate = true;
  }, [tftCanvas, tftTexture, listeningDemo]);

  useEffect(() => {
    return () => {
      tftTexture.dispose();
      enclosureGeo.dispose();
    };
  }, [tftTexture, enclosureGeo]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-6 * dt);
    const t = clock.getElapsedTime();

    if (rootRef.current && !paused) {
      rootRef.current.rotation.y = Math.sin(t * 0.3) * 0.16;
    }

    // Repaint Sharingan eye iris smoothly at ~24fps to stay lightweight
    if (!paused) {
      eyeAngleRef.current += dt * (listeningDemo ? 1.4 : 0.45);
      frameAccumRef.current += dt;
      if (frameAccumRef.current >= 0.042) {
        frameAccumRef.current = 0;
        paintShadowTftCanvas(tftCanvas, eyeAngleRef.current, listeningDemo, 1);
        tftTexture.needsUpdate = true;
      }
    }

    // Exploded view transitions: front screen forward, mic/top up, interior PCB lifted cleanly
    if (frontBezelRef.current) {
      frontBezelRef.current.position.z = THREE.MathUtils.lerp(
        frontBezelRef.current.position.z,
        effectiveExploded ? 1.28 : 0.56,
        alpha
      );
    }
    if (topMicGroupRef.current) {
      topMicGroupRef.current.position.y = THREE.MathUtils.lerp(
        topMicGroupRef.current.position.y,
        effectiveExploded ? 1.55 : 0.68,
        alpha
      );
    }
    if (internalGroupRef.current) {
      internalGroupRef.current.position.y = THREE.MathUtils.lerp(
        internalGroupRef.current.position.y,
        effectiveExploded ? 0.88 : 0.0,
        alpha
      );
      internalGroupRef.current.position.z = THREE.MathUtils.lerp(
        internalGroupRef.current.position.z,
        effectiveExploded ? 0.14 : 0.0,
        alpha
      );
    }

    // Subtle vocal sound-wave rings above top mic during Listening demo
    if (waveRing1Ref.current && waveRing2Ref.current) {
      const active = listeningDemo || selectedHotspotId === "microphone";
      const s1 = active ? 1 + ((t * 0.9) % 1) * 0.85 : 1;
      const s2 = active ? 1 + ((t * 0.9 + 0.5) % 1) * 0.85 : 1;
      waveRing1Ref.current.scale.setScalar(s1);
      waveRing2Ref.current.scale.setScalar(s2);
      waveRing1Ref.current.visible = active;
      waveRing2Ref.current.visible = active;
    }

    // Subtle status LED strip pulse
    const pulse = listeningDemo ? 1.15 + Math.sin(t * 5) * 0.35 : 0.72;
    if (ledLeftMatRef.current) ledLeftMatRef.current.emissiveIntensity = pulse;
    if (ledRightMatRef.current) ledRightMatRef.current.emissiveIntensity = pulse;
  });

  return (
    <group ref={rootRef} position={[0, 0.08, 0]}>
      {/* Main Angular Matte-Black Desktop Enclosure */}
      <mesh geometry={enclosureGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={effectiveExploded ? "#2C184A" : "#17171B"}
          roughness={0.58}
          metalness={0.18}
          transparent={effectiveExploded}
          opacity={effectiveExploded ? 0.22 : 1}
        />
      </mesh>

      {/* Rear USB-C Power Port & MicroSD Slot Housing Details */}
      <mesh position={[0, -0.34, -0.58]}>
        <boxGeometry args={[0.24, 0.08, 0.04]} />
        <meshStandardMaterial color="#8055D9" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.42, -0.34, -0.58]}>
        <boxGeometry args={[0.3, 0.06, 0.04]} />
        <meshStandardMaterial color="#B8C0CC" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Internal Electronics Layer (ESP32-S3, MAX98357A Audio Amp, Speaker Driver, MicroSD Module) */}
      <group ref={internalGroupRef}>
        {/* ESP32-S3 Development Board */}
        <group position={[0, 0.08, -0.05]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.05, 0.58]} />
            <meshStandardMaterial
              color={selectedHotspotId === "esp32-s3" ? "#4C258C" : "#111827"}
              roughness={0.42}
              metalness={0.25}
            />
          </mesh>
          <mesh position={[-0.1, 0.05, 0]} castShadow>
            <boxGeometry args={[0.38, 0.045, 0.34]} />
            <meshStandardMaterial color="#D1D5DB" metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Gold GPIO Headers */}
          {[-0.23, 0.23].map((pz, i) => (
            <mesh key={i} position={[0, 0.036, pz]}>
              <boxGeometry args={[0.84, 0.03, 0.045]} />
              <meshStandardMaterial color="#EAB308" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* MAX98357A Blue Audio Amplifier PCB */}
        <mesh position={[-0.68, -0.22, -0.04]} castShadow>
          <boxGeometry args={[0.38, 0.045, 0.38]} />
          <meshStandardMaterial color="#1D4ED8" roughness={0.35} metalness={0.28} />
        </mesh>

        {/* Internal Acoustic Speaker Cone */}
        <group position={[-0.78, -0.24, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.25, 0.21, 0.16, 24]} />
            <meshStandardMaterial color="#27272A" metalness={0.5} roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
            <meshStandardMaterial color="#52525B" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>

        {/* MicroSD Reader PCB Module */}
        <mesh position={[0.68, -0.22, -0.06]} castShadow>
          <boxGeometry args={[0.42, 0.04, 0.36]} />
          <meshStandardMaterial color="#1E40AF" roughness={0.35} />
        </mesh>
      </group>

      {/* Front Faceplate: Colour TFT Display, Screws, Perforated Grille, Emblem & Vertical LEDs */}
      <group ref={frontBezelRef} position={[0, 0, 0.56]}>
        {/* Recessed Colour TFT Display Frame */}
        <group position={[0.32, 0.02, 0.02]}>
          <mesh castShadow>
            <boxGeometry args={[1.42, 0.98, 0.05]} />
            <meshStandardMaterial color="#09090B" roughness={0.25} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[1.32, 0.9]} />
            <meshStandardMaterial
              map={tftTexture}
              emissive="#FFFFFF"
              emissiveMap={tftTexture}
              emissiveIntensity={0.52}
              roughness={0.2}
            />
          </mesh>
          {/* 4 Corner Display Hex Screws */}
          {[
            [-0.65, 0.43],
            [0.65, 0.43],
            [-0.65, -0.43],
            [0.65, -0.43],
          ].map(([sx, sy], idx) => (
            <mesh key={idx} position={[sx, sy, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 0.015, 6]} />
              <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* Left Circular Perforated Speaker Grille + Sharingan Emblem Ring */}
        <group position={[-0.78, 0, 0.03]}>
          {/* Backlit Emblem Halo Above Grille */}
          <mesh position={[0, 0.24, 0]}>
            <torusGeometry args={[0.14, 0.028, 12, 32]} />
            <meshStandardMaterial
              color="#DC2626"
              emissive="#DC2626"
              emissiveIntensity={listeningDemo ? 1.2 : 0.75}
            />
          </mesh>
          <mesh position={[0, 0.24, -0.005]}>
            <circleGeometry args={[0.12, 24]} />
            <meshStandardMaterial color="#180508" roughness={0.35} />
          </mesh>

          {/* Speaker Perforation Matrix Grille */}
          <mesh position={[0, -0.22, 0]}>
            <circleGeometry args={[0.24, 32]} />
            <meshStandardMaterial color="#09090B" roughness={0.7} />
          </mesh>
          {[-0.1, 0, 0.1].map((gx, ix) =>
            [-0.1, 0, 0.1].map((gy, iy) => (
              <mesh key={`${ix}-${iy}`} position={[gx, -0.22 + gy, 0.006]}>
                <circleGeometry args={[0.02, 10]} />
                <meshBasicMaterial color="#000000" />
              </mesh>
            ))
          )}
        </group>

        {/* Left & Right Vertical Edge Illumination Light Guides */}
        <mesh position={[-1.08, 0.02, 0.025]} rotation={[0, 0, -0.05]}>
          <boxGeometry args={[0.038, 0.88, 0.035]} />
          <meshStandardMaterial
            ref={ledLeftMatRef}
            color="#EF4444"
            emissive="#DC2626"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[1.08, 0.02, 0.025]} rotation={[0, 0, 0.05]}>
          <boxGeometry args={[0.038, 0.88, 0.035]} />
          <meshStandardMaterial
            ref={ledRightMatRef}
            color="#EF4444"
            emissive="#DC2626"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Top-Mounted Windscreen Microphone Capsule + Acoustic Sound Waves */}
      <group ref={topMicGroupRef} position={[0, 0.68, 0.08]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.075, 0.14, 16]} />
          <meshStandardMaterial color="#27272A" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.24, 0]} castShadow>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial color="#18181B" roughness={0.94} metalness={0.04} />
        </mesh>

        {/* Concentric Vocal Sound-Wave Visualization Rings */}
        <mesh ref={waveRing1Ref} position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.25, 0.009, 10, 48]} />
          <meshBasicMaterial color="#8055D9" transparent opacity={0.68} />
        </mesh>
        <mesh ref={waveRing2Ref} position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.35, 0.007, 10, 48]} />
          <meshBasicMaterial color="#D7C3FF" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}
