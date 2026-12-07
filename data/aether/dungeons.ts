import type { DungeonDefinition } from "./types";

export const DUNGEONS: DungeonDefinition[] = [
  {
    id: "ancient-temple",
    name: "Ancient Temple Sanctum",
    regionId: "ancient-realm",
    entrancePosition: [0, 5.5, -49],
    puzzleType: "obelisks",
    description:
      "Sacred marble chamber beneath the Three Obelisks featuring harmonic stone switches and a friendly Light Warden trial.",
    guardianTrialName: "Sentinel of the First Chord",
    stepsCount: 3,
    rewardShards: 160,
    rewardXp: 140,
    rewardCollectibleId: "cry-anc-vault",
  },
  {
    id: "crystal-cave",
    name: "Crystal Cave Heart",
    regionId: "crystal-caverns",
    entrancePosition: [56, -9.0, -76],
    puzzleType: "light-reflection",
    description:
      "Rotate mirrored prism crystals to bounce amethyst beams onto three dormant light receivers.",
    guardianTrialName: "Geode Prism Resonator",
    stepsCount: 4,
    rewardShards: 190,
    rewardXp: 160,
    rewardCollectibleId: "art-cav-1",
  },
  {
    id: "underground-library",
    name: "Underground Library",
    regionId: "forgotten-city",
    entrancePosition: [-14, 6.2, -118],
    puzzleType: "pattern-runes",
    description:
      "Decode the Four Chronos Rune Tablets in matching historical order to unseal the Lost Light Folio.",
    guardianTrialName: "Automaton Archivist",
    stepsCount: 4,
    rewardShards: 240,
    rewardXp: 210,
    rewardCollectibleId: "book-for-1",
  },
  {
    id: "desert-ruins",
    name: "Desert Ruins Tomb",
    regionId: "sunset-desert",
    entrancePosition: [108, 0.8, -6],
    puzzleType: "pressure-plates",
    description:
      "Navigate sandstone halls beneath the Great Pyramid and trigger golden-violet weight plates without resetting the sequence.",
    guardianTrialName: "Sandstone Sphinx Construct",
    stepsCount: 4,
    rewardShards: 185,
    rewardXp: 155,
    rewardCollectibleId: "art-des-1",
  },
  {
    id: "forgotten-castle",
    name: "Forgotten Castle Crypt",
    regionId: "royal-highlands",
    entrancePosition: [-112, 4.2, -16],
    puzzleType: "switch-gate",
    description:
      "Cross terraced guard vaults behind Royal Highlands Castle and align three heraldic gate levers.",
    guardianTrialName: "Warden Knight Construct",
    stepsCount: 3,
    rewardShards: 205,
    rewardXp: 175,
    rewardCollectibleId: "doc-roy-1",
  },
  {
    id: "frozen-sanctuary",
    name: "Frozen Sanctuary",
    regionId: "frostpeak",
    entrancePosition: [-59, 8.5, -45],
    puzzleType: "moving-ice",
    description:
      "Time your leaps across rhythmic floating frost platforms to harmonize Frostpeak's crystal bell.",
    guardianTrialName: "Glacier Crystal Echo",
    stepsCount: 4,
    rewardShards: 180,
    rewardXp: 150,
    rewardCollectibleId: "stat-fro-1",
  },
  {
    id: "underwater-ruins",
    name: "Underwater Ruins",
    regionId: "moonlight-island",
    entrancePosition: [132, -0.2, 62],
    puzzleType: "tidal-switches",
    description:
      "Venture through translucent coral arches off Moonlight Island and activate sea-pearl switches on the tide rhythm.",
    guardianTrialName: "Tidewarden Pearl Orb",
    stepsCount: 3,
    rewardShards: 195,
    rewardXp: 165,
    rewardCollectibleId: "stat-moo-1",
  },
];

export const DUNGEON_MAP = Object.fromEntries(DUNGEONS.map((d) => [d.id, d]));
