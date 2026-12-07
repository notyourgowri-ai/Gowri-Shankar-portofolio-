import type {
  CollectibleDefinition,
  ObeliskDefinition,
  PillarObstacle,
  PortalDefinition,
  RegionDefinition,
  RegionId,
  ResourceNode,
  SurfaceShape,
  WorldStation,
} from "./types";

export const REGIONS: Record<RegionId, RegionDefinition> = {
  celestia: {
    id: "celestia",
    order: 1,
    name: "Region I · Celestia City",
    shortName: "Celestia City",
    subtitle: "Marble Sanctuary & Astral Capital",
    biome: "marble-city",
    center: [0, 0, 0],
    radius: 26,
    floorY: 0,
    spawnPoint: [0, 0.4, 7.5],
    accentColor: "#8055D9",
    groundColor: "#FFFFFF",
    trimColor: "#F3EDFF",
    skyTint: "#E7D9FF",
    description:
      "The luminous white-marble heart of Aether World featuring the Awakening Gate plaza, Town Square, Starlight Cafe, Grand Shops, Museum, and Housing Terrace.",
    recommendedLevel: 1,
    landmarks: ["Awakening Gate Plaza", "Starlight Cafe", "Aether Museum", "Grand Market", "City Apartments"],
    activities: ["Shopping", "Trivia", "Board Games", "Museum Curation", "Wardrobe & Crafting"],
  },
  "sky-gardens": {
    id: "sky-gardens",
    order: 2,
    name: "Region II · Sky Gardens",
    shortName: "Sky Gardens",
    subtitle: "Celestial Groves & Cascading Waterfalls",
    biome: "sky-garden",
    center: [44, 2.2, -16],
    radius: 22,
    floorY: 2.2,
    spawnPoint: [44, 2.7, -9.5],
    accentColor: "#9E78EE",
    groundColor: "#FFFFFF",
    trimColor: "#D7C3FF",
    skyTint: "#EFE5FF",
    description:
      "Serene elevated botanical gardens of white blossom trees, misty waterfalls flowing off floating stone ledges, and suspended parkour terraces.",
    recommendedLevel: 1,
    landmarks: ["Celestial Grove", "Sky Waterfall Basin", "Floating Parkour Discs", "Hidden Cliff Alcove"],
    activities: ["Parkour Trials", "Flower Gathering", "Photography", "Crystal Dash"],
  },
  "violet-forest": {
    id: "violet-forest",
    order: 3,
    name: "Region III · Violet Forest",
    shortName: "Violet Forest",
    subtitle: "Bioluminescent Woods & Whispering Mazes",
    biome: "violet-woods",
    center: [-44, 1.2, 6],
    radius: 24,
    floorY: 1.2,
    spawnPoint: [-40, 1.6, 8],
    accentColor: "#7146C7",
    groundColor: "#F3EDFF",
    trimColor: "#D7C3FF",
    skyTint: "#DECFFF",
    description:
      "Ancient amethyst timberlands teeming with wild foxes, glowing blossoms, the Whispering Hedge Maze, and a cozy Forest Cabin retreat.",
    recommendedLevel: 2,
    landmarks: ["Whispering Hedge Maze", "Moonstone Clearing", "Forest Cabin", "Elder Tree Shrine"],
    activities: ["Forest Runner", "Maze Explorer", "Wildlife Spotting", "Timber Harvesting"],
  },
  "evergreen-valley": {
    id: "evergreen-valley",
    order: 4,
    name: "Region IV · Evergreen Valley",
    shortName: "Evergreen Valley",
    subtitle: "Terraced Meadows & Countryside Cottages",
    biome: "meadow-valley",
    center: [0, 0.4, 52],
    radius: 26,
    floorY: 0.4,
    spawnPoint: [0, 0.8, 46],
    accentColor: "#6F59C9",
    groundColor: "#F7F4FF",
    trimColor: "#E4D7FF",
    skyTint: "#EAE0FF",
    description:
      "Breezy pastoral terraces dotted with ivory windmills, botanical herb plots, peaceful rabbits, and your starter Countryside Cottage.",
    recommendedLevel: 2,
    landmarks: ["Countryside Cottage", "Ivory Windmill", "Botanical Herb Fields", "Valley Amphitheater"],
    activities: ["Delivery Challenge", "Herb Harvesting", "Gardening", "Balloon Pop"],
  },
  frostpeak: {
    id: "frostpeak",
    order: 5,
    name: "Region V · Frostpeak Mountains",
    shortName: "Frostpeak Mountains",
    subtitle: "Snow-Capped Spires & Frozen Sanctuary",
    biome: "alpine-snow",
    center: [-52, 8.5, -48],
    radius: 26,
    floorY: 8.5,
    spawnPoint: [-46, 9.0, -40],
    accentColor: "#B39DFF",
    groundColor: "#FFFFFF",
    trimColor: "#E8E0FF",
    skyTint: "#E5DDFD",
    description:
      "High-altitude crystalline peaks where crisp snowstorms drift past the Sky Glider launch deck, Mountain Lodge, and Frozen Sanctuary Dungeon.",
    recommendedLevel: 4,
    landmarks: ["Sky Glider Summit", "Mountain Lodge", "Frozen Sanctuary Dungeon", "Frost Spire"],
    activities: ["Sky Glider Challenge", "Mountain Climb", "Snow Wildlife", "Dungeon Trial"],
  },
  "lavender-coast": {
    id: "lavender-coast",
    order: 6,
    name: "Region VI · Lavender Coast",
    shortName: "Lavender Coast",
    subtitle: "Crystal Tides & Harbor Promenades",
    biome: "lavender-shore",
    center: [56, -0.4, 38],
    radius: 25,
    floorY: -0.4,
    spawnPoint: [52, 0.2, 34],
    accentColor: "#8055D9",
    groundColor: "#FAF6FF",
    trimColor: "#D7C3FF",
    skyTint: "#E9DCFF",
    description:
      "Sunlit ivory beaches meeting calm lavender tides, complete with a coastal harbor, Beach House plot, seaside cafe, and sea routes to Moonlight Island.",
    recommendedLevel: 3,
    landmarks: ["Lavender Harbor Pier", "Coastal Beach House", "Tidepool Promenade", "Horizon Cafe"],
    activities: ["Sailing", "Seashell Hunting", "Fishing", "Coastal Photography"],
    hasWater: true,
    waterY: -0.6,
  },
  "ancient-realm": {
    id: "ancient-realm",
    order: 7,
    name: "Region VII · Ancient Realm",
    shortName: "Ancient Realm",
    subtitle: "Sanctum of the Three Resonance Obelisks",
    biome: "ancient-ruins",
    center: [0, 5.0, -50],
    radius: 24,
    floorY: 5.0,
    spawnPoint: [0, 5.4, -36],
    accentColor: "#5F34B8",
    groundColor: "#FFFFFF",
    trimColor: "#D7C3FF",
    skyTint: "#DFD0FF",
    description:
      "Sacred marble colonnades concealing the Three Obelisk Harmony Vault, a hidden southwest cliff chamber, and the Ancient Temple Dungeon.",
    recommendedLevel: 4,
    landmarks: ["Ancient Temple Sanctum", "Three Resonance Obelisks", "Secret Vault Chamber", "Cliff Cave"],
    activities: ["Temple Puzzle", "Obelisk Resonance", "Ancient Relic Excavation", "Dungeon Delve"],
  },
  "sunset-desert": {
    id: "sunset-desert",
    order: 8,
    name: "Region VIII · Sunset Desert",
    shortName: "Sunset Desert",
    subtitle: "Dunes of Dusk, Oasis & Buried Pyramids",
    biome: "desert-dunes",
    center: [102, 0.8, 4],
    radius: 32,
    floorY: 0.8,
    spawnPoint: [90, 1.3, 6],
    accentColor: "#A56CE8",
    groundColor: "#FBF4FF",
    trimColor: "#E5CFFE",
    skyTint: "#F3D9FF",
    description:
      "Sweeping ivory-lavender sand dunes housing a bustling oasis bazaar, travelling desert caravans, the Great Pyramid, and Desert Ruins Dungeon.",
    recommendedLevel: 5,
    landmarks: ["Great Pyramid of Dawn", "Mirage Oasis", "Caravan Bazaar Village", "Desert Ruins Dungeon"],
    activities: ["Treasure Hunt", "Caravan Trading", "Pyramid Ruins", "Dune Rover Drive"],
  },
  "crystal-caverns": {
    id: "crystal-caverns",
    order: 9,
    name: "Region IX · Crystal Caverns",
    shortName: "Crystal Caverns",
    subtitle: "Bioluminescent Vaults & Subterranean Lakes",
    biome: "crystal-cavern",
    center: [52, -9.0, -68],
    radius: 26,
    floorY: -9.0,
    spawnPoint: [48, -8.5, -56],
    accentColor: "#8055D9",
    groundColor: "#3B1B6E",
    trimColor: "#8055D9",
    skyTint: "#280F50",
    description:
      "A breathtaking subterranean cavern network beneath the sky islands, lit by towering amethyst crystal clusters, glowing mineral veins, and still underground lakes.",
    recommendedLevel: 6,
    landmarks: ["Amethyst Cavern Dome", "Underground Mirror Pool", "Crystal Cave Dungeon", "Miner Outpost"],
    activities: ["Crystal Matching", "Prismatic Light Puzzle", "Mineral Mining", "Cave Exploration"],
    hasWater: true,
    waterY: -9.3,
    isSubterranean: true,
  },
  "moonlight-island": {
    id: "moonlight-island",
    order: 10,
    name: "Region X · Moonlight Island",
    shortName: "Moonlight Island",
    subtitle: "Remote Jungle Lagoon & Ancient Lighthouse",
    biome: "tropical-moonlight",
    center: [126, -0.2, 72],
    radius: 26,
    floorY: -0.2,
    spawnPoint: [116, 0.3, 66],
    accentColor: "#9E78EE",
    groundColor: "#F5EEFF",
    trimColor: "#C8AEFF",
    skyTint: "#D9C7FF",
    description:
      "A secluded tropical island across the Lavender Sea crowned with glowing jungle palms, silver beaches, waterfalls, the Ancient Lighthouse, and Underwater Ruins.",
    recommendedLevel: 6,
    landmarks: ["Ancient Lighthouse", "Hidden Tide Village", "Moonlight Lagoon Waterfall", "Underwater Ruins"],
    activities: ["Lighthouse Climb", "Underwater Ruins", "Turtle & Coral Watch", "Island Sailing"],
    hasWater: true,
    waterY: -0.5,
  },
  "royal-highlands": {
    id: "royal-highlands",
    order: 11,
    name: "Region XI · Royal Highlands",
    shortName: "Royal Highlands",
    subtitle: "White Marble Castle & Equestrian Estates",
    biome: "royal-highlands",
    center: [-102, 4.2, -4],
    radius: 30,
    floorY: 4.2,
    spawnPoint: [-90, 4.7, 2],
    accentColor: "#8055D9",
    groundColor: "#FFFFFF",
    trimColor: "#D7C3FF",
    skyTint: "#EDE3FF",
    description:
      "Aristocratic plateau crowned by a grand white-marble Castle, terraced rose-lavender gardens, a full equestrian race circuit, and secret royal vaults.",
    recommendedLevel: 7,
    landmarks: ["Royal White Castle", "Equestrian Race Circuit", "Secret Royal Chamber", "Highland Mansion"],
    activities: ["Horse Racing", "Castle Crypt Dungeon", "Royal Exhibition", "Garden Stroll"],
  },
  "lost-frontier": {
    id: "lost-frontier",
    order: 12,
    name: "Region XII · The Lost Frontier",
    shortName: "The Lost Frontier",
    subtitle: "Uncharted Wilderness & Expedition Camps",
    biome: "wild-frontier",
    center: [-106, 2.5, -78],
    radius: 30,
    floorY: 2.5,
    spawnPoint: [-94, 3.0, -68],
    accentColor: "#6B42C4",
    groundColor: "#EFE6FF",
    trimColor: "#B79AF5",
    skyTint: "#D8C6FC",
    description:
      "Rugged unexplored borderlands scattered with ancient sky monoliths, abandoned frontier outposts, rare fantasy deer, and an expert archery range.",
    recommendedLevel: 8,
    landmarks: ["Expedition Base Camp", "Abandoned Outpost", "Star Monoliths", "Frontier Archery Range"],
    activities: ["Archery Challenge", "High-Level Quests", "Rare Creature Tracking", "Camp Crafting"],
  },
  "mirror-lake": {
    id: "mirror-lake",
    order: 13,
    name: "Region XIII · Mirror Lake",
    shortName: "Mirror Lake",
    subtitle: "Glass Waters, Fishing Piers & Central Islet",
    biome: "mirror-lake",
    center: [0, -0.5, 114],
    radius: 32,
    floorY: -0.5,
    spawnPoint: [0, 0.5, 92],
    accentColor: "#8A62E0",
    groundColor: "#FAF7FF",
    trimColor: "#D7C3FF",
    skyTint: "#F1E9FF",
    description:
      "An expansive crystalline lake reflecting the floating skies above, surrounded by timber piers, a quiet lakeside village, boat regatta buoys, and submerged relics.",
    recommendedLevel: 3,
    landmarks: ["Lakeside Village", "Mirror Sanctuary Islet", "Regatta Boat Pier", "Scenic Viewpoint Deck"],
    activities: ["Fishing Challenge", "Boat Racing", "Scenic Photography", "Underwater Relic Dive"],
    hasWater: true,
    waterY: -0.55,
  },
  "forgotten-city": {
    id: "forgotten-city",
    order: 14,
    name: "Region XIV · The Forgotten City",
    shortName: "The Forgotten City",
    subtitle: "Collapsed Citadel, Grand Library & Astral Core",
    biome: "forgotten-citadel",
    center: [0, 6.2, -118],
    radius: 34,
    floorY: 6.2,
    spawnPoint: [0, 6.7, -96],
    accentColor: "#50289E",
    groundColor: "#F3EDFF",
    trimColor: "#8055D9",
    skyTint: "#D4BFFF",
    description:
      "An immense abandoned sky metropolis spanning ruined avenues, sunken libraries, forgotten resonance machines, and the final chamber of the Lost Light saga.",
    recommendedLevel: 9,
    landmarks: ["Collapsed Grand Avenue", "Underground Library Dungeon", "Astral Core Tower", "Chronicle Archive"],
    activities: ["Lost Light Finale", "Library Rune Puzzle", "Lore Recovery", "Hidden Mechanism Trial"],
  },
};

export const REGION_LIST: RegionDefinition[] = Object.values(REGIONS).sort(
  (a, b) => a.order - b.order
);

export const WALKABLE_SURFACES: SurfaceShape[] = [
  // 1. Celestia City
  { id: "celestia-main", regionId: "celestia", kind: "disc", x: 0, z: 0, topY: 0, radius: 26, color: "#FFFFFF" },
  { id: "celestia-dais", regionId: "celestia", kind: "disc", x: 0, z: -2, topY: 0.35, radius: 3.8, color: "#F3EDFF" },
  { id: "celestia-fountain-pad", regionId: "celestia", kind: "disc", x: -8, z: 10, topY: 0.25, radius: 4.2, color: "#F3EDFF" },

  // Bridge Celestia -> Sky Gardens
  { id: "br-cel-sky-1", regionId: "celestia", kind: "box", x: 22.5, z: -6.5, topY: 0.45, halfX: 4.5, halfZ: 2.6, rotationY: 0.28 },
  { id: "br-cel-sky-2", regionId: "sky-gardens", kind: "box", x: 27.5, z: -8.5, topY: 1.05, halfX: 4.5, halfZ: 2.6, rotationY: 0.28 },
  { id: "br-cel-sky-3", regionId: "sky-gardens", kind: "box", x: 32.5, z: -10.5, topY: 1.75, halfX: 4.5, halfZ: 2.6, rotationY: 0.28 },

  // 2. Sky Gardens
  { id: "sky-gardens-main", regionId: "sky-gardens", kind: "disc", x: 44, z: -16, topY: 2.2, radius: 22, color: "#FFFFFF" },
  { id: "sky-gardens-ledge", regionId: "sky-gardens", kind: "disc", x: 54, z: -34, topY: 1.9, radius: 4.5, color: "#F3EDFF" },
  { id: "sky-gardens-ledge-step", regionId: "sky-gardens", kind: "box", x: 51, z: -29, topY: 2.05, halfX: 2.5, halfZ: 2.5, rotationY: 0.4 },
  { id: "sky-parkour-1", regionId: "sky-gardens", kind: "disc", x: 34, z: -29, topY: 3.4, radius: 2.6, color: "#D7C3FF" },
  { id: "sky-parkour-2", regionId: "sky-gardens", kind: "disc", x: 30, z: -34, topY: 4.6, radius: 2.6, color: "#D7C3FF" },
  { id: "sky-parkour-spire", regionId: "sky-gardens", kind: "disc", x: 26, z: -38, topY: 5.8, radius: 4.0, color: "#FFFFFF" },

  // Bridge Celestia -> Ancient Realm
  { id: "br-cel-anc-1", regionId: "celestia", kind: "box", x: 0, z: -23, topY: 1.2, halfX: 3.2, halfZ: 3.8 },
  { id: "br-cel-anc-2", regionId: "ancient-realm", kind: "box", x: 0, z: -27, topY: 2.6, halfX: 3.2, halfZ: 3.6 },
  { id: "br-cel-anc-3", regionId: "ancient-realm", kind: "box", x: 0, z: -31, topY: 4.0, halfX: 3.4, halfZ: 3.8 },

  // 3. Violet Forest & bridge from Celestia
  { id: "br-cel-vio-1", regionId: "celestia", kind: "box", x: -23, z: 2.5, topY: 0.45, halfX: 4.8, halfZ: 2.8, rotationY: -0.15 },
  { id: "br-cel-vio-2", regionId: "violet-forest", kind: "box", x: -28, z: 3.5, topY: 0.9, halfX: 4.8, halfZ: 2.8, rotationY: -0.15 },
  { id: "violet-main", regionId: "violet-forest", kind: "disc", x: -44, z: 6, topY: 1.2, radius: 24, color: "#F3EDFF" },

  // 4. Evergreen Valley & bridge from Celestia
  { id: "br-cel-ev-1", regionId: "celestia", kind: "box", x: 0, z: 25, topY: 0.2, halfX: 3.5, halfZ: 5.5 },
  { id: "evergreen-main", regionId: "evergreen-valley", kind: "disc", x: 0, z: 52, topY: 0.4, radius: 26, color: "#FAF7FF" },

  // 5. Frostpeak Mountains & stairs from Violet Forest
  { id: "br-vio-fro-1", regionId: "violet-forest", kind: "box", x: -46, z: -16, topY: 2.8, halfX: 3.0, halfZ: 3.2 },
  { id: "br-vio-fro-2", regionId: "frostpeak", kind: "box", x: -48, z: -21, topY: 5.0, halfX: 3.0, halfZ: 3.2 },
  { id: "br-vio-fro-3", regionId: "frostpeak", kind: "box", x: -50, z: -26, topY: 7.2, halfX: 3.2, halfZ: 3.4 },
  { id: "frostpeak-main", regionId: "frostpeak", kind: "disc", x: -52, z: -48, topY: 8.5, radius: 26, color: "#FFFFFF" },
  { id: "frostpeak-glider-deck", regionId: "frostpeak", kind: "box", x: -42, z: -52, topY: 10.6, halfX: 4.2, halfZ: 3.2, color: "#F3EDFF" },
  { id: "frostpeak-spire", regionId: "frostpeak", kind: "disc", x: -60, z: -56, topY: 12.2, radius: 5.5, color: "#FFFFFF" },

  // 6. Lavender Coast & bridge from Sky Gardens
  { id: "br-sky-lav-1", regionId: "sky-gardens", kind: "box", x: 49, z: 5, topY: 1.2, halfX: 3.2, halfZ: 5.5, rotationY: 0.2 },
  { id: "br-sky-lav-2", regionId: "lavender-coast", kind: "box", x: 52, z: 14, topY: 0.2, halfX: 3.2, halfZ: 5.5, rotationY: 0.2 },
  { id: "lavender-coast-main", regionId: "lavender-coast", kind: "disc", x: 56, z: 38, topY: -0.4, radius: 25, color: "#FAF6FF" },
  { id: "lavender-pier", regionId: "lavender-coast", kind: "box", x: 70, z: 46, topY: 0.05, halfX: 7.0, halfZ: 2.6, rotationY: 0.35, color: "#F3EDFF" },

  // 7. Ancient Realm (preserves 3 obelisks & vault!)
  { id: "ancient-main", regionId: "ancient-realm", kind: "disc", x: 0, z: -50, topY: 5.0, radius: 24, color: "#FFFFFF" },
  { id: "ancient-altar", regionId: "ancient-realm", kind: "box", x: 0, z: -44, topY: 5.5, halfX: 5.6, halfZ: 4.6, color: "#F3EDFF" },
  { id: "ancient-vault", regionId: "ancient-realm", kind: "box", x: 0, z: -54.5, topY: 5.2, halfX: 4.2, halfZ: 3.6, color: "#D7C3FF" },
  { id: "ancient-cave-ledge", regionId: "ancient-realm", kind: "disc", x: -16, z: -36, topY: 3.6, radius: 3.6, color: "#D7C3FF" },

  // 8. Sunset Desert & bridge from Sky Gardens
  { id: "br-sky-des-1", regionId: "sky-gardens", kind: "box", x: 67, z: -8, topY: 1.5, halfX: 5.5, halfZ: 3.0, rotationY: 0.22 },
  { id: "br-sky-des-2", regionId: "sunset-desert", kind: "box", x: 75, z: -5, topY: 1.0, halfX: 5.5, halfZ: 3.0, rotationY: 0.22 },
  { id: "desert-main", regionId: "sunset-desert", kind: "disc", x: 102, z: 4, topY: 0.8, radius: 32, color: "#FBF4FF" },
  { id: "desert-pyramid-base", regionId: "sunset-desert", kind: "box", x: 114, z: -10, topY: 1.6, halfX: 7.5, halfZ: 7.5, color: "#F3EDFF" },

  // 9. Crystal Caverns & cavern descent bridge from Sky Gardens
  { id: "br-sky-cav-1", regionId: "sky-gardens", kind: "box", x: 47, z: -37, topY: -1.8, halfX: 2.8, halfZ: 4.5 },
  { id: "br-sky-cav-2", regionId: "crystal-caverns", kind: "box", x: 49, z: -43, topY: -5.4, halfX: 2.8, halfZ: 4.5 },
  { id: "br-sky-cav-3", regionId: "crystal-caverns", kind: "box", x: 50, z: -49, topY: -8.2, halfX: 3.0, halfZ: 4.0 },
  { id: "caverns-main", regionId: "crystal-caverns", kind: "disc", x: 52, z: -68, topY: -9.0, radius: 26, color: "#4D268A" },

  // 10. Moonlight Island & sea bridge / lagoon from Lavender Coast
  { id: "br-lav-moon-1", regionId: "lavender-coast", kind: "box", x: 84, z: 53, topY: -0.25, halfX: 11.0, halfZ: 3.2, rotationY: 0.44, color: "#D7C3FF" },
  { id: "br-lav-moon-2", regionId: "moonlight-island", kind: "box", x: 100, z: 60, topY: -0.25, halfX: 11.0, halfZ: 3.2, rotationY: 0.44, color: "#D7C3FF" },
  { id: "moonlight-main", regionId: "moonlight-island", kind: "disc", x: 126, z: 72, topY: -0.2, radius: 26, color: "#F5EEFF" },
  { id: "moonlight-lighthouse-pad", regionId: "moonlight-island", kind: "disc", x: 138, z: 82, topY: 1.4, radius: 4.5, color: "#FFFFFF" },

  // 11. Royal Highlands & bridge from Violet Forest
  { id: "br-vio-roy-1", regionId: "violet-forest", kind: "box", x: -69, z: 1, topY: 2.6, halfX: 6.5, halfZ: 3.0, rotationY: -0.15 },
  { id: "br-vio-roy-2", regionId: "royal-highlands", kind: "box", x: -77, z: -1, topY: 3.8, halfX: 6.5, halfZ: 3.0, rotationY: -0.15 },
  { id: "royal-main", regionId: "royal-highlands", kind: "disc", x: -102, z: -4, topY: 4.2, radius: 30, color: "#FFFFFF" },
  { id: "royal-castle-courtyard", regionId: "royal-highlands", kind: "box", x: -114, z: -12, topY: 4.8, halfX: 7.0, halfZ: 6.0, color: "#F3EDFF" },

  // 12. The Lost Frontier & ridge bridge from Frostpeak Mountains
  { id: "br-fro-fro-1", regionId: "frostpeak", kind: "box", x: -75, z: -60, topY: 5.8, halfX: 6.0, halfZ: 3.2, rotationY: 0.48 },
  { id: "br-fro-fro-2", regionId: "lost-frontier", kind: "box", x: -84, z: -65, topY: 3.6, halfX: 6.0, halfZ: 3.2, rotationY: 0.48 },
  { id: "frontier-main", regionId: "lost-frontier", kind: "disc", x: -106, z: -78, topY: 2.5, radius: 30, color: "#EFE6FF" },

  // 13. Mirror Lake & boardwalk from Evergreen Valley
  { id: "br-ev-mir-1", regionId: "evergreen-valley", kind: "box", x: 0, z: 79, topY: 0.1, halfX: 3.5, halfZ: 6.0 },
  { id: "mirror-lake-water", regionId: "mirror-lake", kind: "disc", x: 0, z: 114, topY: -0.55, radius: 32, color: "#D7C3FF", isWater: true },
  { id: "mirror-lake-shore-pier", regionId: "mirror-lake", kind: "box", x: 0, z: 92, topY: 0.15, halfX: 4.8, halfZ: 8.5, color: "#FFFFFF" },
  { id: "mirror-lake-islet", regionId: "mirror-lake", kind: "disc", x: 0, z: 114, topY: 0.2, radius: 10.5, color: "#FFFFFF" },
  { id: "mirror-lake-village-deck", regionId: "mirror-lake", kind: "disc", x: -18, z: 98, topY: 0.2, radius: 8.5, color: "#F3EDFF" },
  { id: "mirror-lake-fishing-pier", regionId: "mirror-lake", kind: "box", x: 15, z: 104, topY: 0.15, halfX: 5.5, halfZ: 2.5, color: "#FFFFFF" },

  // 14. The Forgotten City & north viaduct from Ancient Realm
  { id: "br-anc-for-1", regionId: "ancient-realm", kind: "box", x: 0, z: -74, topY: 5.5, halfX: 3.4, halfZ: 6.0 },
  { id: "br-anc-for-2", regionId: "forgotten-city", kind: "box", x: 0, z: -83, topY: 6.0, halfX: 3.4, halfZ: 6.0 },
  { id: "forgotten-main", regionId: "forgotten-city", kind: "disc", x: 0, z: -118, topY: 6.2, radius: 34, color: "#F3EDFF" },
  { id: "forgotten-astral-core", regionId: "forgotten-city", kind: "disc", x: 0, z: -130, topY: 7.0, radius: 8.0, color: "#FFFFFF" },
];

export const PILLAR_OBSTACLES: PillarObstacle[] = [
  { id: "p-cel-1", regionId: "celestia", x: -7.2, z: 4.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-cel-2", regionId: "celestia", x: 7.2, z: 4.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-cel-3", regionId: "celestia", x: -7.2, z: -6.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-cel-4", regionId: "celestia", x: 7.2, z: -6.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-sky-1", regionId: "sky-gardens", x: 38, z: -11, yMin: 2, yMax: 9, radius: 0.7 },
  { id: "p-sky-2", regionId: "sky-gardens", x: 50, z: -12.5, yMin: 2, yMax: 9, radius: 0.7 },
  { id: "p-anc-1", regionId: "ancient-realm", x: -8.5, z: -36, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-anc-2", regionId: "ancient-realm", x: 8.5, z: -36, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-anc-3", regionId: "ancient-realm", x: -8.5, z: -48, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-anc-4", regionId: "ancient-realm", x: 8.5, z: -48, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-des-pyr", regionId: "sunset-desert", x: 114, z: -10, yMin: 0.8, yMax: 12, radius: 4.2 },
  { id: "p-roy-cas", regionId: "royal-highlands", x: -118, z: -14, yMin: 4.2, yMax: 16, radius: 3.8 },
];

export const PORTALS: PortalDefinition[] = [
  {
    id: "portal-arrival-garden",
    name: "Awakening Gate",
    regionId: "celestia",
    targetRegionId: "sky-gardens",
    position: [0, 0.35, -2],
    destination: [44, 2.7, -9.5],
    label: "Warp to Sky Gardens",
  },
  {
    id: "portal-celestia-violet",
    name: "Whispering Arch",
    regionId: "celestia",
    targetRegionId: "violet-forest",
    position: [-14, 0, -2],
    destination: [-40, 1.6, 8],
    label: "Warp to Violet Forest",
  },
  {
    id: "portal-celestia-desert",
    name: "Solstice Gate",
    regionId: "sky-gardens",
    targetRegionId: "sunset-desert",
    position: [56, 2.2, -14],
    destination: [90, 1.3, 6],
    label: "Warp to Sunset Desert",
  },
  {
    id: "portal-sky-caverns",
    name: "Crystal Descent",
    regionId: "sky-gardens",
    targetRegionId: "crystal-caverns",
    position: [44, 2.2, -28],
    destination: [48, -8.5, -56],
    label: "Descend to Crystal Caverns",
  },
  {
    id: "portal-coast-moonlight",
    name: "Moonlit Tide Gate",
    regionId: "lavender-coast",
    targetRegionId: "moonlight-island",
    position: [68, 0.05, 44],
    destination: [116, 0.3, 66],
    label: "Sail to Moonlight Island",
  },
  {
    id: "portal-violet-highlands",
    name: "Sovereign Waystone",
    regionId: "violet-forest",
    targetRegionId: "royal-highlands",
    position: [-58, 1.2, 2],
    destination: [-90, 4.7, 2],
    label: "Warp to Royal Highlands",
  },
  {
    id: "portal-frostpeak-frontier",
    name: "Horizon Rift",
    regionId: "frostpeak",
    targetRegionId: "lost-frontier",
    position: [-68, 8.5, -54],
    destination: [-94, 3.0, -68],
    label: "Warp to Lost Frontier",
  },
  {
    id: "portal-ancient-forgotten",
    name: "Chronicle Gate",
    regionId: "ancient-realm",
    targetRegionId: "forgotten-city",
    position: [0, 5.5, -46],
    destination: [0, 6.7, -96],
    label: "Warp to Forgotten City",
  },
  {
    id: "portal-forgotten-return",
    name: "Sanctuary Return Gate",
    regionId: "forgotten-city",
    targetRegionId: "celestia",
    position: [-14, 6.2, -104],
    destination: [0, 0.4, 7.5],
    label: "Return to Celestia City",
  },
];

export const TEMPLE_OBELISKS: ObeliskDefinition[] = [
  { id: "ob-west", label: "West Resonance Obelisk", position: [-6.4, 5.0, -40] },
  { id: "ob-east", label: "East Resonance Obelisk", position: [6.4, 5.0, -40] },
  { id: "ob-north", label: "North Sanctum Obelisk", position: [0, 5.5, -47] },
];

export const WORLD_STATIONS: WorldStation[] = [
  // Celestia City
  { id: "st-cel-wardrobe", regionId: "celestia", kind: "wardrobe", title: "Celestia Atelier", subtitle: "Character Style & Outfit Wardrobe", position: [-10, 0, 4] },
  { id: "st-cel-shop", regionId: "celestia", kind: "shop", title: "Grand Outfitters & Gear", subtitle: "Buy Outfits, Gifts & Vehicles", position: [12, 0, 5], refId: "general" },
  { id: "st-cel-cafe", regionId: "celestia", kind: "cafe", title: "Starlight Terrace Cafe", subtitle: "Board Games & Cafe Treats", position: [11, 0, 12], refId: "cafe" },
  { id: "st-cel-museum", regionId: "celestia", kind: "museum", title: "Museum of Aether", subtitle: "Exhibitions & Relic Donations", position: [-14, 0, -6] },
  { id: "st-cel-apt", regionId: "celestia", kind: "home", title: "Celestia City Apartment", subtitle: "Property & Grid Room Editor", position: [-16, 0, 9], refId: "celestia-apartment" },
  { id: "st-cel-craft", regionId: "celestia", kind: "crafting", title: "Sanctuary Workbench", subtitle: "Craft Decor, Tools & Potions", position: [7, 0, -9] },
  { id: "st-cel-trivia", regionId: "celestia", kind: "trivia", title: "Scholar Trivia Stage", subtitle: "Test Lore & Earn Shards", position: [-8, 0, 14], refId: "aether-trivia" },

  // Sky Gardens
  { id: "st-sky-parkour", regionId: "sky-gardens", kind: "minigame", title: "Parkour Discs Trial", subtitle: "Play Parkour Trials", position: [37, 2.2, -24], refId: "parkour-trials" },
  { id: "st-sky-dash", regionId: "sky-gardens", kind: "minigame", title: "Crystal Dash Ring", subtitle: "Play Crystal Dash", position: [52, 2.2, -16], refId: "crystal-dash" },

  // Violet Forest
  { id: "st-vio-cabin", regionId: "violet-forest", kind: "home", title: "Violet Forest Cabin", subtitle: "Cozy Woodland Property", position: [-52, 1.2, 16], refId: "violet-cabin" },
  { id: "st-vio-maze", regionId: "violet-forest", kind: "minigame", title: "Whispering Maze", subtitle: "Play Maze Explorer", position: [-48, 1.2, -6], refId: "maze-explorer" },
  { id: "st-vio-runner", regionId: "violet-forest", kind: "minigame", title: "Forest Sprint Trail", subtitle: "Play Forest Runner", position: [-34, 1.2, 14], refId: "forest-runner" },

  // Evergreen Valley
  { id: "st-ev-cottage", regionId: "evergreen-valley", kind: "home", title: "Countryside Cottage", subtitle: "Starter Garden Home", position: [-12, 0.4, 56], refId: "evergreen-cottage" },
  { id: "st-ev-delivery", regionId: "evergreen-valley", kind: "minigame", title: "Windmill Courier Post", subtitle: "Play Delivery Challenge", position: [12, 0.4, 48], refId: "delivery-challenge" },
  { id: "st-ev-balloon", regionId: "evergreen-valley", kind: "minigame", title: "Festival Balloon Range", subtitle: "Play Balloon Pop", position: [6, 0.4, 62], refId: "balloon-pop" },

  // Frostpeak
  { id: "st-fro-lodge", regionId: "frostpeak", kind: "home", title: "Frostpeak Mountain Lodge", subtitle: "Alpine Retreat Property", position: [-44, 8.5, -39], refId: "frostpeak-lodge" },
  { id: "st-fro-glider", regionId: "frostpeak", kind: "minigame", title: "Summit Glider Launch", subtitle: "Play Sky Glider Challenge", position: [-42, 10.6, -52], refId: "sky-glider" },
  { id: "st-fro-climb", regionId: "frostpeak", kind: "minigame", title: "Frost Spire Ascent", subtitle: "Play Mountain Climb", position: [-57, 8.5, -52], refId: "mountain-climb" },
  { id: "st-fro-dungeon", regionId: "frostpeak", kind: "dungeon", title: "Frozen Sanctuary", subtitle: "Enter Dungeon & Puzzle Trial", position: [-59, 8.5, -45], refId: "frozen-sanctuary" },

  // Lavender Coast
  { id: "st-lav-house", regionId: "lavender-coast", kind: "home", title: "Lavender Beach House", subtitle: "Oceanfront Property", position: [48, -0.4, 34], refId: "lavender-beach-house" },
  { id: "st-lav-shop", regionId: "lavender-coast", kind: "shop", title: "Coastal Clothing Boutique", subtitle: "Marine & Resort Apparel", position: [60, -0.4, 30], refId: "clothing" },

  // Ancient Realm
  { id: "st-anc-dungeon", regionId: "ancient-realm", kind: "dungeon", title: "Ancient Temple Sanctum", subtitle: "Enter Obelisk Sanctum Dungeon", position: [0, 5.5, -49], refId: "ancient-temple" },
  { id: "st-anc-puzzle", regionId: "ancient-realm", kind: "minigame", title: "Mechanism Pedestal", subtitle: "Play Temple Puzzle", position: [7, 5.0, -41], refId: "temple-puzzle" },

  // Sunset Desert
  { id: "st-des-shop", regionId: "sunset-desert", kind: "shop", title: "Dune Caravan Bazaar", subtitle: "Exotic Gifts, Furnishings & Gear", position: [94, 0.8, 12], refId: "furniture" },
  { id: "st-des-dungeon", regionId: "sunset-desert", kind: "dungeon", title: "Desert Ruins Tomb", subtitle: "Pressure-Plate Pyramid Dungeon", position: [108, 0.8, -6], refId: "desert-ruins" },
  { id: "st-des-hunt", regionId: "sunset-desert", kind: "minigame", title: "Mirage Treasure Tent", subtitle: "Play Treasure Hunt", position: [90, 0.8, -10], refId: "treasure-hunt" },

  // Crystal Caverns
  { id: "st-cav-dungeon", regionId: "crystal-caverns", kind: "dungeon", title: "Crystal Cave Heart", subtitle: "Prismatic Light Reflection Trial", position: [56, -9.0, -76], refId: "crystal-cave" },
  { id: "st-cav-match", regionId: "crystal-caverns", kind: "minigame", title: "Resonance Crystal Loom", subtitle: "Play Crystal Matching", position: [44, -9.0, -68], refId: "crystal-matching" },
  { id: "st-cav-forge", regionId: "crystal-caverns", kind: "crafting", title: "Ancient Geode Forge", subtitle: "Craft Rare Minerals & Artifacts", position: [58, -9.0, -61] },

  // Moonlight Island
  { id: "st-moo-dungeon", regionId: "moonlight-island", kind: "dungeon", title: "Underwater Ruins", subtitle: "Tidal Sanctum Dive Dungeon", position: [132, -0.2, 62], refId: "underwater-ruins" },
  { id: "st-moo-photo", regionId: "moonlight-island", kind: "minigame", title: "Lighthouse Lookout", subtitle: "Play Photography Challenge", position: [138, 1.4, 82], refId: "photography-challenge" },

  // Royal Highlands
  { id: "st-roy-mansion", regionId: "royal-highlands", kind: "home", title: "Highland Royal Mansion", subtitle: "Unlockable Estate & Trophy Hall", position: [-96, 4.2, 8], refId: "royal-mansion" },
  { id: "st-roy-horse", regionId: "royal-highlands", kind: "minigame", title: "Royal Equestrian Track", subtitle: "Play Horse Racing", position: [-94, 4.2, -16], refId: "horse-racing" },
  { id: "st-roy-dungeon", regionId: "royal-highlands", kind: "dungeon", title: "Forgotten Castle Crypt", subtitle: "Switch Gate Chamber Dungeon", position: [-112, 4.2, -16], refId: "forgotten-castle" },
  { id: "st-roy-pet", regionId: "royal-highlands", kind: "shop", title: "Royal Pet Outfitter", subtitle: "Pet Treats & Accessories", position: [-88, 4.2, 6], refId: "pet" },

  // Lost Frontier
  { id: "st-fro-archery", regionId: "lost-frontier", kind: "minigame", title: "Frontier Archery Range", subtitle: "Play Sporting Archery", position: [-102, 2.5, -86], refId: "archery-range" },
  { id: "st-fro-alchemy", regionId: "lost-frontier", kind: "crafting", title: "Expedition Alchemy Kettle", subtitle: "Brew Exploration Potions", position: [-98, 2.5, -70] },

  // Mirror Lake
  { id: "st-mir-fish", regionId: "mirror-lake", kind: "fishing", title: "Mirror Lake Fishing Pier", subtitle: "Play Fishing Challenge", position: [15, 0.15, 104], refId: "fishing-challenge" },
  { id: "st-mir-boat", regionId: "mirror-lake", kind: "minigame", title: "Regatta Boat Dock", subtitle: "Play Boat Racing", position: [0, 0.15, 96], refId: "boat-racing" },
  { id: "st-mir-viewpoint", regionId: "mirror-lake", kind: "viewpoint", title: "Mirror Islet Overlook", subtitle: "Scenic Vista & Hidden Object Search", position: [0, 0.2, 114] },
  { id: "st-mir-board", regionId: "mirror-lake", kind: "board-game", title: "Lakeside Memory Pavilion", subtitle: "Play Memory Tiles", position: [-18, 0.2, 98], refId: "memory-tiles" },

  // Forgotten City
  { id: "st-for-library", regionId: "forgotten-city", kind: "dungeon", title: "Underground Library", subtitle: "Pattern Rune Archive Dungeon", position: [-14, 6.2, -118], refId: "underground-library" },
  { id: "st-for-relicshop", regionId: "forgotten-city", kind: "shop", title: "Chronicle Relic Trader", subtitle: "Ancient Books & Collector Displays", position: [12, 6.2, -110], refId: "relic" },
];

export const RESOURCE_NODES: ResourceNode[] = [
  { id: "res-cel-1", regionId: "celestia", resourceType: "crystal", itemId: "res-crystal-shard", label: "Prism Quartz", position: [6, 0, -5] },
  { id: "res-sky-1", regionId: "sky-gardens", resourceType: "flower", itemId: "res-lavender-bloom", label: "Sky Lavender", position: [40, 2.2, -18] },
  { id: "res-sky-2", regionId: "sky-gardens", resourceType: "herb", itemId: "res-silver-herb", label: "Mist Herb", position: [48, 2.2, -12] },
  { id: "res-vio-1", regionId: "violet-forest", resourceType: "wood", itemId: "res-amethyst-wood", label: "Amethyst Timber", position: [-38, 1.2, 10] },
  { id: "res-vio-2", regionId: "violet-forest", resourceType: "herb", itemId: "res-silver-herb", label: "Moon Dew Leaf", position: [-50, 1.2, 4] },
  { id: "res-ev-1", regionId: "evergreen-valley", resourceType: "flower", itemId: "res-lavender-bloom", label: "Meadow Blossom", position: [-6, 0.4, 48] },
  { id: "res-ev-2", regionId: "evergreen-valley", resourceType: "wood", itemId: "res-amethyst-wood", label: "Evergreen Bough", position: [8, 0.4, 56] },
  { id: "res-fro-1", regionId: "frostpeak", resourceType: "stone", itemId: "res-marble-stone", label: "Frost Marble", position: [-54, 8.5, -42] },
  { id: "res-fro-2", regionId: "frostpeak", resourceType: "mineral", itemId: "res-starlight-ore", label: "Glacier Ore", position: [-48, 8.5, -54] },
  { id: "res-lav-1", regionId: "lavender-coast", resourceType: "stone", itemId: "res-marble-stone", label: "Tidal Coral Stone", position: [54, -0.4, 44] },
  { id: "res-anc-1", regionId: "ancient-realm", resourceType: "ancient-relic", itemId: "res-ancient-core", label: "Runed Fragment", position: [-6, 5.0, -52] },
  { id: "res-des-1", regionId: "sunset-desert", resourceType: "mineral", itemId: "res-starlight-ore", label: "Sunstone Vein", position: [106, 0.8, 10] },
  { id: "res-cav-1", regionId: "crystal-caverns", resourceType: "crystal", itemId: "res-crystal-shard", label: "Cavern Amethyst", position: [56, -9.0, -64] },
  { id: "res-cav-2", regionId: "crystal-caverns", resourceType: "mineral", itemId: "res-starlight-ore", label: "Abyssal Ore", position: [44, -9.0, -72] },
  { id: "res-moo-1", regionId: "moonlight-island", resourceType: "flower", itemId: "res-lavender-bloom", label: "Moonflower", position: [122, -0.2, 76] },
  { id: "res-roy-1", regionId: "royal-highlands", resourceType: "flower", itemId: "res-lavender-bloom", label: "Royal Violet", position: [-96, 4.2, 0] },
  { id: "res-frn-1", regionId: "lost-frontier", resourceType: "wood", itemId: "res-amethyst-wood", label: "Frontier Cedar", position: [-110, 2.5, -72] },
  { id: "res-mir-1", regionId: "mirror-lake", resourceType: "fish", itemId: "res-silver-koi", label: "Mirror Koi", position: [12, 0.15, 104] },
  { id: "res-for-1", regionId: "forgotten-city", resourceType: "ancient-relic", itemId: "res-ancient-core", label: "Clockwork Coil", position: [8, 6.2, -124] },
];

export const COLLECTIBLES: CollectibleDefinition[] = [
  // Crystals (original + expanded across 14 regions = 16 crystals)
  { id: "cry-cel-1", title: "Crystal of First Dawn", category: "crystal", regionId: "celestia", hint: "Near the northern colonnade in Celestia City.", position: [5.2, 1.35, -4.6] },
  { id: "cry-cel-2", title: "Fountain Plaza Prism", category: "crystal", regionId: "celestia", hint: "Hovering beside Celestia's marble fountain.", position: [-10.5, 1.35, 11] },
  { id: "cry-sky-1", title: "Blossom Grove Shard", category: "crystal", regionId: "sky-gardens", hint: "Under the white canopy in Sky Gardens.", position: [42, 3.5, -18.8] },
  { id: "cry-sky-2", title: "Hidden Waterfall Alcove Shard", category: "crystal", regionId: "sky-gardens", hint: "Across the northern cliff steps behind Sky Gardens.", position: [54, 3.3, -34], secret: true },
  { id: "cry-vio-1", title: "Whispering Maze Core", category: "crystal", regionId: "violet-forest", hint: "Inside the northwestern grove of Violet Forest.", position: [-50, 2.4, -4] },
  { id: "cry-ev-1", title: "Windmill Breeze Crystal", category: "crystal", regionId: "evergreen-valley", hint: "Beside the ivory windmill hill.", position: [12, 1.7, 54] },
  { id: "cry-fro-1", title: "Crown Crystal of Frostpeak", category: "crystal", regionId: "frostpeak", hint: "Climb the Frost Spire above the Mountain Lodge.", position: [-60, 13.6, -56] },
  { id: "cry-lav-1", title: "Tidal Pearl Prism", category: "crystal", regionId: "lavender-coast", hint: "At the end of Lavender Coast harbor pier.", position: [74, 1.4, 48] },
  { id: "cry-anc-1", title: "Sanctum Courtyard Shard", category: "crystal", regionId: "ancient-realm", hint: "Resting near the eastern columns of Ancient Realm.", position: [10.4, 6.4, -39.5] },
  { id: "cry-anc-vault", title: "Vault of Resonance Core", category: "crystal", regionId: "ancient-realm", hint: "Harmonize all 3 Resonance Obelisks to unseal the Vault.", position: [0, 6.7, -54.5], requiresVaultOpen: true, secret: true },
  { id: "cry-des-1", title: "Mirage Oasis Prism", category: "crystal", regionId: "sunset-desert", hint: "Floating over the shaded oasis pools.", position: [88, 2.2, -12] },
  { id: "cry-cav-1", title: "Subterranean Heart Shard", category: "crystal", regionId: "crystal-caverns", hint: "Overlooking the underground Crystal Cavern lake.", position: [54, -7.5, -72] },
  { id: "cry-moo-1", title: "Moonlight Beacon Crystal", category: "crystal", regionId: "moonlight-island", hint: "Beside the Ancient Lighthouse overlooking the sea.", position: [138, 3.0, 82] },
  { id: "cry-roy-1", title: "Sovereign Rose Prism", category: "crystal", regionId: "royal-highlands", hint: "In the center of the Royal Botanical Gardens.", position: [-96, 5.5, 6] },
  { id: "cry-frn-1", title: "Star Monolith Crystal", category: "crystal", regionId: "lost-frontier", hint: "Ringed by ancient stones in The Lost Frontier.", position: [-116, 3.8, -74] },
  { id: "cry-mir-1", title: "Mirror Islet Reflection", category: "crystal", regionId: "mirror-lake", hint: "On the tranquil center island of Mirror Lake.", position: [0, 1.6, 114] },
  { id: "cry-for-1", title: "Astral Core Heart", category: "crystal", regionId: "forgotten-city", hint: "Crowning the Forgotten City's Astral Core Tower.", position: [0, 8.5, -130] },

  // Books, Documents, Rare Flowers, Postcards, Maps, Artifacts, Statues, Accessories
  { id: "book-cel-1", title: "Chronicle of the Sky Architects", category: "ancient-book", regionId: "celestia", hint: "Near the Museum steps.", position: [-12, 1.1, -8] },
  { id: "book-for-1", title: "Tome of Lost Light IV", category: "ancient-book", regionId: "forgotten-city", hint: "By the Underground Library entrance.", position: [-14, 7.4, -118] },
  { id: "doc-anc-1", title: "Obelisk Architect Blueprint", category: "historical-doc", regionId: "ancient-realm", hint: "Inside the hidden southwest cliff cave.", position: [-16, 4.9, -36], secret: true },
  { id: "doc-roy-1", title: "Royal Charter of Celestia", category: "historical-doc", regionId: "royal-highlands", hint: "Tucked near the Castle wall alcove.", position: [-114, 6.0, -12] },
  { id: "flw-sky-1", title: "Luminous Sky Lotus", category: "rare-flower", regionId: "sky-gardens", hint: "Blooms by the waterfall mist.", position: [56, 3.4, -14] },
  { id: "flw-vio-1", title: "Nocturne Amethyst Orchid", category: "rare-flower", regionId: "violet-forest", hint: "Hidden in the southern woods.", position: [-42, 2.3, 18] },
  { id: "flw-ev-1", title: "Dewdrop Lavender Clover", category: "rare-flower", regionId: "evergreen-valley", hint: "Behind the Countryside Cottage.", position: [-14, 1.5, 60] },
  { id: "flw-moo-1", title: "Moonbeam Hibiscus", category: "rare-flower", regionId: "moonlight-island", hint: "At the edge of the Moonlit Waterfall.", position: [128, 1.1, 78] },
  { id: "post-cel-1", title: "Postcard: Dawn Over Celestia", category: "postcard", regionId: "celestia", hint: "Beside Starlight Cafe.", position: [15, 1.2, 12] },
  { id: "post-des-1", title: "Postcard: Sunset Pyramids", category: "postcard", regionId: "sunset-desert", hint: "On the sandstone lookout ridge.", position: [112, 2.8, -6] },
  { id: "post-mir-1", title: "Postcard: Stillness of Mirror Lake", category: "postcard", regionId: "mirror-lake", hint: "At the scenic lakeside dock.", position: [-14, 1.4, 98] },
  { id: "map-des-1", title: "Caravan Sunken Map", category: "treasure-map", regionId: "sunset-desert", hint: "Near the Bazaar tents.", position: [94, 2.0, 14] },
  { id: "map-fro-1", title: "Frontier Expedition Chart", category: "treasure-map", regionId: "lost-frontier", hint: "Beside the Expedition Tent.", position: [-104, 3.7, -86] },
  { id: "art-des-1", title: "Golden-Violet Sun Sundial", category: "museum-artifact", regionId: "sunset-desert", hint: "East side of the Great Pyramid.", position: [118, 2.0, -14] },
  { id: "art-cav-1", title: "Resonant Geode Amphora", category: "museum-artifact", regionId: "crystal-caverns", hint: "Southern alcove of Crystal Caverns.", position: [56, -7.8, -56] },
  { id: "art-for-1", title: "Astrolabe of First Kings", category: "museum-artifact", regionId: "forgotten-city", hint: "Ruined plaza of The Forgotten City.", position: [10, 7.4, -120] },
  { id: "stat-fro-1", title: "Hidden Frost Guardian Idol", category: "hidden-statue", regionId: "frostpeak", hint: "Behind the Frozen Sanctuary cliff.", position: [-62, 9.7, -42], secret: true },
  { id: "stat-moo-1", title: "Hidden Seawarden Idol", category: "hidden-statue", regionId: "moonlight-island", hint: "Tucked near the eastern tide rocks.", position: [134, 1.0, 66], secret: true },
  { id: "acc-roy-1", title: "Astral Star Beret", category: "special-accessory", regionId: "royal-highlands", hint: "Gift left near the Castle Courtyard bench.", position: [-108, 5.4, -6] },
  { id: "acc-lav-1", title: "Pearl Explorer Frames", category: "special-accessory", regionId: "lavender-coast", hint: "Along the southern Lavender Coast rocks.", position: [62, 0.8, 48] },
];

export function isInsideSurface(px: number, pz: number, s: SurfaceShape): boolean {
  if (s.kind === "disc") {
    return Math.hypot(px - s.x, pz - s.z) <= s.radius + 0.25;
  }
  const dx = px - s.x;
  const dz = pz - s.z;
  const angle = -(s.rotationY ?? 0);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const lx = dx * cos - dz * sin;
  const lz = dx * sin + dz * cos;
  return Math.abs(lx) <= s.halfX + 0.25 && Math.abs(lz) <= s.halfZ + 0.25;
}

export function findGroundY(px: number, py: number, pz: number): number | null {
  let highest: number | null = null;
  for (const s of WALKABLE_SURFACES) {
    if (isInsideSurface(px, pz, s) && s.topY <= py + 1.1) {
      if (highest === null || s.topY > highest) {
        highest = s.topY;
      }
    }
  }
  return highest;
}

export function detectRegionAt(x: number, y: number, z: number): RegionId {
  let bestId: RegionId = "celestia";
  let bestScore = Number.POSITIVE_INFINITY;
  for (const r of REGION_LIST) {
    const dx = x - r.center[0];
    const dz = z - r.center[2];
    const dy = (y - r.floorY) * 2.2;
    const dist = Math.hypot(dx, dz, dy) / Math.max(16, r.radius);
    if (dist < bestScore) {
      bestScore = dist;
      bestId = r.id;
    }
  }
  return bestId;
}

export function getActiveStreamedRegions(currentRegion: RegionId, pos: [number, number, number]): Set<RegionId> {
  const active = new Set<RegionId>([currentRegion]);
  for (const r of REGION_LIST) {
    const d = Math.hypot(pos[0] - r.center[0], pos[2] - r.center[2]);
    if (d < 92) {
      active.add(r.id);
    }
  }
  return active;
}
