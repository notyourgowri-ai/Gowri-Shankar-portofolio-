import { createInitialCompanionsState } from "./companions";
import { createInitialPropertiesState } from "./housing";
import { PLAYABLE_CHARACTERS, DEFAULT_PRESETS } from "./characters";
import type {
  AchievementDefinition,
  GameSettings,
  MiniGameDefinition,
  SaveSlotData,
} from "./types";
import { REGIONS } from "./world";

export const MINI_GAMES: MiniGameDefinition[] = [
  { id: "crystal-dash", title: "Crystal Dash", regionId: "sky-gardens", category: "action", description: "Collect glowing crystal rings across Sky Gardens before the timer expires.", rewardShards: 70, rewardXp: 55 },
  { id: "forest-runner", title: "Forest Runner", regionId: "violet-forest", category: "racing", description: "Dodge falling amethyst logs and sprint down the Violet Forest course.", rewardShards: 75, rewardXp: 60 },
  { id: "fishing-challenge", title: "Fishing Challenge", regionId: "mirror-lake", category: "life", description: "Cast your line on Mirror Lake and reel in cleanly inside the harmonic tension band.", rewardShards: 80, rewardXp: 65 },
  { id: "treasure-hunt", title: "Treasure Hunt", regionId: "sunset-desert", category: "puzzle", description: "Triangulate buried Desert Caravan chests using hot-to-cold resonance pulses.", rewardShards: 95, rewardXp: 75 },
  { id: "temple-puzzle", title: "Temple Puzzle", regionId: "ancient-realm", category: "puzzle", description: "Rotate the 3 concentric Ancient Marble rings into aligned Astral symmetry.", rewardShards: 90, rewardXp: 70 },
  { id: "mountain-climb", title: "Mountain Climb", regionId: "frostpeak", category: "action", description: "Choose stable marble ledges up Frostpeak's vertical cliff face.", rewardShards: 100, rewardXp: 85 },
  { id: "boat-racing", title: "Boat Racing", regionId: "mirror-lake", category: "racing", description: "Steer your sailboat cleanly through 6 buoys across Mirror Lake.", rewardShards: 95, rewardXp: 80 },
  { id: "horse-racing", title: "Horse Racing", regionId: "royal-highlands", category: "racing", description: "Time your Highland Steed's gallop bursts over track hurdles.", rewardShards: 115, rewardXp: 95 },
  { id: "photography-challenge", title: "Photography Challenge", regionId: "moonlight-island", category: "precision", description: "Center moving lighthouse targets & sea turtles inside the viewfinder.", rewardShards: 90, rewardXp: 75 },
  { id: "memory-tiles", title: "Memory Tiles", regionId: "mirror-lake", category: "puzzle", description: "Match pairs of Aether Rune symbols in minimal flips at the Lakeside Pavilion.", rewardShards: 75, rewardXp: 60 },
  { id: "maze-explorer", title: "Maze Explorer", regionId: "violet-forest", category: "puzzle", description: "Guide your spark from entrance to shrine through Violet Forest's hedge maze.", rewardShards: 85, rewardXp: 70 },
  { id: "balloon-pop", title: "Balloon Pop", regionId: "evergreen-valley", category: "precision", description: "Pop drifting festival lavender balloons before they float out of reach.", rewardShards: 70, rewardXp: 55 },
  { id: "parkour-trials", title: "Parkour Trials", regionId: "sky-gardens", category: "action", description: "Leap between rhythmic floating disc tiles across open clouds.", rewardShards: 85, rewardXp: 70 },
  { id: "sky-glider", title: "Sky Glider Challenge", regionId: "frostpeak", category: "racing", description: "Catch purple wind thermals and steer cleanly through elevated mountain hoops.", rewardShards: 110, rewardXp: 90 },
  { id: "crystal-matching", title: "Crystal Matching", regionId: "crystal-caverns", category: "puzzle", description: "Swap glowing cavern crystals to form triplets on the harmonic loom.", rewardShards: 95, rewardXp: 80 },
  { id: "delivery-challenge", title: "Delivery Challenge", regionId: "evergreen-valley", category: "life", description: "Route farmstead parcels rapidly to the right village drop points.", rewardShards: 80, rewardXp: 65 },
  { id: "archery-range", title: "Archery Target Challenge", regionId: "lost-frontier", category: "precision", description: "Account for crosswind drift to hit harmless sporting bullseye targets.", rewardShards: 115, rewardXp: 90 },
  { id: "aether-trivia", title: "Aether World Trivia", regionId: "celestia", category: "life", description: "Answer scholarly questions about all 14 realms, relics, and history.", rewardShards: 75, rewardXp: 60 },
];

export const TRIVIA_BANK = [
  { q: "Which portal stands directly north of Celestia City's starting plaza?", options: ["Awakening Gate", "Solstice Gate", "Horizon Rift"], answer: 0 },
  { q: "How many Resonance Obelisks unseal the rear Vault in Ancient Realm?", options: ["Two", "Three", "Five"], answer: 1 },
  { q: "Which subterranean region features glowing prism lakes beneath Sky Gardens?", options: ["Mirror Lake", "Crystal Caverns", "Sunset Desert"], answer: 1 },
  { q: "Which vehicle best navigates between Lavender Coast and Moonlight Island by sea?", options: ["Solar Rover", "Lavender Tide Sailboat", "Ivy Bicycle"], answer: 1 },
  { q: "What season blankets rooftops across lowlands and highlights Aurora skies?", options: ["Spring", "Autumn", "Winter"], answer: 2 },
  { q: "Which companion has Compass Pulse to highlight nearby uncollected shards?", options: ["Lumina Fox", "Moon Rabbit", "Violet Cat"], answer: 0 },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  { id: "ach-first-crystal", title: "First Glimmer", category: "discoveries", description: "Collect your first magical discovery in Aether World.", rewardShards: 50 },
  { id: "ach-obelisk-master", title: "Harmony Weaver", category: "exploration", description: "Harmonize all 3 Resonance Obelisks in Ancient Realm.", rewardShards: 120 },
  { id: "ach-seven-realms", title: "Horizon Explorer", category: "exploration", description: "Discover 7 distinct regions of Aether World.", rewardShards: 150 },
  { id: "ach-all-14-realms", title: "Master of Fourteen Skies", category: "mastery", description: "Explore all 14 connected regions from Celestia City to The Forgotten City.", rewardShards: 400 },
  { id: "ach-quest-5", title: "Helping Hand", category: "quests", description: "Complete 5 quests across the realms.", rewardShards: 120 },
  { id: "ach-lost-light", title: "Bearer of the Lost Light", category: "quests", description: "Complete Chapter V of the Lost Light Main Story.", rewardShards: 350 },
  { id: "ach-pet-collector", title: "Kindred Spirits", category: "companions", description: "Discover at least 3 loyal companions.", rewardShards: 140 },
  { id: "ach-artisan", title: "Workshop Artisan", category: "crafting", description: "Craft 3 potions, tools, or furnishings.", rewardShards: 100 },
  { id: "ach-photographer", title: "Sky Photographer", category: "photography", description: "Capture 3 photographs in Photo Mode or Wildlife Journal.", rewardShards: 90 },
  { id: "ach-minigame-champ", title: "Festival Champion", category: "minigames", description: "Complete at least 4 distinct mini-games.", rewardShards: 160 },
  { id: "ach-socialite", title: "Beloved Voyager", category: "social", description: "Build friendship with at least 4 different NPCs.", rewardShards: 130 },
  { id: "ach-architect", title: "Homeowner of Aether", category: "progression", description: "Place furniture in your home or own 2 properties.", rewardShards: 120 },
];

export const DEFAULT_SETTINGS: GameSettings = {
  highQuality: true,
  resolutionScale: 1,
  cameraSensitivity: 1.0,
  mouseSensitivity: 1.0,
  masterVolume: 0.85,
  musicVolume: 0.7,
  sfxVolume: 0.85,
  subtitles: true,
  invertY: false,
  reducedVisualEffects: false,
  reducedMotion: false,
  keyForward: "w",
  keyBackward: "s",
  keyLeft: "a",
  keyRight: "d",
  keyJump: " ",
  keyInteract: "e",
};

export function createNewSaveSlot(slotId: number): SaveSlotData {
  const starterChar = PLAYABLE_CHARACTERS[0];
  return {
    slotId,
    updatedAt: new Date().toISOString(),
    playTimeSeconds: 0,
    activeCharacterId: starterChar.id,
    appearance: { ...starterChar.defaultAppearance },
    presets: DEFAULT_PRESETS,
    unlockedOutfits: ["citadel-tunic", "celestial-robe"],
    unlockedHats: ["none", "astral-circlet"],
    unlockedBackpacks: ["none", "crystal-pack"],
    playerPosition: [...REGIONS.celestia.spawnPoint],
    currentRegion: "celestia",
    discoveredRegions: ["celestia"],
    level: 1,
    xp: 0,
    shards: 160,
    timeMinutes: 540, // 09:00 AM Morning
    season: "spring",
    weather: "clear",
    activeCompanionId: "lumina-fox",
    companions: createInitialCompanionsState(),
    ownedVehicles: ["bicycle", "rowboat"],
    activeVehicleId: null,
    vehicleColor: "#FFFFFF",
    properties: createInitialPropertiesState(),
    inventory: {
      "res-amethyst-wood": 2,
      "res-lavender-bloom": 2,
      "gift-pet-biscuit": 2,
      "pot-swift-tea": 1,
    },
    completedQuests: [],
    activeQuests: ["q-main-1", "q-comp-fox", "q-explore-sky-gardens"],
    questProgress: {},
    npcFriendship: { "npc-seraphina": 15 },
    regionalReputation: {
      celestia: 15,
      "sky-gardens": 0,
      "violet-forest": 0,
      "evergreen-valley": 0,
      frostpeak: 0,
      "lavender-coast": 0,
      "ancient-realm": 0,
      "sunset-desert": 0,
      "crystal-caverns": 0,
      "moonlight-island": 0,
      "royal-highlands": 0,
      "lost-frontier": 0,
      "mirror-lake": 0,
      "forgotten-city": 0,
    },
    worldFlags: {},
    collectedIds: [],
    photographedWildlife: [],
    clearedDungeons: [],
    completedMiniGames: {},
    achievementsUnlocked: [],
    photos: [],
    customMarkers: [],
    activatedPortals: [],
    activatedObelisks: [],
    completedEvents: [],
    donatedArtifacts: [],
    tutorialCompleted: false,
    settings: { ...DEFAULT_SETTINGS },
  };
}

const STORAGE_KEY_PREFIX = "aether_world_v3_slot_";
const ACTIVE_SLOT_KEY = "aether_world_v3_active_slot";

export function sanitizeSaveData(raw: unknown, slotId: number): SaveSlotData {
  const base = createNewSaveSlot(slotId);
  if (!raw || typeof raw !== "object") return base;
  const parsed = raw as Partial<SaveSlotData>;

  return {
    ...base,
    ...parsed,
    slotId,
    appearance: { ...base.appearance, ...(parsed.appearance || {}) },
    companions: { ...base.companions, ...(parsed.companions || {}) },
    properties: { ...base.properties, ...(parsed.properties || {}) },
    inventory: { ...base.inventory, ...(parsed.inventory || {}) },
    regionalReputation: { ...base.regionalReputation, ...(parsed.regionalReputation || {}) },
    settings: { ...base.settings, ...(parsed.settings || {}) },
    playerPosition:
      Array.isArray(parsed.playerPosition) && parsed.playerPosition.length === 3
        ? [
            Number(parsed.playerPosition[0]) || 0,
            Number(parsed.playerPosition[1]) || 0.4,
            Number(parsed.playerPosition[2]) || 7.5,
          ]
        : base.playerPosition,
    discoveredRegions: Array.isArray(parsed.discoveredRegions) && parsed.discoveredRegions.length
      ? parsed.discoveredRegions
      : base.discoveredRegions,
    completedQuests: Array.isArray(parsed.completedQuests) ? parsed.completedQuests : [],
    activeQuests: Array.isArray(parsed.activeQuests) && parsed.activeQuests.length ? parsed.activeQuests : base.activeQuests,
    collectedIds: Array.isArray(parsed.collectedIds) ? parsed.collectedIds : [],
    activatedObelisks: Array.isArray(parsed.activatedObelisks) ? parsed.activatedObelisks : [],
    activatedPortals: Array.isArray(parsed.activatedPortals) ? parsed.activatedPortals : [],
    clearedDungeons: Array.isArray(parsed.clearedDungeons) ? parsed.clearedDungeons : [],
    achievementsUnlocked: Array.isArray(parsed.achievementsUnlocked) ? parsed.achievementsUnlocked : [],
    ownedVehicles: Array.isArray(parsed.ownedVehicles) && parsed.ownedVehicles.length ? parsed.ownedVehicles : base.ownedVehicles,
  };
}

export function loadAllSaveSlots(): (SaveSlotData | null)[] {
  if (typeof window === "undefined") return [null, null, null];
  return [1, 2, 3].map((slotId) => {
    try {
      const str = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${slotId}`);
      if (!str) return null;
      return sanitizeSaveData(JSON.parse(str), slotId);
    } catch {
      return null;
    }
  });
}

export function saveSlotToStorage(data: SaveSlotData): boolean {
  if (typeof window === "undefined") return false;
  try {
    const next: SaveSlotData = { ...data, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${data.slotId}`, JSON.stringify(next));
    window.localStorage.setItem(ACTIVE_SLOT_KEY, String(data.slotId));
    return true;
  } catch {
    return false;
  }
}

export function deleteSaveSlotFromStorage(slotId: number) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(`${STORAGE_KEY_PREFIX}${slotId}`);
  } catch {
    // ignore
  }
}

export function getLastActiveSlotId(): number {
  if (typeof window === "undefined") return 1;
  try {
    const val = Number(window.localStorage.getItem(ACTIVE_SLOT_KEY));
    return val >= 1 && val <= 3 ? val : 1;
  } catch {
    return 1;
  }
}
