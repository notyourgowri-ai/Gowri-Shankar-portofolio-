"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ACHIEVEMENTS,
  COLLECTIBLES,
  COMPANIONS,
  CRAFTING_RECIPES,
  DUNGEON_MAP,
  ITEM_MAP,
  MINI_GAMES,
  PLAYABLE_CHARACTERS,
  QUESTS,
  REGIONS,
  TEMPLE_OBELISKS,
  VEHICLES,
  WEATHER_LABELS,
  createNewSaveSlot,
  deleteSaveSlotFromStorage,
  getLastActiveSlotId,
  loadAllSaveSlots,
  saveSlotToStorage,
  type BackpackId,
  type CharacterAppearance,
  type CharacterPreset,
  type CollectibleDefinition,
  type CompanionId,
  type DungeonId,
  type GameSettings,
  type HatId,
  type InventoryItemDefinition,
  type MapMarker,
  type MiniGameId,
  type NpcDefinition,
  type NpcDialogueChoice,
  type OutfitId,
  type PetAccessoryId,
  type PhotoEntry,
  type PlayableCharacterId,
  type PropertyId,
  type PropertySaveState,
  type RegionId,
  type SaveSlotData,
  type SeasonType,
  type TimeOfDayPhase,
  type VehicleId,
  type WeatherType,
} from "@/data/aetherWorld";
import { aetherSound } from "./sound";
import { GameCanvas } from "./GameCanvas";
import { GameHUD, type ObjectiveItem } from "./GameHUD";
import { GameLoadingScreen, GamePauseMenu } from "./GameMenu";
import { MobileControls } from "./MobileControls";
import { CharacterAndPetModal } from "./CharacterAndPetModal";
import {
  HomeCraftingAndShopModal,
  type HubTab,
} from "./HomeCraftingAndShopModal";
import {
  WorldSystemsModal,
  type SystemsTab,
} from "./WorldSystemsModal";
import { MiniGamesAndDungeonsModal } from "./MiniGamesAndDungeonsModal";
import { PhotoModeOverlay } from "./PhotoModeOverlay";
import type {
  CameraAngles,
  InputState,
  NearbyInteractable,
} from "./PlayerController";

type ActiveModalState =
  | null
  | { type: "character"; tab: "character" | "pets" }
  | {
      type: "hub";
      tab: HubTab;
      shopKind?: InventoryItemDefinition["shopKinds"][number];
      propertyId?: PropertyId;
    }
  | { type: "systems"; tab: SystemsTab; npcId?: string | null }
  | { type: "dungeon"; dungeonId: DungeonId }
  | { type: "minigame"; miniGameId: MiniGameId };

export default function AetherWorld({ onClose }: { onClose: () => void }) {
  const [webglOk, setWebglOk] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(30);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [photoMode, setPhotoMode] = useState(false);
  const [photoFilter, setPhotoFilter] = useState<PhotoEntry["filter"]>("none");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [saveSlots, setSaveSlots] = useState<(SaveSlotData | null)[]>([null, null, null]);
  const [save, setSave] = useState<SaveSlotData>(() => createNewSaveSlot(1));

  const [activeModal, setActiveModal] = useState<ActiveModalState>(null);
  const [nearby, setNearby] = useState<NearbyInteractable>(null);
  const [gatheredNodes, setGatheredNodes] = useState<Set<string>>(() => new Set());
  const [petPlayPulseTime, setPetPlayPulseTime] = useState(0);
  const [potionBuffs, setPotionBuffs] = useState({
    swiftUntil: 0,
    featherUntil: 0,
    compassUntil: 0,
  });

  const [compassState, setCompassState] = useState<{
    yaw: number;
    nearestAngle: number | null;
    pos: [number, number, number];
  }>({ yaw: 0, nearestAngle: null, pos: [...REGIONS.celestia.spawnPoint] });

  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);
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
  const captureRequestRef = useRef<((dataUrl: string) => void) | null>(null);

  const vaultOpen = save.activatedObelisks.length >= TEMPLE_OBELISKS.length;

  const showToast = useCallback((title: string, subtitle: string) => {
    setToast({ title, subtitle });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3400);
  }, []);

  // Reconcile quest completions, XP/level, companion/cosmetic unlocks, and achievements cleanly
  const reconcileProgression = useCallback(
    (draft: SaveSlotData): SaveSlotData => {
      let next = { ...draft };
      const completed = new Set(next.completedQuests);
      const active = new Set(next.activeQuests);
      const progress = { ...next.questProgress };
      const outfits = new Set<OutfitId>(next.unlockedOutfits);
      const hats = new Set<HatId>(next.unlockedHats);
      const backpacks = new Set<BackpackId>(next.unlockedBackpacks);
      const companions = { ...next.companions };

      let bonusShards = 0;
      let bonusXp = 0;

      for (const q of QUESTS) {
        if (completed.has(q.id)) continue;
        if (q.prerequisiteQuestId && !completed.has(q.prerequisiteQuestId)) continue;

        let current = progress[q.id] ?? 0;
        if (q.objectiveType === "visit-region") {
          current =
            q.targetId === "any-count"
              ? next.discoveredRegions.length
              : next.discoveredRegions.includes(q.targetId as RegionId)
              ? 1
              : 0;
        } else if (q.objectiveType === "activate-obelisk") {
          current = next.activatedObelisks.length;
        } else if (q.objectiveType === "clear-dungeon") {
          current = next.clearedDungeons.includes(q.targetId as DungeonId) ? 1 : 0;
        } else if (q.objectiveType === "collect-category") {
          current = COLLECTIBLES.filter(
            (c) => c.category === q.targetId && next.collectedIds.includes(c.id)
          ).length;
        } else if (q.objectiveType === "play-minigame") {
          current = (next.completedMiniGames[q.targetId] ?? 0) > 0 ? 1 : 0;
        } else if (q.objectiveType === "photo-count") {
          current =
            q.targetId === "wildlife"
              ? next.photographedWildlife.length
              : next.photos.length;
        } else if (q.objectiveType === "complete-event") {
          current = next.completedEvents.length;
        } else if (q.objectiveType === "talk-npc") {
          current = Object.keys(next.npcFriendship).length;
        }

        progress[q.id] = current;
        if (current >= q.targetCount) {
          completed.add(q.id);
          active.delete(q.id);
          bonusShards += q.rewardShards;
          bonusXp += q.rewardXp;
          if (q.unlockOutfitId) outfits.add(q.unlockOutfitId);
          if (q.unlockHatId) hats.add(q.unlockHatId);
          if (q.unlockBackpackId) backpacks.add(q.unlockBackpackId);
          if (q.unlockCompanionId && companions[q.unlockCompanionId]) {
            companions[q.unlockCompanionId] = {
              ...companions[q.unlockCompanionId],
              discovered: true,
              affection: Math.max(companions[q.unlockCompanionId].affection, 25),
            };
          }
        }
      }

      if (bonusShards > 0) {
        next.shards += bonusShards;
        next.xp += bonusXp;
        next.level = Math.floor(next.xp / 200) + 1;
        aetherSound.playObjectiveComplete();
      }

      const achUnlocked = new Set(next.achievementsUnlocked);
      const checkAch = (id: string, cond: boolean) => {
        if (cond && !achUnlocked.has(id)) {
          achUnlocked.add(id);
          const def = ACHIEVEMENTS.find((a) => a.id === id);
          if (def) next.shards += def.rewardShards;
        }
      };

      checkAch("ach-first-crystal", next.collectedIds.length >= 1);
      checkAch("ach-obelisk-master", next.activatedObelisks.length >= 3);
      checkAch("ach-seven-realms", next.discoveredRegions.length >= 7);
      checkAch("ach-all-14-realms", next.discoveredRegions.length >= 14);
      checkAch("ach-quest-5", completed.size >= 5);
      checkAch("ach-lost-light", completed.has("q-main-5"));
      checkAch(
        "ach-pet-collector",
        Object.values(companions).filter((c) => c.discovered).length >= 3
      );
      checkAch("ach-photographer", next.photos.length >= 3 || next.photographedWildlife.length >= 3);
      checkAch("ach-minigame-champ", Object.keys(next.completedMiniGames).length >= 4);
      checkAch("ach-socialite", Object.keys(next.npcFriendship).length >= 4);
      checkAch(
        "ach-architect",
        Object.values(next.properties).some((p) => p.furniture.length >= 6) ||
          Object.values(next.properties).filter((p) => p.owned).length >= 2
      );

      if (completed.has("q-main-5")) {
        next.worldFlags = { ...next.worldFlags, lost_light_finale: true };
      }
      if (next.activatedObelisks.length >= 3) {
        next.worldFlags = { ...next.worldFlags, vault_unsealed: true };
      }

      return {
        ...next,
        completedQuests: Array.from(completed),
        activeQuests: Array.from(active),
        questProgress: progress,
        unlockedOutfits: Array.from(outfits),
        unlockedHats: Array.from(hats),
        unlockedBackpacks: Array.from(backpacks),
        companions,
        achievementsUnlocked: Array.from(achUnlocked),
      };
    },
    []
  );

  // Initialize WebGL check & save slots
  useEffect(() => {
    document.body.setAttribute("data-aether-active", "true");
    document.body.style.overflow = "hidden";

    const slots = loadAllSaveSlots();
    setSaveSlots(slots);
    const lastId = getLastActiveSlotId();
    if (slots[lastId - 1]) {
      setSave(slots[lastId - 1]!);
    } else if (window.innerWidth < 768) {
      setSave((s) => ({
        ...s,
        settings: { ...s.settings, highQuality: false },
      }));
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
      setLoadProgress((p) => (p < 90 ? p + 15 : p));
    }, 110);

    return () => {
      window.clearInterval(progressTimer);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      document.body.removeAttribute("data-aether-active");
      document.body.style.overflow = "";
      aetherSound.dispose();
    };
  }, []);

  // Audio volume sync
  useEffect(() => {
    aetherSound.setVolumes(
      save.settings.masterVolume,
      save.settings.musicVolume,
      save.settings.sfxVolume
    );
  }, [save.settings.masterVolume, save.settings.musicVolume, save.settings.sfxVolume]);

  // Living World Clock & Dynamic Weather Progression
  useEffect(() => {
    if (!started || paused) return;
    const id = window.setInterval(() => {
      setSave((prev) => {
        const nextMinutes = (prev.timeMinutes + 1) % 1440;
        let nextWeather = prev.weather;
        let nextSeason: SeasonType = prev.season;

        // Every ~120 game-minutes refresh weather flavor organically by biome
        if (nextMinutes % 120 === 0) {
          if (prev.currentRegion === "frostpeak" || prev.season === "winter") {
            nextWeather = Math.random() > 0.4 ? "snow" : "clear";
          } else if (prev.currentRegion === "sunset-desert") {
            nextWeather = Math.random() > 0.45 ? "sunset-glow" : "windy";
          } else {
            const pool: WeatherType[] = ["clear", "cloudy", "rain", "windy", "fog"];
            nextWeather = pool[Math.floor(Math.random() * pool.length)];
          }
        }
        return { ...prev, timeMinutes: nextMinutes, weather: nextWeather, season: nextSeason };
      });
    }, 1400);
    return () => window.clearInterval(id);
  }, [started, paused]);

  // Auto-save every 20 seconds
  useEffect(() => {
    if (!started) return;
    const id = window.setInterval(() => {
      saveSlotToStorage(save);
      setSaveSlots(loadAllSaveSlots());
    }, 20000);
    return () => window.clearInterval(id);
  }, [started, save]);

  // Keyboard Listeners (WASD + custom bindings + Shortcuts M/Q/C/B/P/V/Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (activeModal) {
          setActiveModal(null);
        } else if (photoMode) {
          setPhotoMode(false);
        } else if (started) {
          setPaused((p) => !p);
        }
        return;
      }
      if (!started || paused || activeModal) return;

      const k = e.key.toLowerCase();
      const s = save.settings;
      if (k === s.keyForward || e.key === "ArrowUp") inputRef.current.forward = true;
      if (k === s.keyBackward || e.key === "ArrowDown") inputRef.current.backward = true;
      if (k === s.keyLeft || e.key === "ArrowLeft") inputRef.current.left = true;
      if (k === s.keyRight || e.key === "ArrowRight") inputRef.current.right = true;
      if (e.key === "Shift") inputRef.current.sprint = true;
      if (e.code === "Space" || k === s.keyJump) {
        e.preventDefault();
        inputRef.current.jumpRequested = true;
      }
      if (k === s.keyInteract) interactTriggerRef.current = true;
      if (k === "m") setActiveModal({ type: "systems", tab: "map" });
      if (k === "q") setActiveModal({ type: "systems", tab: "quests" });
      if (k === "c") setActiveModal({ type: "character", tab: "character" });
      if (k === "b") setActiveModal({ type: "hub", tab: "shop" });
      if (k === "p") setPhotoMode((pm) => !pm);
      if (k === "v" && save.activeVehicleId) {
        setSave((prev) => ({ ...prev, activeVehicleId: null }));
        showToast("Vehicle Parked", "Now exploring on foot");
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const s = save.settings;
      if (k === s.keyForward || e.key === "ArrowUp") inputRef.current.forward = false;
      if (k === s.keyBackward || e.key === "ArrowDown") inputRef.current.backward = false;
      if (k === s.keyLeft || e.key === "ArrowLeft") inputRef.current.left = false;
      if (k === s.keyRight || e.key === "ArrowRight") inputRef.current.right = false;
      if (e.key === "Shift") inputRef.current.sprint = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [started, paused, activeModal, photoMode, save.settings, save.activeVehicleId, showToast]);

  const handleCollectItem = useCallback(
    (item: CollectibleDefinition) => {
      setSave((prev) => {
        if (prev.collectedIds.includes(item.id)) return prev;
        aetherSound.playCrystalCollect();
        const next = reconcileProgression({
          ...prev,
          collectedIds: [...prev.collectedIds, item.id],
          shards: prev.shards + 35,
          xp: prev.xp + 25,
        });
        showToast(item.title, `${item.category} Collected · ${next.collectedIds.length}/${COLLECTIBLES.length}`);
        return next;
      });
    },
    [reconcileProgression, showToast]
  );

  const handleRegionChange = useCallback(
    (regionId: RegionId) => {
      setSave((prev) => {
        const isNew = !prev.discoveredRegions.includes(regionId);
        const discovered = isNew ? [...prev.discoveredRegions, regionId] : prev.discoveredRegions;
        if (isNew) {
          showToast(REGIONS[regionId].name, `New Floating Realm Discovered · ${discovered.length}/14`);
        }
        return reconcileProgression({
          ...prev,
          currentRegion: regionId,
          discoveredRegions: discovered,
        });
      });
    },
    [reconcileProgression, showToast]
  );

  const handleInteract = useCallback(
    (item: NonNullable<NearbyInteractable>) => {
      if (item.kind === "portal") {
        const portal = item.data;
        aetherSound.playPortalWarp();
        teleportRef.current = portal.destination;
        setSave((prev) => {
          const isNew = !prev.discoveredRegions.includes(portal.targetRegionId);
          return reconcileProgression({
            ...prev,
            currentRegion: portal.targetRegionId,
            playerPosition: [...portal.destination],
            discoveredRegions: isNew
              ? [...prev.discoveredRegions, portal.targetRegionId]
              : prev.discoveredRegions,
            activatedPortals: prev.activatedPortals.includes(portal.id)
              ? prev.activatedPortals
              : [...prev.activatedPortals, portal.id],
          });
        });
        showToast(portal.name, portal.label);
      } else if (item.kind === "obelisk") {
        const ob = item.data;
        setSave((prev) => {
          if (prev.activatedObelisks.includes(ob.id)) return prev;
          const nextObs = [...prev.activatedObelisks, ob.id];
          aetherSound.playPortalWarp();
          if (nextObs.length >= TEMPLE_OBELISKS.length) {
            showToast("Ancient Temple Vault Unsealed", "All 3 Resonance Obelisks Harmonized");
          } else {
            showToast(ob.label, `Obelisk Resonating (${nextObs.length}/${TEMPLE_OBELISKS.length})`);
          }
          return reconcileProgression({ ...prev, activatedObelisks: nextObs });
        });
      } else if (item.kind === "npc") {
        aetherSound.playUiChime();
        setActiveModal({ type: "systems", tab: "npc", npcId: item.data.id });
      } else if (item.kind === "station") {
        const st = item.data;
        aetherSound.playUiChime();
        if (st.kind === "wardrobe") setActiveModal({ type: "character", tab: "character" });
        else if (st.kind === "crafting") setActiveModal({ type: "hub", tab: "crafting" });
        else if (st.kind === "home")
          setActiveModal({ type: "hub", tab: "housing", propertyId: st.refId as PropertyId });
        else if (st.kind === "shop" || st.kind === "cafe")
          setActiveModal({
            type: "hub",
            tab: "shop",
            shopKind: st.refId as InventoryItemDefinition["shopKinds"][number],
          });
        else if (st.kind === "museum") setActiveModal({ type: "hub", tab: "museum" });
        else if (st.kind === "dungeon" && st.refId)
          setActiveModal({ type: "dungeon", dungeonId: st.refId as DungeonId });
        else if (
          (st.kind === "minigame" || st.kind === "fishing" || st.kind === "board-game" || st.kind === "trivia") &&
          st.refId
        )
          setActiveModal({ type: "minigame", miniGameId: st.refId as MiniGameId });
        else setActiveModal({ type: "systems", tab: "map" });
      } else if (item.kind === "resource") {
        const res = item.data;
        setGatheredNodes((prev) => new Set(prev).add(res.id));
        const bonusHerb =
          res.resourceType === "herb" && save.weather === "rain" ? 2 : 1;
        aetherSound.playCraftSpark();
        setSave((prev) => {
          const nextQty = (prev.inventory[res.itemId] ?? 0) + bonusHerb;
          const qp = { ...prev.questProgress };
          for (const q of QUESTS) {
            if (q.objectiveType === "gather-resource" && q.targetId === res.itemId) {
              qp[q.id] = (qp[q.id] ?? 0) + bonusHerb;
            }
          }
          return reconcileProgression({
            ...prev,
            inventory: { ...prev.inventory, [res.itemId]: nextQty },
            questProgress: qp,
            xp: prev.xp + 15,
          });
        });
        showToast(res.label, `Harvested +${bonusHerb} ${ITEM_MAP[res.itemId]?.name ?? ""}`);
      } else if (item.kind === "dungeon") {
        aetherSound.playUiChime();
        setActiveModal({ type: "dungeon", dungeonId: item.data.id });
      } else if (item.kind === "event") {
        const evt = item.data;
        aetherSound.playObjectiveComplete();
        setSave((prev) => {
          if (prev.completedEvents.includes(evt.id)) return prev;
          return reconcileProgression({
            ...prev,
            completedEvents: [...prev.completedEvents, evt.id],
            shards: prev.shards + evt.rewardShards,
            xp: prev.xp + evt.rewardXp,
          });
        });
        showToast(evt.title, `World Event Completed (+${evt.rewardShards} Shards)`);
      } else if (item.kind === "wildlife") {
        const wl = item.data;
        aetherSound.playCameraShutter();
        setSave((prev) => {
          const already = prev.photographedWildlife.includes(wl.id);
          return reconcileProgression({
            ...prev,
            photographedWildlife: already
              ? prev.photographedWildlife
              : [...prev.photographedWildlife, wl.id],
            shards: prev.shards + (already ? 10 : 40),
            xp: prev.xp + 25,
          });
        });
        showToast(wl.species, "Wildlife Species Recorded in Journal");
      }
    },
    [reconcileProgression, save.weather, showToast]
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    aetherSound.setEnabled(next);
  };

  const launchSlot = (slotData: SaveSlotData) => {
    setSave(slotData);
    teleportRef.current = [...slotData.playerPosition];
    setStarted(true);
    setPaused(false);
    aetherSound.playPortalWarp();
    aetherSound.startAmbientMusic();
    showToast(
      REGIONS[slotData.currentRegion].name,
      `Welcome back · ${WEATHER_LABELS[slotData.weather].label}`
    );
  };

  const startNewGameInSlot = (slotId: number) => {
    const fresh = createNewSaveSlot(slotId);
    saveSlotToStorage(fresh);
    setSaveSlots(loadAllSaveSlots());
    setSave(fresh);
    setGatheredNodes(new Set());
    teleportRef.current = [...REGIONS.celestia.spawnPoint];
    cameraAnglesRef.current = { yaw: 0, pitch: 0.34 };
    setStarted(true);
    setPaused(false);
    aetherSound.playPortalWarp();
    aetherSound.startAmbientMusic();
    const isTouch =
      typeof window !== "undefined" &&
      (window.innerWidth < 768 || navigator.maxTouchPoints > 0);
    showToast(
      REGIONS.celestia.name,
      isTouch
        ? "Joystick Move · Swipe Look · Tap Interact at Portals"
        : "WASD Move · Space Jump · Drag Look · E Interact · M Map"
    );
  };

  const objectives: ObjectiveItem[] = useMemo(
    () => [
      {
        id: "obj-crystals",
        label: "Discoveries & Crystals",
        progress: `${save.collectedIds.length}/${COLLECTIBLES.length}`,
        completed: save.collectedIds.length >= 10,
      },
      {
        id: "obj-portals",
        label: "Activate Ancient Portal",
        progress: `${Math.min(1, save.activatedPortals.length)}/1`,
        completed: save.activatedPortals.length >= 1,
      },
      {
        id: "obj-vault",
        label: "Unseal Ancient Temple Vault",
        progress: `${save.activatedObelisks.length}/3`,
        completed: vaultOpen,
      },
      {
        id: "obj-realms",
        label: "Explore All 14 Realms",
        progress: `${save.discoveredRegions.length}/14`,
        completed: save.discoveredRegions.length >= 14,
      },
    ],
    [save.collectedIds.length, save.activatedPortals.length, save.activatedObelisks.length, save.discoveredRegions.length, vaultOpen]
  );

  const collectedSet = useMemo(() => new Set(save.collectedIds), [save.collectedIds]);
  const portalSet = useMemo(() => new Set(save.activatedPortals), [save.activatedPortals]);
  const obeliskSet = useMemo(() => new Set(save.activatedObelisks), [save.activatedObelisks]);
  const completedEventSet = useMemo(() => new Set(save.completedEvents), [save.completedEvents]);
  const activeQuestSet = useMemo(() => new Set(save.activeQuests), [save.activeQuests]);

  const activeCompanionSpec = useMemo(
    () => COMPANIONS.find((c) => c.id === save.activeCompanionId) ?? null,
    [save.activeCompanionId]
  );
  const activeVehicleSpec = useMemo(
    () => VEHICLES.find((v) => v.id === save.activeVehicleId) ?? null,
    [save.activeVehicleId]
  );

  const canvasFilterCss =
    photoFilter === "lavender-dream"
      ? "saturate(1.25) hue-rotate(-8deg)"
      : photoFilter === "twilight-violet"
      ? "contrast(1.12) brightness(0.92) saturate(1.3)"
      : photoFilter === "crisp-marble"
      ? "contrast(1.14) brightness(1.06) saturate(0.85)"
      : photoFilter === "monochrome-noir"
      ? "grayscale(1) contrast(1.15)"
      : "none";

  if (!webglOk) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#32145F] text-[#FFFFFF] px-6 text-center">
        <h2 className="font-serif text-4xl">AETHER WORLD 3.0</h2>
        <p className="mt-4 max-w-md text-sm text-[#D7C3FF] leading-relaxed">
          WebGL 3D rendering is unavailable in this browser environment. Enable hardware acceleration or open a modern WebGL-capable browser to play Aether World 3.0.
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
        if (!started || paused || activeModal) return;
        dragStateRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!started || paused || activeModal || !dragStateRef.current.active) return;
        const dx = e.clientX - dragStateRef.current.lastX;
        const dy = e.clientY - dragStateRef.current.lastY;
        dragStateRef.current.lastX = e.clientX;
        dragStateRef.current.lastY = e.clientY;
        const sens = save.settings.mouseSensitivity * save.settings.cameraSensitivity;
        const yMul = save.settings.invertY ? -1 : 1;
        cameraAnglesRef.current.yaw -= dx * 0.0055 * sens;
        cameraAnglesRef.current.pitch = Math.max(
          0.08,
          Math.min(1.1, cameraAnglesRef.current.pitch + dy * 0.0045 * sens * yMul)
        );
      }}
      onPointerUp={() => {
        dragStateRef.current.active = false;
      }}
      onPointerCancel={() => {
        dragStateRef.current.active = false;
      }}
    >
      <div className="w-full h-full" style={{ filter: canvasFilterCss }}>
        <GameCanvas
          paused={!started || paused || Boolean(activeModal)}
          photoMode={photoMode}
          highQuality={save.settings.highQuality}
          resolutionScale={save.settings.resolutionScale}
          reducedVisualEffects={save.settings.reducedVisualEffects}
          reducedMotion={save.settings.reducedMotion}
          vaultOpen={vaultOpen}
          currentRegion={save.currentRegion}
          playerPosition={compassState.pos}
          timeMinutes={save.timeMinutes}
          weather={save.weather}
          season={save.season}
          appearance={save.appearance}
          activeCompanionId={save.activeCompanionId}
          activeCompanionState={
            save.activeCompanionId ? save.companions[save.activeCompanionId] : undefined
          }
          petPlayPulseTime={petPlayPulseTime}
          activeVehicleId={save.activeVehicleId}
          vehicleColor={save.vehicleColor}
          collectedIds={collectedSet}
          activatedPortals={portalSet}
          activatedObelisks={obeliskSet}
          gatheredNodes={gatheredNodes}
          completedEvents={completedEventSet}
          activeQuests={activeQuestSet}
          potionBuffs={potionBuffs}
          inputRef={inputRef}
          cameraAnglesRef={cameraAnglesRef}
          teleportRef={teleportRef}
          interactTriggerRef={interactTriggerRef}
          captureRequestRef={captureRequestRef}
          sensitivity={save.settings.cameraSensitivity}
          onCollectItem={handleCollectItem}
          onRegionChange={handleRegionChange}
          onNearbyChange={setNearby}
          onInteract={handleInteract}
          onCompassUpdate={(yaw, nearestAngle, pos) => {
            setCompassState({ yaw, nearestAngle, pos });
          }}
          onFallRespawn={() =>
            showToast("Returned to Solid Marble", "Aether currents caught your fall")
          }
          onCanvasCreated={() => {
            setLoadProgress(100);
            setSceneReady(true);
          }}
        />
      </div>

      {/* New Game Title Menu */}
      <AnimatePresence>
        {!started && (
          <GameLoadingScreen
            progress={loadProgress}
            sceneReady={sceneReady}
            saveSlots={saveSlots}
            activeSlotId={save.slotId}
            onContinue={() => {
              const slot = saveSlots[save.slotId - 1];
              if (slot) launchSlot(slot);
              else startNewGameInSlot(save.slotId);
            }}
            onNewGame={(slotId) => startNewGameInSlot(slotId)}
            onLoadSlot={(slotId) => {
              const slot = saveSlots[slotId - 1];
              if (slot) launchSlot(slot);
            }}
            onDeleteSlot={(slotId) => {
              deleteSaveSlotFromStorage(slotId);
              setSaveSlots(loadAllSaveSlots());
            }}
            onOpenCharacterSelect={() => {
              setStarted(true);
              setActiveModal({ type: "character", tab: "character" });
            }}
            onOpenWorldMap={() => {
              setStarted(true);
              setActiveModal({ type: "systems", tab: "map" });
            }}
            onOpenSettings={() => {
              setStarted(true);
              setPaused(true);
            }}
            onOpenAchievements={() => {
              setStarted(true);
              setActiveModal({ type: "systems", tab: "achievements" });
            }}
            onOpenJournal={() => {
              setStarted(true);
              setActiveModal({ type: "systems", tab: "journal" });
            }}
            onExit={() => {
              if (started) saveSlotToStorage(save);
              onClose();
            }}
          />
        )}
      </AnimatePresence>

      {/* In-Game HUD */}
      {started && !photoMode && (
        <>
          <GameHUD
            currentRegion={save.currentRegion}
            collectedCount={save.collectedIds.length}
            shards={save.shards}
            level={save.level}
            timeMinutes={save.timeMinutes}
            weather={save.weather}
            season={save.season}
            activeCompanion={activeCompanionSpec}
            activeVehicle={activeVehicleSpec}
            compassYaw={compassState.yaw}
            nearestCrystalAngle={compassState.nearestAngle}
            objectives={objectives}
            nearby={nearby}
            toast={toast}
            soundEnabled={soundEnabled}
            subtitles={save.settings.subtitles}
            onToggleSound={handleToggleSound}
            onOpenPause={() => setPaused(true)}
            onOpenModal={(m) => {
              if (m === "character") setActiveModal({ type: "character", tab: "character" });
              else if (m === "pets") setActiveModal({ type: "character", tab: "pets" });
              else if (m === "map") setActiveModal({ type: "systems", tab: "map" });
              else if (m === "quests") setActiveModal({ type: "systems", tab: "quests" });
              else if (m === "hub") setActiveModal({ type: "hub", tab: "vehicles" });
              else if (m === "minigames")
                setActiveModal({ type: "minigame", miniGameId: "crystal-dash" });
            }}
            onOpenPhotoMode={() => setPhotoMode(true)}
            onDismountVehicle={() => {
              setSave((prev) => ({ ...prev, activeVehicleId: null }));
              showToast("Vehicle Parked", "On foot exploration");
            }}
            onReturnToPortfolio={() => {
              saveSlotToStorage({ ...save, playerPosition: [...compassState.pos] });
              onClose();
            }}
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

      {/* Photo Mode Studio Overlay */}
      {started && photoMode && (
        <PhotoModeOverlay
          filter={photoFilter}
          timeMinutes={save.timeMinutes}
          weather={save.weather}
          lastPhoto={save.photos[save.photos.length - 1] ?? null}
          onChangeFilter={setPhotoFilter}
          onSetTimePhase={(tp: TimeOfDayPhase) => {
            const mins: Record<TimeOfDayPhase, number> = {
              sunrise: 360,
              morning: 540,
              afternoon: 840,
              sunset: 1110,
              night: 1320,
            };
            setSave((prev) => ({ ...prev, timeMinutes: mins[tp] }));
          }}
          onSetWeather={(w) => setSave((prev) => ({ ...prev, weather: w }))}
          onRotateCamera={(dyaw, dpitch) => {
            cameraAnglesRef.current.yaw += dyaw;
            cameraAnglesRef.current.pitch += dpitch;
          }}
          onCapture={(title) => {
            aetherSound.playCameraShutter();
            captureRequestRef.current = (dataUrl) => {
              const entry: PhotoEntry = {
                id: `ph-${Date.now()}`,
                title,
                regionId: save.currentRegion,
                filter: photoFilter,
                timeOfDay: save.timeMinutes >= 1200 || save.timeMinutes < 300 ? "night" : "afternoon",
                timestamp: new Date().toISOString(),
                dataUrl,
              };
              setSave((prev) =>
                reconcileProgression({
                  ...prev,
                  photos: [...prev.photos, entry],
                  shards: prev.shards + 15,
                })
              );
              showToast(title, "Photograph Saved to Discovery Gallery");
            };
          }}
          onClose={() => {
            setPhotoFilter("none");
            setPhotoMode(false);
          }}
        />
      )}

      {/* MODALS: Character & Pets */}
      {activeModal?.type === "character" && (
        <CharacterAndPetModal
          initialTab={activeModal.tab}
          activeCharacterId={save.activeCharacterId}
          appearance={save.appearance}
          presets={save.presets}
          unlockedOutfits={save.unlockedOutfits}
          unlockedHats={save.unlockedHats}
          unlockedBackpacks={save.unlockedBackpacks}
          activeCompanionId={save.activeCompanionId}
          companions={save.companions}
          shards={save.shards}
          treatCount={save.inventory["gift-pet-biscuit"] ?? 0}
          onSelectCharacter={(id: PlayableCharacterId) => {
            const prof = PLAYABLE_CHARACTERS.find((c) => c.id === id);
            if (!prof) return;
            setSave((prev) => ({
              ...prev,
              activeCharacterId: id,
              appearance: { ...prof.defaultAppearance },
            }));
          }}
          onChangeAppearance={(next: CharacterAppearance) =>
            setSave((prev) => ({ ...prev, appearance: next }))
          }
          onSavePreset={(name: string) => {
            const np: CharacterPreset = {
              id: `pre-${Date.now()}`,
              name,
              appearance: { ...save.appearance },
            };
            setSave((prev) => ({ ...prev, presets: [...prev.presets, np] }));
          }}
          onApplyPreset={(preset) =>
            setSave((prev) => ({
              ...prev,
              activeCharacterId: preset.appearance.characterId,
              appearance: { ...preset.appearance },
            }))
          }
          onSelectCompanion={(id) => {
            aetherSound.playPetChirp();
            setSave((prev) => ({ ...prev, activeCompanionId: id }));
          }}
          onPetCompanion={(id) => {
            aetherSound.playPetChirp();
            setPetPlayPulseTime(Date.now());
            setSave((prev) => ({
              ...prev,
              companions: {
                ...prev.companions,
                [id]: { ...prev.companions[id], affection: prev.companions[id].affection + 5 },
              },
            }));
          }}
          onFeedCompanion={(id) => {
            aetherSound.playPetChirp();
            setSave((prev) => {
              const treats = prev.inventory["gift-pet-biscuit"] ?? 0;
              if (treats <= 0) return prev;
              return {
                ...prev,
                inventory: { ...prev.inventory, "gift-pet-biscuit": treats - 1 },
                companions: {
                  ...prev.companions,
                  [id]: { ...prev.companions[id], affection: prev.companions[id].affection + 15 },
                },
              };
            });
          }}
          onPlayCompanion={(id) => {
            aetherSound.playPetChirp();
            setPetPlayPulseTime(Date.now());
            setSave((prev) => ({
              ...prev,
              companions: {
                ...prev.companions,
                [id]: { ...prev.companions[id], affection: prev.companions[id].affection + 8 },
              },
            }));
          }}
          onRenameCompanion={(id, name) =>
            setSave((prev) => ({
              ...prev,
              companions: {
                ...prev.companions,
                [id]: { ...prev.companions[id], customName: name },
              },
            }))
          }
          onEquipPetAccessory={(id, acc: PetAccessoryId, cost: number) => {
            setSave((prev) => {
              if (prev.shards < cost) return prev;
              return {
                ...prev,
                shards: prev.shards - cost,
                companions: {
                  ...prev.companions,
                  [id]: { ...prev.companions[id], accessory: acc },
                },
              };
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* MODALS: Vehicles, Housing, Crafting, Economy, Museum */}
      {activeModal?.type === "hub" && (
        <HomeCraftingAndShopModal
          initialTab={activeModal.tab}
          initialShopKind={activeModal.shopKind}
          initialPropertyId={activeModal.propertyId}
          shards={save.shards}
          inventory={save.inventory}
          ownedVehicles={save.ownedVehicles}
          activeVehicleId={save.activeVehicleId}
          vehicleColor={save.vehicleColor}
          properties={save.properties}
          collectedIds={save.collectedIds}
          donatedArtifacts={save.donatedArtifacts}
          onSelectVehicle={(id) => {
            setSave((prev) => ({ ...prev, activeVehicleId: id }));
            setActiveModal(null);
            if (id) showToast("Vehicle Mounted", "Drive, sail, or glide with WASD/Space");
          }}
          onBuyVehicle={(id: VehicleId, price: number) => {
            setSave((prev) => {
              if (prev.shards < price || prev.ownedVehicles.includes(id)) return prev;
              aetherSound.playCraftSpark();
              return {
                ...prev,
                shards: prev.shards - price,
                ownedVehicles: [...prev.ownedVehicles, id],
                activeVehicleId: id,
              };
            });
          }}
          onChangeVehicleColor={(c) => setSave((prev) => ({ ...prev, vehicleColor: c }))}
          onBuyProperty={(id: PropertyId, price: number) => {
            setSave((prev) => {
              if (prev.shards < price || prev.properties[id]?.owned) return prev;
              aetherSound.playObjectiveComplete();
              return reconcileProgression({
                ...prev,
                shards: prev.shards - price,
                properties: {
                  ...prev.properties,
                  [id]: { ...prev.properties[id], owned: true },
                },
              });
            });
          }}
          onUpdateProperty={(id: PropertyId, nextProp: PropertySaveState) => {
            setSave((prev) =>
              reconcileProgression({
                ...prev,
                properties: { ...prev.properties, [id]: nextProp },
              })
            );
          }}
          onCraftRecipe={(recipeId) => {
            const rec = CRAFTING_RECIPES.find((r) => r.id === recipeId);
            if (!rec) return;
            setSave((prev) => {
              const inv = { ...prev.inventory };
              for (const ing of rec.ingredients) {
                if ((inv[ing.itemId] ?? 0) < ing.qty) return prev;
              }
              for (const ing of rec.ingredients) {
                inv[ing.itemId] -= ing.qty;
              }
              inv[rec.outputItemId] = (inv[rec.outputItemId] ?? 0) + rec.outputQty;
              const qp = { ...prev.questProgress };
              for (const q of QUESTS) {
                if (q.objectiveType === "craft-item" && q.targetId === rec.outputItemId) {
                  qp[q.id] = (qp[q.id] ?? 0) + 1;
                }
              }
              aetherSound.playCraftSpark();
              return reconcileProgression({
                ...prev,
                inventory: inv,
                questProgress: qp,
                xp: prev.xp + 25,
              });
            });
          }}
          onBuyItem={(item) => {
            setSave((prev) => {
              if (prev.shards < item.buyPrice) return prev;
              aetherSound.playUiChime();
              const outfits = new Set(prev.unlockedOutfits);
              const hats = new Set(prev.unlockedHats);
              if (item.id === "cos-outfit-desert") outfits.add("desert-cloak");
              if (item.id === "cos-outfit-highland") outfits.add("highland-coat");
              if (item.id === "cos-outfit-frontier") outfits.add("frontier-ranger");
              if (item.id === "cos-outfit-diver") outfits.add("moonlight-diver");
              if (item.id === "cos-hat-crown") hats.add("royal-crown");
              const addToBag = !item.id.startsWith("cos-") && !item.id.startsWith("furn-");
              return {
                ...prev,
                shards: prev.shards - item.buyPrice,
                unlockedOutfits: Array.from(outfits),
                unlockedHats: Array.from(hats),
                inventory: addToBag
                  ? { ...prev.inventory, [item.id]: (prev.inventory[item.id] ?? 0) + 1 }
                  : prev.inventory,
              };
            });
          }}
          onSellItem={(itemId) => {
            const def = ITEM_MAP[itemId];
            if (!def) return;
            setSave((prev) => {
              const cur = prev.inventory[itemId] ?? 0;
              if (cur <= 0) return prev;
              return {
                ...prev,
                shards: prev.shards + def.sellPrice,
                inventory: { ...prev.inventory, [itemId]: cur - 1 },
              };
            });
          }}
          onUsePotion={(itemId) => {
            setSave((prev) => {
              const cur = prev.inventory[itemId] ?? 0;
              if (cur <= 0) return prev;
              aetherSound.playCraftSpark();
              const now = Date.now();
              if (itemId === "pot-swift-tea") setPotionBuffs((b) => ({ ...b, swiftUntil: now + 45000 }));
              if (itemId === "pot-feather-draught") setPotionBuffs((b) => ({ ...b, featherUntil: now + 45000 }));
              if (itemId === "pot-compass-elixir") setPotionBuffs((b) => ({ ...b, compassUntil: now + 60000 }));
              showToast(ITEM_MAP[itemId]?.name ?? "Potion Consumed", "Buff active!");
              return { ...prev, inventory: { ...prev.inventory, [itemId]: cur - 1 } };
            });
          }}
          onDonateArtifact={(collectibleId) => {
            setSave((prev) => {
              if (prev.donatedArtifacts.includes(collectibleId)) return prev;
              aetherSound.playObjectiveComplete();
              return {
                ...prev,
                donatedArtifacts: [...prev.donatedArtifacts, collectibleId],
                shards: prev.shards + 110,
                xp: prev.xp + 75,
              };
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* MODALS: Map, Quests, NPCs, Journal, Achievements */}
      {activeModal?.type === "systems" && (
        <WorldSystemsModal
          initialTab={activeModal.tab}
          activeNpcId={activeModal.npcId}
          currentRegion={save.currentRegion}
          playerPosition={compassState.pos}
          timeMinutes={save.timeMinutes}
          discoveredRegions={save.discoveredRegions}
          completedQuests={save.completedQuests}
          activeQuests={save.activeQuests}
          questProgress={save.questProgress}
          npcFriendship={save.npcFriendship}
          regionalReputation={save.regionalReputation}
          worldFlags={save.worldFlags}
          inventory={save.inventory}
          collectedIds={save.collectedIds}
          photographedWildlife={save.photographedWildlife}
          clearedDungeons={save.clearedDungeons}
          achievementsUnlocked={save.achievementsUnlocked}
          level={save.level}
          xp={save.xp}
          shards={save.shards}
          photos={save.photos}
          customMarkers={save.customMarkers}
          onSelectDialogueChoice={(npc: NpcDefinition, choice: NpcDialogueChoice) => {
            setSave((prev) => {
              const qp = { ...prev.questProgress };
              const nextActive = new Set(prev.activeQuests);
              if (choice.triggersQuestId && !prev.completedQuests.includes(choice.triggersQuestId)) {
                nextActive.add(choice.triggersQuestId);
              }
              return reconcileProgression({
                ...prev,
                npcFriendship: {
                  ...prev.npcFriendship,
                  [npc.id]: (prev.npcFriendship[npc.id] ?? 0) + (choice.friendshipDelta ?? 5),
                },
                worldFlags: choice.flagToSet
                  ? { ...prev.worldFlags, [choice.flagToSet]: true }
                  : prev.worldFlags,
                activeQuests: Array.from(nextActive),
                questProgress: qp,
              });
            });
            if (choice.opensShop) {
              setActiveModal({ type: "hub", tab: "shop", shopKind: choice.opensShop });
            }
          }}
          onGiveGift={(npc: NpcDefinition, itemId: string) => {
            setSave((prev) => {
              const qty = prev.inventory[itemId] ?? 0;
              if (qty <= 0) return prev;
              const fav = itemId === npc.favoriteGiftItemId;
              const delta = fav ? 25 : 12;
              const qp = { ...prev.questProgress };
              for (const q of QUESTS) {
                if (q.objectiveType === "gift-npc") qp[q.id] = (qp[q.id] ?? 0) + 1;
              }
              aetherSound.playPetChirp();
              return reconcileProgression({
                ...prev,
                inventory: { ...prev.inventory, [itemId]: qty - 1 },
                npcFriendship: {
                  ...prev.npcFriendship,
                  [npc.id]: (prev.npcFriendship[npc.id] ?? 0) + delta,
                },
                regionalReputation: {
                  ...prev.regionalReputation,
                  [npc.regionId]: (prev.regionalReputation[npc.regionId] ?? 0) + delta,
                },
                questProgress: qp,
              });
            });
          }}
          onFastTravel={(regionId: RegionId) => {
            const r = REGIONS[regionId];
            teleportRef.current = [...r.spawnPoint];
            aetherSound.playPortalWarp();
            setSave((prev) => ({
              ...prev,
              currentRegion: regionId,
              playerPosition: [...r.spawnPoint],
            }));
            setActiveModal(null);
            showToast(`Fast Traveled · ${r.shortName}`, r.subtitle);
          }}
          onAddMarker={(marker: MapMarker) =>
            setSave((prev) => ({ ...prev, customMarkers: [...prev.customMarkers, marker] }))
          }
          onRemoveMarker={(id: string) =>
            setSave((prev) => ({
              ...prev,
              customMarkers: prev.customMarkers.filter((m) => m.id !== id),
            }))
          }
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* MODALS: Dungeons & 18 Mini-Games */}
      {(activeModal?.type === "dungeon" || activeModal?.type === "minigame") && (
        <MiniGamesAndDungeonsModal
          mode={activeModal.type}
          activeDungeonId={activeModal.type === "dungeon" ? activeModal.dungeonId : undefined}
          activeMiniGameId={activeModal.type === "minigame" ? activeModal.miniGameId : undefined}
          clearedDungeons={save.clearedDungeons}
          completedMiniGames={save.completedMiniGames}
          onCompleteDungeon={(id: DungeonId) => {
            const spec = DUNGEON_MAP[id];
            if (!spec) return;
            aetherSound.playObjectiveComplete();
            setSave((prev) => {
              const firstClear = !prev.clearedDungeons.includes(id);
              const collected = prev.collectedIds.includes(spec.rewardCollectibleId)
                ? prev.collectedIds
                : [...prev.collectedIds, spec.rewardCollectibleId];
              return reconcileProgression({
                ...prev,
                clearedDungeons: firstClear ? [...prev.clearedDungeons, id] : prev.clearedDungeons,
                collectedIds: collected,
                shards: prev.shards + spec.rewardShards,
                xp: prev.xp + spec.rewardXp,
              });
            });
          }}
          onCompleteMiniGame={(id: MiniGameId, score: number) => {
            const spec = MINI_GAMES.find((m) => m.id === id);
            if (!spec) return;
            aetherSound.playObjectiveComplete();
            setSave((prev) =>
              reconcileProgression({
                ...prev,
                completedMiniGames: {
                  ...prev.completedMiniGames,
                  [id]: Math.max(prev.completedMiniGames[id] ?? 0, score),
                },
                shards: prev.shards + spec.rewardShards,
                xp: prev.xp + spec.rewardXp,
              })
            );
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* PAUSE, SETTINGS & SAVE SLOTS MENU */}
      <AnimatePresence>
        {started && paused && (
          <GamePauseMenu
            soundEnabled={soundEnabled}
            settings={save.settings}
            saveSlots={saveSlots}
            activeSlotId={save.slotId}
            onToggleSound={handleToggleSound}
            onUpdateSettings={(nextSettings: GameSettings) =>
              setSave((prev) => ({ ...prev, settings: nextSettings }))
            }
            onManualSave={(slotId) => {
              const updated: SaveSlotData = {
                ...save,
                slotId,
                playerPosition: [...compassState.pos],
              };
              saveSlotToStorage(updated);
              setSave(updated);
              setSaveSlots(loadAllSaveSlots());
              showToast(`Saved Slot ${slotId}`, "Progress persisted in local browser storage");
            }}
            onLoadSlot={(slotId) => {
              const slot = saveSlots[slotId - 1];
              if (slot) launchSlot(slot);
            }}
            onDeleteSlot={(slotId) => {
              deleteSaveSlotFromStorage(slotId);
              setSaveSlots(loadAllSaveSlots());
            }}
            onReplayTutorial={() => {
              showToast(
                "Tutorial Hint",
                "WASD Move · Shift Sprint · Space Jump · Drag Mouse Look · E Interact · M Map · P Photo"
              );
            }}
            onResume={() => setPaused(false)}
            onResetWorld={() => startNewGameInSlot(save.slotId)}
            onExit={() => {
              saveSlotToStorage({ ...save, playerPosition: [...compassState.pos] });
              onClose();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
