export type RegionId =
  | "celestia"
  | "sky-gardens"
  | "violet-forest"
  | "evergreen-valley"
  | "frostpeak"
  | "lavender-coast"
  | "ancient-realm"
  | "sunset-desert"
  | "crystal-caverns"
  | "moonlight-island"
  | "royal-highlands"
  | "lost-frontier"
  | "mirror-lake"
  | "forgotten-city";

export interface RegionDefinition {
  id: RegionId;
  order: number;
  name: string;
  shortName: string;
  subtitle: string;
  biome:
    | "marble-city"
    | "sky-garden"
    | "violet-woods"
    | "meadow-valley"
    | "alpine-snow"
    | "lavender-shore"
    | "ancient-ruins"
    | "desert-dunes"
    | "crystal-cavern"
    | "tropical-moonlight"
    | "royal-highlands"
    | "wild-frontier"
    | "mirror-lake"
    | "forgotten-citadel";
  center: [number, number, number];
  radius: number;
  floorY: number;
  spawnPoint: [number, number, number];
  accentColor: string;
  groundColor: string;
  trimColor: string;
  skyTint: string;
  description: string;
  recommendedLevel: number;
  landmarks: string[];
  activities: string[];
  hasWater?: boolean;
  waterY?: number;
  isSubterranean?: boolean;
}

export type SurfaceShape =
  | {
      id: string;
      regionId: RegionId;
      kind: "disc";
      x: number;
      z: number;
      topY: number;
      radius: number;
      color?: string;
      isWater?: boolean;
    }
  | {
      id: string;
      regionId: RegionId;
      kind: "box";
      x: number;
      z: number;
      topY: number;
      halfX: number;
      halfZ: number;
      rotationY?: number;
      color?: string;
      isWater?: boolean;
    };

export interface PillarObstacle {
  id: string;
  regionId: RegionId;
  x: number;
  z: number;
  yMin: number;
  yMax: number;
  radius: number;
}

export interface PortalDefinition {
  id: string;
  name: string;
  regionId: RegionId;
  targetRegionId: RegionId;
  position: [number, number, number];
  destination: [number, number, number];
  label: string;
}

export interface ObeliskDefinition {
  id: string;
  label: string;
  position: [number, number, number];
}

export interface WorldStation {
  id: string;
  regionId: RegionId;
  kind:
    | "shop"
    | "crafting"
    | "home"
    | "minigame"
    | "dungeon"
    | "museum"
    | "library"
    | "cafe"
    | "wardrobe"
    | "viewpoint"
    | "fast-travel"
    | "fishing"
    | "board-game"
    | "trivia";
  title: string;
  subtitle: string;
  position: [number, number, number];
  refId?: string;
}

export interface ResourceNode {
  id: string;
  regionId: RegionId;
  resourceType:
    | "wood"
    | "stone"
    | "flower"
    | "crystal"
    | "mineral"
    | "herb"
    | "fish"
    | "ancient-relic";
  itemId: string;
  label: string;
  position: [number, number, number];
}

// --- Living World Simulation ---
export type TimeOfDayPhase =
  | "sunrise"
  | "morning"
  | "afternoon"
  | "sunset"
  | "night";

export type WeatherType =
  | "clear"
  | "cloudy"
  | "rain"
  | "heavy-rain"
  | "thunderstorm"
  | "fog"
  | "snow"
  | "windy"
  | "sunset-glow";

export type SeasonType = "spring" | "summer" | "autumn" | "winter";

export interface WorldEventDefinition {
  id: string;
  title: string;
  description: string;
  regionId: RegionId;
  position: [number, number, number];
  kind: "merchant" | "festival" | "treasure" | "wildlife" | "traveller" | "weather" | "challenge";
  rewardShards: number;
  rewardXp: number;
  activeSeasons?: SeasonType[];
}

// --- Character Customization ---
export type PlayableCharacterId = "aeloria" | "kaelen" | "lyra" | "vesper";

export type HairstyleId = "crown-braid" | "windswept" | "mystic-long" | "scholar-bun" | "sky-crest";
export type OutfitId =
  | "citadel-tunic"
  | "desert-cloak"
  | "highland-coat"
  | "frontier-ranger"
  | "celestial-robe"
  | "moonlight-diver";
export type HatId = "none" | "astral-circlet" | "explorer-hat" | "sun-brim" | "royal-crown" | "star-beret";
export type BackpackId = "none" | "crystal-pack" | "ranger-quiver" | "expedition-roll" | "aether-wings";
export type GlassesId = "none" | "starlight-frames" | "scholar-monocle" | "desert-goggles";
export type JewelleryId = "none" | "astral-pendant" | "moon-earrings" | "royal-signet";
export type WalkStyleId = "balanced" | "heroic" | "mystic-float";

export interface CharacterAppearance {
  characterId: PlayableCharacterId;
  hairstyle: HairstyleId;
  hairColor: string;
  outfit: OutfitId;
  outfitColor: string;
  shoeColor: string;
  hat: HatId;
  backpack: BackpackId;
  glasses: GlassesId;
  jewellery: JewelleryId;
  walkStyle: WalkStyleId;
}

export interface CharacterPreset {
  id: string;
  name: string;
  appearance: CharacterAppearance;
}

export interface PlayableCharacterProfile {
  id: PlayableCharacterId;
  name: string;
  title: string;
  bio: string;
  homeRegion: RegionId;
  defaultAppearance: CharacterAppearance;
  questId: string;
}

// --- Pets & Companions ---
export type CompanionId =
  | "lumina-fox"
  | "ember-dragon"
  | "frost-wolf"
  | "violet-cat"
  | "moon-rabbit"
  | "nocturne-owl"
  | "aether-sprite"
  | "highland-deer";

export type PetAccessoryId = "none" | "lavender-ribbon" | "mini-halo" | "lantern-collar";

export interface CompanionDefinition {
  id: CompanionId;
  defaultName: string;
  species: string;
  personality: string;
  homeRegion: RegionId;
  unlockMethod: string;
  specialAbility: string;
  primaryColor: string;
  accentColor: string;
  movementMode: "walk" | "fly" | "hop";
  scale: number;
}

export interface OwnedCompanionState {
  id: CompanionId;
  customName: string;
  affection: number;
  accessory: PetAccessoryId;
  discovered: boolean;
}

// --- Vehicles ---
export type VehicleId =
  | "bicycle"
  | "scooter"
  | "motorcycle"
  | "citadel-car"
  | "solar-rover"
  | "highland-horse"
  | "royal-carriage"
  | "rowboat"
  | "sailboat"
  | "sky-glider"
  | "hot-air-balloon"
  | "flying-griffin"
  | "aether-airship";

export type VehicleCategory = "land" | "water" | "air";

export interface VehicleDefinition {
  id: VehicleId;
  name: string;
  category: VehicleCategory;
  description: string;
  maxSpeed: number;
  turnRate: number;
  price: number;
  unlockCondition: string;
  colorVariants: string[];
}

// --- Player Homes & Property ---
export type PropertyId =
  | "evergreen-cottage"
  | "celestia-apartment"
  | "violet-cabin"
  | "lavender-beach-house"
  | "frostpeak-lodge"
  | "royal-mansion";

export interface PropertyDefinition {
  id: PropertyId;
  name: string;
  regionId: RegionId;
  type: string;
  price: number;
  unlockRequirement: string;
  position: [number, number, number];
  gridWidth: number;
  gridDepth: number;
  description: string;
}

export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: "seating" | "decor" | "lighting" | "storage" | "trophy" | "garden";
  width: number;
  depth: number;
  color: string;
  price: number;
}

export interface PlacedFurnitureItem {
  instanceId: string;
  itemId: string;
  gridX: number;
  gridZ: number;
  rotationQuarterTurns: number;
}

export interface PropertySaveState {
  owned: boolean;
  lightingMood: "lavender" | "warm-ivory" | "starlight";
  furniture: PlacedFurnitureItem[];
}

// --- Inventory, Crafting & Economy ---
export type ItemCategory =
  | "resource"
  | "crafted"
  | "potion"
  | "cosmetic"
  | "gift"
  | "tool"
  | "trophy";

export interface InventoryItemDefinition {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  buyPrice: number;
  sellPrice: number;
  shopKinds: ("general" | "clothing" | "furniture" | "pet" | "relic" | "cafe")[];
  effectLabel?: string;
}

export interface CraftingRecipe {
  id: string;
  outputItemId: string;
  outputQty: number;
  stationRequired: "any" | "alchemy" | "workbench" | "ancient-forge";
  ingredients: { itemId: string; qty: number }[];
  unlockCondition?: string;
}

// --- NPCs & Quests ---
export interface NpcDialogueChoice {
  label: string;
  reply: string;
  friendshipDelta?: number;
  triggersQuestId?: string;
  flagToSet?: string;
  opensShop?: InventoryItemDefinition["shopKinds"][number];
}

export interface NpcDefinition {
  id: string;
  name: string;
  role: string;
  regionId: RegionId;
  position: [number, number, number];
  schedule: Record<TimeOfDayPhase, { locationLabel: string; offset: [number, number, number] }>;
  favoriteGiftItemId: string;
  greetingDefault: string;
  greetingAfterFlag?: { flag: string; text: string };
  nightGreeting?: string;
  outfitColor: string;
  hairColor: string;
  choices: NpcDialogueChoice[];
  questIds: string[];
  shopKind?: InventoryItemDefinition["shopKinds"][number];
}

export type QuestCategory =
  | "main"
  | "side"
  | "companion"
  | "character"
  | "npc-story"
  | "exploration"
  | "daily-weekly"
  | "hidden";

export type QuestObjectiveType =
  | "visit-region"
  | "collect-category"
  | "talk-npc"
  | "gift-npc"
  | "gather-resource"
  | "craft-item"
  | "clear-dungeon"
  | "play-minigame"
  | "photo-count"
  | "activate-obelisk"
  | "complete-event"
  | "set-flag";

export interface QuestDefinition {
  id: string;
  title: string;
  category: QuestCategory;
  regionId: RegionId;
  giverNpcId?: string;
  summary: string;
  objectiveType: QuestObjectiveType;
  targetId: string;
  targetCount: number;
  rewardShards: number;
  rewardXp: number;
  rewardItemId?: string;
  unlockOutfitId?: OutfitId;
  unlockHatId?: HatId;
  unlockBackpackId?: BackpackId;
  unlockCompanionId?: CompanionId;
  prerequisiteQuestId?: string;
  requiredFlag?: string;
}

// --- Dungeons & Wildlife ---
export type DungeonId =
  | "ancient-temple"
  | "crystal-cave"
  | "underground-library"
  | "desert-ruins"
  | "forgotten-castle"
  | "frozen-sanctuary"
  | "underwater-ruins";

export interface DungeonDefinition {
  id: DungeonId;
  name: string;
  regionId: RegionId;
  entrancePosition: [number, number, number];
  puzzleType: "obelisks" | "light-reflection" | "pattern-runes" | "pressure-plates" | "switch-gate" | "moving-ice" | "tidal-switches";
  description: string;
  guardianTrialName: string;
  stepsCount: number;
  rewardShards: number;
  rewardXp: number;
  rewardCollectibleId: string;
}

export interface WildlifeDefinition {
  id: string;
  species: string;
  category: "deer" | "rabbit" | "fox" | "bird" | "butterfly" | "fish" | "turtle" | "fantasy";
  regionId: RegionId;
  position: [number, number, number];
  roamRadius: number;
  speed: number;
  color: string;
  accentColor: string;
  description: string;
}

// --- Collectibles, Mini-Games, Achievements & Saves ---
export type CollectibleCategory =
  | "crystal"
  | "ancient-book"
  | "historical-doc"
  | "rare-flower"
  | "postcard"
  | "treasure-map"
  | "museum-artifact"
  | "wildlife"
  | "hidden-statue"
  | "special-accessory";

export interface CollectibleDefinition {
  id: string;
  title: string;
  category: CollectibleCategory;
  regionId: RegionId;
  hint: string;
  position: [number, number, number];
  secret?: boolean;
  requiresVaultOpen?: boolean;
}

export type MiniGameId =
  | "crystal-dash"
  | "forest-runner"
  | "fishing-challenge"
  | "treasure-hunt"
  | "temple-puzzle"
  | "mountain-climb"
  | "boat-racing"
  | "horse-racing"
  | "photography-challenge"
  | "memory-tiles"
  | "maze-explorer"
  | "balloon-pop"
  | "parkour-trials"
  | "sky-glider"
  | "crystal-matching"
  | "delivery-challenge"
  | "archery-range"
  | "aether-trivia";

export interface MiniGameDefinition {
  id: MiniGameId;
  title: string;
  regionId: RegionId;
  category: "action" | "racing" | "puzzle" | "precision" | "life";
  description: string;
  rewardShards: number;
  rewardXp: number;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  category:
    | "exploration"
    | "quests"
    | "progression"
    | "companions"
    | "crafting"
    | "photography"
    | "minigames"
    | "discoveries"
    | "social"
    | "mastery";
  description: string;
  rewardShards: number;
}

export interface PhotoEntry {
  id: string;
  title: string;
  regionId: RegionId;
  filter: "none" | "lavender-dream" | "twilight-violet" | "crisp-marble" | "monochrome-noir";
  timeOfDay: TimeOfDayPhase;
  timestamp: string;
  dataUrl?: string;
}

export interface MapMarker {
  id: string;
  label: string;
  regionId: RegionId;
  x: number;
  z: number;
}

export interface GameSettings {
  highQuality: boolean;
  resolutionScale: 0.75 | 1 | 1.5;
  cameraSensitivity: number;
  mouseSensitivity: number;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  subtitles: boolean;
  invertY: boolean;
  reducedVisualEffects: boolean;
  reducedMotion: boolean;
  keyForward: string;
  keyBackward: string;
  keyLeft: string;
  keyRight: string;
  keyJump: string;
  keyInteract: string;
}

export interface SaveSlotData {
  slotId: number;
  updatedAt: string;
  playTimeSeconds: number;
  activeCharacterId: PlayableCharacterId;
  appearance: CharacterAppearance;
  presets: CharacterPreset[];
  unlockedOutfits: OutfitId[];
  unlockedHats: HatId[];
  unlockedBackpacks: BackpackId[];
  playerPosition: [number, number, number];
  currentRegion: RegionId;
  discoveredRegions: RegionId[];
  level: number;
  xp: number;
  shards: number;
  timeMinutes: number;
  season: SeasonType;
  weather: WeatherType;
  activeCompanionId: CompanionId | null;
  companions: Record<CompanionId, OwnedCompanionState>;
  ownedVehicles: VehicleId[];
  activeVehicleId: VehicleId | null;
  vehicleColor: string;
  properties: Record<PropertyId, PropertySaveState>;
  inventory: Record<string, number>;
  completedQuests: string[];
  activeQuests: string[];
  questProgress: Record<string, number>;
  npcFriendship: Record<string, number>;
  regionalReputation: Record<RegionId, number>;
  worldFlags: Record<string, boolean>;
  collectedIds: string[];
  photographedWildlife: string[];
  clearedDungeons: DungeonId[];
  completedMiniGames: Record<string, number>;
  achievementsUnlocked: string[];
  photos: PhotoEntry[];
  customMarkers: MapMarker[];
  activatedPortals: string[];
  activatedObelisks: string[];
  completedEvents: string[];
  donatedArtifacts: string[];
  tutorialCompleted: boolean;
  settings: GameSettings;
}

/**
 * Future server-authoritative multiplayer architectural contract.
 * Single-player Aether World 3.0 stores state locally per Section 17 & 21;
 * multiplayer sync requires dedicated backend authorization, session tokens, and moderation services.
 */
export interface MultiplayerSessionContract {
  architectureStatus: "single-player-local";
  requiresBackendInfrastructure: true;
  capabilitiesNeeded: [
    "authoritative-world-state-sync",
    "authenticated-player-identity",
    "safety-moderation-reporting-blocking",
    "privacy-filtered-presence",
  ];
}
