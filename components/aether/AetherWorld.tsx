"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  AREAS,
  CRYSTALS,
  TEMPLE_OBELISKS,
  type AreaId,
} from "@/data/aetherWorld";
import { aetherSound } from "./sound";
import { GameCanvas } from "./GameCanvas";
import { GameHUD, type ObjectiveItem } from "./GameHUD";
import { GameLoadingScreen, GamePauseMenu } from "./GameMenu";
import { MobileControls } from "./MobileControls";
import type {
  CameraAngles,
  InputState,
  NearbyInteractable,
} from "./PlayerController";

export default function AetherWorld({ onClose }: { onClose: () => void }) {
  const [webglOk, setWebglOk] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(25);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highQuality, setHighQuality] = useState(true);
  const [sensitivity, setSensitivity] = useState(1.0);

  const [currentArea, setCurrentArea] = useState<AreaId>("arrival");
  const [discoveredAreas, setDiscoveredAreas] = useState<Set<AreaId>>(
    () => new Set(["arrival"])
  );
  const [collectedCrystals, setCollectedCrystals] = useState<Set<string>>(
    () => new Set()
  );
  const [activatedPortals, setActivatedPortals] = useState<Set<string>>(
    () => new Set()
  );
  const [activatedObelisks, setActivatedObelisks] = useState<Set<string>>(
    () => new Set()
  );
  const [nearby, setNearby] = useState<NearbyInteractable>(null);
  const [compassState, setCompassState] = useState<{
    yaw: number;
    nearestAngle: number | null;
  }>({ yaw: 0, nearestAngle: null });
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(
    null
  );

  const toastTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const inputRef = useRef<InputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    jumpRequested: false,
    joyX: 0,
    joyY: 0,
  });
  const cameraAnglesRef = useRef<CameraAngles>({ yaw: 0, pitch: 0.34 });
  const teleportRef = useRef<[number, number, number] | null>(null);
  const interactTriggerRef = useRef<boolean>(false);

  const vaultOpen = activatedObelisks.size >= TEMPLE_OBELISKS.length;

  const showToast = useCallback((title: string, subtitle: string) => {
    setToast({ title, subtitle });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  // Check WebGL & adaptive mobile defaults on mount
  useEffect(() => {
    document.body.setAttribute("data-aether-active", "true");
    document.body.style.overflow = "hidden";

    if (window.innerWidth < 768) {
      setHighQuality(false);
    }

    try {
      const c = document.createElement("canvas");
      const gl =
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }

    const progressTimer = window.setInterval(() => {
      setLoadProgress((p) => (p < 88 ? p + 12 : p));
    }, 120);

    return () => {
      window.clearInterval(progressTimer);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      document.body.removeAttribute("data-aether-active");
      document.body.style.overflow = "";
      aetherSound.dispose();
    };
  }, []);

  // Keyboard Listeners (WASD, Arrows, Shift, Space, E, Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (started) setPaused((p) => !p);
        return;
      }
      if (!started || paused) return;

      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") inputRef.current.forward = true;
      if (k === "s" || e.key === "ArrowDown") inputRef.current.backward = true;
      if (k === "a" || e.key === "ArrowLeft") inputRef.current.left = true;
      if (k === "d" || e.key === "ArrowRight") inputRef.current.right = true;
      if (e.key === "Shift") inputRef.current.sprint = true;
      if (e.code === "Space") {
        e.preventDefault();
        inputRef.current.jumpRequested = true;
      }
      if (k === "e") {
        interactTriggerRef.current = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") inputRef.current.forward = false;
      if (k === "s" || e.key === "ArrowDown") inputRef.current.backward = false;
      if (k === "a" || e.key === "ArrowLeft") inputRef.current.left = false;
      if (k === "d" || e.key === "ArrowRight") inputRef.current.right = false;
      if (e.key === "Shift") inputRef.current.sprint = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [started, paused]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    aetherSound.setEnabled(next);
  };

  const handleCollectCrystal = useCallback(
    (crystalId: string) => {
      setCollectedCrystals((prev) => {
        if (prev.has(crystalId)) return prev;
        const next = new Set(prev);
        next.add(crystalId);
        aetherSound.playCrystalCollect();
        const crystal = CRYSTALS.find((c) => c.id === crystalId);
        showToast(
          crystal?.title ?? "Magical Crystal Found",
          `Crystal Collected · ${next.size} / ${CRYSTALS.length}`
        );
        if (next.size === 5) {
          aetherSound.playObjectiveComplete();
        }
        return next;
      });
    },
    [showToast]
  );

  const handleAreaChange = useCallback(
    (areaId: AreaId) => {
      setCurrentArea(areaId);
      setDiscoveredAreas((prev) => {
        if (prev.has(areaId)) return prev;
        const next = new Set(prev);
        next.add(areaId);
        showToast(AREAS[areaId].name, "New Floating Realm Discovered");
        if (next.size === 4) {
          aetherSound.playObjectiveComplete();
        }
        return next;
      });
    },
    [showToast]
  );

  const handleInteract = useCallback(
    (item: NonNullable<NearbyInteractable>) => {
      if (item.kind === "portal") {
        const portal = item.data;
        aetherSound.playPortalWarp();
        setActivatedPortals((prev) => {
          const next = new Set(prev);
          next.add(portal.id);
          return next;
        });
        teleportRef.current = portal.destination;
        handleAreaChange(portal.targetAreaId);
        showToast(portal.name, portal.label);
      } else if (item.kind === "obelisk") {
        const ob = item.data;
        setActivatedObelisks((prev) => {
          if (prev.has(ob.id)) return prev;
          const next = new Set(prev);
          next.add(ob.id);
          aetherSound.playPortalWarp();
          if (next.size >= TEMPLE_OBELISKS.length) {
            aetherSound.playObjectiveComplete();
            showToast(
              "Ancient Temple Vault Unsealed",
              "All 3 Resonance Obelisks Harmonized"
            );
          } else {
            showToast(
              ob.label,
              `Obelisk Resonating (${next.size}/${TEMPLE_OBELISKS.length})`
            );
          }
          return next;
        });
      }
    },
    [showToast, handleAreaChange]
  );

  const handleResetWorld = () => {
    setCollectedCrystals(new Set());
    setActivatedPortals(new Set());
    setActivatedObelisks(new Set());
    setDiscoveredAreas(new Set(["arrival"]));
    setCurrentArea("arrival");
    cameraAnglesRef.current = { yaw: 0, pitch: 0.34 };
    teleportRef.current = AREAS.arrival.spawnPoint;
    setPaused(false);
    showToast("Aether World Reset", "Returned to The Arrival Island");
  };

  const objectives: ObjectiveItem[] = useMemo(
    () => [
      {
        id: "obj-crystals",
        label: "Find 5 Magical Crystals",
        progress: `${Math.min(5, collectedCrystals.size)}/5`,
        completed: collectedCrystals.size >= 5,
      },
      {
        id: "obj-portal",
        label: "Activate an Ancient Portal",
        progress: activatedPortals.size > 0 ? "1/1" : "0/1",
        completed: activatedPortals.size > 0,
      },
      {
        id: "obj-temple",
        label: "Unseal Hidden Temple Vault",
        progress: `${activatedObelisks.size}/3`,
        completed: vaultOpen,
      },
      {
        id: "obj-islands",
        label: "Explore All Floating Islands",
        progress: `${discoveredAreas.size}/4`,
        completed: discoveredAreas.size >= 4,
      },
    ],
    [collectedCrystals.size, activatedPortals.size, activatedObelisks.size, vaultOpen, discoveredAreas.size]
  );

  if (!webglOk) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#32145F] text-[#FFFFFF] px-6 text-center">
        <h2 className="font-serif text-4xl">AETHER WORLD</h2>
        <p className="mt-4 max-w-md text-sm text-[#D7C3FF] leading-relaxed">
          WebGL 3D rendering is unavailable in this browser environment. Please enable hardware acceleration or use a modern WebGL-capable browser to explore Aether World.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-8 rounded-full bg-[#FFFFFF] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#32145F] cursor-pointer"
        >
          Return to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#32145F] overflow-hidden select-none"
      onPointerDown={(e) => {
        if (!started || paused) return;
        dragStateRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!started || paused || !dragStateRef.current.active) return;
        const dx = e.clientX - dragStateRef.current.lastX;
        const dy = e.clientY - dragStateRef.current.lastY;
        dragStateRef.current.lastX = e.clientX;
        dragStateRef.current.lastY = e.clientY;
        cameraAnglesRef.current.yaw -= dx * 0.0055 * sensitivity;
        cameraAnglesRef.current.pitch = Math.max(
          0.12,
          Math.min(1.05, cameraAnglesRef.current.pitch + dy * 0.0045 * sensitivity)
        );
      }}
      onPointerUp={() => {
        dragStateRef.current.active = false;
      }}
      onPointerCancel={() => {
        dragStateRef.current.active = false;
      }}
    >
      <GameCanvas
        paused={!started || paused}
        highQuality={highQuality}
        vaultOpen={vaultOpen}
        collectedCrystals={collectedCrystals}
        activatedPortals={activatedPortals}
        activatedObelisks={activatedObelisks}
        inputRef={inputRef}
        cameraAnglesRef={cameraAnglesRef}
        teleportRef={teleportRef}
        interactTriggerRef={interactTriggerRef}
        sensitivity={sensitivity}
        onCollectCrystal={handleCollectCrystal}
        onAreaChange={handleAreaChange}
        onNearbyChange={setNearby}
        onInteract={handleInteract}
        onCompassUpdate={(yaw, nearestAngle) =>
          setCompassState({ yaw, nearestAngle })
        }
        onFallRespawn={() =>
          showToast("Returned to Solid Marble", "Aether currents caught your fall")
        }
        onCanvasCreated={() => {
          setLoadProgress(100);
          setSceneReady(true);
        }}
      />

      {/* Initial Loading & Entry Screen */}
      <AnimatePresence>
        {!started && (
          <GameLoadingScreen
            progress={loadProgress}
            sceneReady={sceneReady}
            onStart={() => {
              setStarted(true);
              aetherSound.playPortalWarp();
              const isTouch =
                typeof window !== "undefined" &&
                (window.innerWidth < 768 || navigator.maxTouchPoints > 0);
              showToast(
                "The Arrival Island",
                isTouch
                  ? "Use Joystick to Move · Swipe Sky to Look · Step Onto Portals"
                  : "WASD Move · Space Jump · Drag Mouse Look · E at Portals"
              );
            }}
            onExit={onClose}
          />
        )}
      </AnimatePresence>

      {/* In-Game HUD + Mobile Touch Controls */}
      {started && (
        <>
          <GameHUD
            currentArea={currentArea}
            collectedCount={collectedCrystals.size}
            totalCrystals={CRYSTALS.length}
            compassYaw={compassState.yaw}
            nearestCrystalAngle={compassState.nearestAngle}
            objectives={objectives}
            nearby={nearby}
            toast={toast}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onOpenPause={() => setPaused(true)}
            onReturnToPortfolio={onClose}
            onTriggerInteract={() => {
              interactTriggerRef.current = true;
            }}
          />

          <MobileControls
            inputRef={inputRef}
            nearby={nearby}
            onTriggerInteract={() => {
              interactTriggerRef.current = true;
            }}
          />
        </>
      )}

      {/* Pause & Settings Menu */}
      <AnimatePresence>
        {started && paused && (
          <GamePauseMenu
            soundEnabled={soundEnabled}
            highQuality={highQuality}
            sensitivity={sensitivity}
            onToggleSound={handleToggleSound}
            onToggleQuality={() => setHighQuality((q) => !q)}
            onChangeSensitivity={setSensitivity}
            onResume={() => setPaused(false)}
            onResetWorld={handleResetWorld}
            onExit={onClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
