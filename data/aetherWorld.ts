export * from "./aether/types";
export * from "./aether/world";
export * from "./aether/simulation";
export * from "./aether/characters";
export * from "./aether/companions";
export * from "./aether/vehicles";
export * from "./aether/housing";
export * from "./aether/economy";
export * from "./aether/npcs";
export * from "./aether/quests";
export * from "./aether/dungeons";
export * from "./aether/wildlife";
export * from "./aether/activities";

// Compatibility aliases
import { REGIONS, COLLECTIBLES, detectRegionAt } from "./aether/world";
import type { CollectibleDefinition, RegionId } from "./aether/types";

export type AreaId = RegionId;
export type CrystalDefinition = CollectibleDefinition;
export const AREAS = REGIONS;
export const CRYSTALS = COLLECTIBLES;
export const detectAreaAt = detectRegionAt;
