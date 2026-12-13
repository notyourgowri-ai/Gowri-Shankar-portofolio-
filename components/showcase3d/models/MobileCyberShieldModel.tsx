"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

function createShieldShape(width: number, height: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  s.moveTo(0, hh);
  s.lineTo(hw * 0.92, hh * 0.72);
  s.quadraticCurveTo(hw, -hh * 0.25, 0, -hh);
  s.quadraticCurveTo(-hw, -hh * 0.25, -hw * 0.92, hh * 0.72);
  s.closePath();
  return s;
}

function drawPhoneDashboardCanvas(
  canvas: HTMLCanvasElement,
  selectedHotspotId: string | null
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Deep dark obsidian-navy cybersecurity UI background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#120624");
  bg.addColorStop(0.5, "#1E0B3B");
  bg.addColorStop(1, "#0B0417");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top bezel Dynamic Island pill
  ctx.fillStyle = "#040208";
  ctx.beginPath();
  ctx.roundRect(w / 2 - 58, 16, 116, 28, 14);
  ctx.fill();

  // Status icons
  ctx.fillStyle = "#F3EDFF";
  ctx.font = "600 18px sans-serif";
  ctx.fillText("9:41", 34, 36);
  ctx.fillText("5G · 98%", w - 108, 36);

  // Brand header
  ctx.fillStyle = "#D7C3FF";
  ctx.font = "700 28px sans-serif";
  ctx.fillText("MobileCyberShield", 34, 98);
  ctx.fillStyle = "rgba(215,195,255,0.72)";
  ctx.font = "500 15px sans-serif";
  ctx.fillText("CONCEPT UI · SAFETY ARCHITECTURE", 34, 124);

  // Main Protection Hero Banner
  const heroHighlight =
    selectedHotspotId === "shield" || selectedHotspotId === "security-dashboard";
  ctx.fillStyle = heroHighlight ? "rgba(128,85,217,0.38)" : "rgba(255,255,255,0.07)";
  ctx.strokeStyle = heroHighlight ? "#D7C3FF" : "rgba(215,195,255,0.28)";
  ctx.lineWidth = heroHighlight ? 3 : 1.5;
  ctx.beginPath();
  ctx.roundRect(30, 152, w - 60, 158, 22);
  ctx.fill();
  ctx.stroke();

  // Shield crest icon inside card
  ctx.fillStyle = "#8055D9";
  ctx.beginPath();
  ctx.arc(88, 230, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(74, 230);
  ctx.lineTo(84, 240);
  ctx.lineTo(103, 218);
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("Protection Concept", 136, 218);
  ctx.fillStyle = "#D7C3FF";
  ctx.font = "400 16px sans-serif";
  ctx.fillText("Heuristic screening & user guidance", 136, 248);
  ctx.fillStyle = "rgba(215,195,255,0.6)";
  ctx.font = "500 13px monospace";
  ctx.fillText("STATUS: CONCEPT MODEL", 136, 276);

  // Module Grid (matching MobileCyberShield image modules)
  const modules = [
    { key: "sms-scanner", title: "SMS Protection", tag: "Smishing Cues" },
    { key: "url-scanner", title: "URL Scanner", tag: "Domain Hygiene" },
    { key: "fraud", title: "Fraud Detection", tag: "Pattern Alert" },
    { key: "otp", title: "OTP Protection", tag: "Code Guard" },
    { key: "apps", title: "App Security", tag: "Permission View" },
    { key: "alerts", title: "Threat Alerts", tag: "Activity Feed" },
  ];

  modules.forEach((mod, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cardW = (w - 78) / 2;
    const cardH = 128;
    const cx = 30 + col * (cardW + 18);
    const cy = 336 + row * (cardH + 16);

    const isFocused =
      selectedHotspotId === mod.key ||
      (selectedHotspotId === "security-dashboard" && idx === 5);

    ctx.fillStyle = isFocused ? "rgba(128,85,217,0.45)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = isFocused ? "#FFFFFF" : "rgba(215,195,255,0.22)";
    ctx.lineWidth = isFocused ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.roundRect(cx, cy, cardW, cardH, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#8055D9";
    ctx.beginPath();
    ctx.roundRect(cx + 16, cy + 16, 34, 34, 10);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 18px sans-serif";
    ctx.fillText(mod.title, cx + 16, cy + 82);
    ctx.fillStyle = "#D7C3FF";
    ctx.font = "400 14px sans-serif";
    ctx.fillText(mod.tag, cx + 16, cy + 106);
  });

  // Awareness Centre Footer Strip
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.roundRect(30, 774, w - 60, 110, 20);
  ctx.fill();
  ctx.fillStyle = "#D7C3FF";
  ctx.font = "600 16px sans-serif";
  ctx.fillText("Digital Safety Awareness Centre", 52, 816);
  ctx.fillStyle = "rgba(243,237,255,0.75)";
  ctx.font = "400 14px sans-serif";
  ctx.fillText("Tap modules in 3D hotspots to inspect role", 52, 846);
}

function drawHudTileTexture(title: string, subtitle: string, tag: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#1F0A3D";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#D7C3FF";
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, c.width - 16, c.height - 16);

    ctx.fillStyle = "#D7C3FF";
    ctx.font = "600 22px monospace";
    ctx.fillText(tag.toUpperCase(), 36, 60);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 38px sans-serif";
    ctx.fillText(title, 36, 128);

    ctx.fillStyle = "rgba(243,237,255,0.85)";
    ctx.font = "400 24px sans-serif";
    ctx.fillText(subtitle, 36, 186);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function MobileCyberShieldModel({
  selectedHotspotId,
  exploded,
  paused,
}: {
  selectedHotspotId: string | null;
  exploded: boolean;
  paused: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const shieldRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const screenGlassRef = useRef<THREE.Mesh>(null);
  const oledLayerRef = useRef<THREE.Mesh>(null);
  const backPanelRef = useRef<THREE.Group>(null);
  const smsCardRef = useRef<THREE.Mesh>(null);
  const urlCardRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Reusable screen canvas + texture
  const { screenCanvas, screenTexture, smsTex, urlTex, geos } = useMemo(() => {
    const sCanvas = document.createElement("canvas");
    sCanvas.width = 512;
    sCanvas.height = 960;
    drawPhoneDashboardCanvas(sCanvas, null);

    const sTex = new THREE.CanvasTexture(sCanvas);
    sTex.colorSpace = THREE.SRGBColorSpace;
    sTex.needsUpdate = true;

    const frameShape = createRoundedRectShape(1.18, 2.38, 0.14);
    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 4,
    });
    frameGeo.center();

    const shieldOuterGeo = new THREE.ExtrudeGeometry(createShieldShape(0.74, 0.88), {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 3,
    });
    shieldOuterGeo.center();

    const shieldInnerGeo = new THREE.ExtrudeGeometry(createShieldShape(0.56, 0.68), {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    shieldInnerGeo.center();

    const camBumpGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.46, 0.54, 0.08), {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    camBumpGeo.center();

    // Orbiting protective particles
    const pCount = 90;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const a = (i / pCount) * Math.PI * 2;
      const r = 1.35 + ((i * 7) % 11) * 0.055;
      pPositions[i * 3] = Math.cos(a) * r;
      pPositions[i * 3 + 1] = ((i % 9) - 4) * 0.24;
      pPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));

    const smsT = drawHudTileTexture(
      "SMS Protection",
      "Screens urgent OTP & link text",
      "Module 01"
    );
    const urlT = drawHudTileTexture(
      "URL Scanner",
      "Inspects scheme & IP hosts",
      "Module 02"
    );

    return {
      screenCanvas: sCanvas,
      screenTexture: sTex,
      smsTex: smsT,
      urlTex: urlT,
      geos: { frameGeo, shieldOuterGeo, shieldInnerGeo, camBumpGeo, pGeo },
    };
  }, []);

  // Re-paint OLED dashboard whenever active hotspot highlights a module
  useEffect(() => {
    drawPhoneDashboardCanvas(screenCanvas, selectedHotspotId);
    screenTexture.needsUpdate = true;
  }, [screenCanvas, screenTexture, selectedHotspotId]);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      smsTex.dispose();
      urlTex.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos, screenTexture, smsTex, urlTex]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    if (rootRef.current && !paused) {
      rootRef.current.rotation.y = Math.sin(t * 0.35) * 0.14;
    }

    if (shieldRef.current) {
      const targetX = exploded ? -1.78 : -1.35;
      const targetY = 0.44 + Math.sin(t * 1.45) * 0.07;
      shieldRef.current.position.x = THREE.MathUtils.lerp(
        shieldRef.current.position.x,
        targetX,
        1 - Math.exp(-6 * dt)
      );
      shieldRef.current.position.y = targetY;
      shieldRef.current.rotation.y = 0.28 + Math.sin(t * 0.8) * 0.12;
    }

    if (ring1Ref.current && !paused) {
      ring1Ref.current.rotation.z += dt * 0.35;
    }
    if (ring2Ref.current && !paused) {
      ring2Ref.current.rotation.z -= dt * 0.25;
    }
    if (particlesRef.current && !paused) {
      particlesRef.current.rotation.y = t * 0.16;
    }

    // Exploded view Z separation
    const alpha = 1 - Math.exp(-6 * dt);
    if (screenGlassRef.current) {
      screenGlassRef.current.position.z = THREE.MathUtils.lerp(
        screenGlassRef.current.position.z,
        exploded ? 0.42 : 0.072,
        alpha
      );
    }
    if (oledLayerRef.current) {
      oledLayerRef.current.position.z = THREE.MathUtils.lerp(
        oledLayerRef.current.position.z,
        exploded ? 0.24 : 0.068,
        alpha
      );
    }
    if (backPanelRef.current) {
      backPanelRef.current.position.z = THREE.MathUtils.lerp(
        backPanelRef.current.position.z,
        exploded ? -0.32 : -0.068,
        alpha
      );
    }
    if (smsCardRef.current) {
      smsCardRef.current.position.x = THREE.MathUtils.lerp(
        smsCardRef.current.position.x,
        exploded ? 1.72 : 1.32,
        alpha
      );
      smsCardRef.current.position.y = 0.62 + Math.sin(t * 1.2) * 0.04;
    }
    if (urlCardRef.current) {
      urlCardRef.current.position.x = THREE.MathUtils.lerp(
        urlCardRef.current.position.x,
        exploded ? 1.72 : 1.32,
        alpha
      );
      urlCardRef.current.position.y = -0.36 + Math.cos(t * 1.2) * 0.04;
    }
  });

  const phoneHighlighted = selectedHotspotId === "smartphone" || selectedHotspotId === "security-dashboard";
  const shieldHighlighted = selectedHotspotId === "shield";

  return (
    <group ref={rootRef} position={[0, 0.05, 0]}>
      {/* Primary Smartphone Chassis */}
      <group>
        <mesh geometry={geos.frameGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={phoneHighlighted ? "#4B2586" : "#251E33"}
            metalness={0.86}
            roughness={0.22}
          />
        </mesh>

        {/* Side Hardware Buttons */}
        <mesh position={[0.615, 0.32, 0]} castShadow>
          <boxGeometry args={[0.025, 0.24, 0.032]} />
          <meshStandardMaterial color="#8055D9" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.615, 0.42, 0]} castShadow>
          <boxGeometry args={[0.022, 0.16, 0.03]} />
          <meshStandardMaterial color="#5A4E75" metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh position={[-0.615, 0.18, 0]} castShadow>
          <boxGeometry args={[0.022, 0.16, 0.03]} />
          <meshStandardMaterial color="#5A4E75" metalness={0.8} roughness={0.28} />
        </mesh>

        {/* OLED Display Texture */}
        <mesh ref={oledLayerRef} position={[0, 0, 0.068]}>
          <planeGeometry args={[1.09, 2.24]} />
          <meshStandardMaterial
            map={screenTexture}
            emissive="#FFFFFF"
            emissiveMap={screenTexture}
            emissiveIntensity={0.45}
            roughness={0.35}
            metalness={0.05}
          />
        </mesh>

        {/* Outer Glossy Glass Panel */}
        <mesh ref={screenGlassRef} position={[0, 0, 0.072]}>
          <planeGeometry args={[1.11, 2.26]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.14}
            roughness={0.08}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.06}
            reflectivity={0.95}
          />
        </mesh>

        {/* Rear Matte Glass & Camera Bump Assembly */}
        <group ref={backPanelRef} position={[0, 0, -0.068]} rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[1.1, 2.26]} />
            <meshPhysicalMaterial
              color="#32145F"
              roughness={0.45}
              metalness={0.22}
              clearcoat={0.5}
            />
          </mesh>

          <group position={[0.25, 0.72, 0.022]}>
            <mesh geometry={geos.camBumpGeo} castShadow>
              <meshStandardMaterial color="#180930" metalness={0.75} roughness={0.25} />
            </mesh>
            {[
              [-0.1, 0.12],
              [0.1, 0.02],
              [-0.1, -0.12],
            ].map(([lx, ly], idx) => (
              <group key={idx} position={[lx, ly, 0.024]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.02, 24]} />
                  <meshStandardMaterial color="#D7C3FF" metalness={0.9} roughness={0.15} />
                </mesh>
                <mesh position={[0, 0, 0.011]}>
                  <circleGeometry args={[0.05, 24]} />
                  <meshPhysicalMaterial
                    color="#0B0417"
                    roughness={0.05}
                    clearcoat={1}
                    metalness={0.3}
                  />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      </group>

      {/* Floating Layered 3D Security Shield */}
      <group ref={shieldRef} position={[-1.35, 0.44, 0.25]} rotation={[0, 0.28, 0]}>
        <mesh geometry={geos.shieldOuterGeo} castShadow>
          <meshStandardMaterial
            color={shieldHighlighted ? "#FFFFFF" : "#8055D9"}
            metalness={0.68}
            roughness={0.24}
          />
        </mesh>
        <mesh geometry={geos.shieldInnerGeo} position={[0, 0, 0.032]}>
          <meshPhysicalMaterial
            color="#32145F"
            roughness={0.16}
            metalness={0.15}
            transmission={0.35}
            clearcoat={0.9}
          />
        </mesh>
        <mesh position={[0, 0.04, 0.07]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial
            color="#D7C3FF"
            emissive="#8055D9"
            emissiveIntensity={0.45}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Floating Module Cards */}
      <mesh
        ref={smsCardRef}
        position={[1.32, 0.62, 0.2]}
        rotation={[0, -0.26, 0]}
        castShadow
      >
        <boxGeometry args={[0.92, 0.46, 0.028]} />
        <meshStandardMaterial
          map={smsTex}
          emissive={selectedHotspotId === "sms-scanner" ? "#8055D9" : "#FFFFFF"}
          emissiveMap={smsTex}
          emissiveIntensity={selectedHotspotId === "sms-scanner" ? 0.55 : 0.25}
          roughness={0.28}
        />
      </mesh>

      <mesh
        ref={urlCardRef}
        position={[1.32, -0.36, 0.22]}
        rotation={[0, -0.26, 0]}
        castShadow
      >
        <boxGeometry args={[0.92, 0.46, 0.028]} />
        <meshStandardMaterial
          map={urlTex}
          emissive={selectedHotspotId === "url-scanner" ? "#8055D9" : "#FFFFFF"}
          emissiveMap={urlTex}
          emissiveIntensity={selectedHotspotId === "url-scanner" ? 0.55 : 0.25}
          roughness={0.28}
        />
      </mesh>

      {/* Concentric Protective Scanning Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.42, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.012, 14, 96]} />
        <meshBasicMaterial color="#8055D9" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI * 0.54, -0.25, 0]}>
        <torusGeometry args={[1.76, 0.008, 12, 96]} />
        <meshBasicMaterial color="#32145F" transparent opacity={0.32} />
      </mesh>

      {/* Ambient Protective Particles */}
      <points ref={particlesRef} geometry={geos.pGeo}>
        <pointsMaterial
          size={0.04}
          color="#8055D9"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
