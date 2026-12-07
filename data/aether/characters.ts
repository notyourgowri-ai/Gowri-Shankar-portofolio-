import type {
  BackpackId,
  CharacterAppearance,
  CharacterPreset,
  GlassesId,
  HairstyleId,
  HatId,
  JewelleryId,
  OutfitId,
  PlayableCharacterId,
  PlayableCharacterProfile,
  WalkStyleId,
} from "./types";

export const PLAYABLE_CHARACTERS: PlayableCharacterProfile[] = [
  {
    id: "aeloria",
    name: "Aeloria",
    title: "Astral Cartographer",
    bio: "Born in Celestia City, Aeloria charts floating sea currents and unseals ancient skyway archives.",
    homeRegion: "celestia",
    questId: "q-char-aeloria",
    defaultAppearance: {
      characterId: "aeloria",
      hairstyle: "crown-braid",
      hairColor: "#F3EDFF",
      outfit: "celestial-robe",
      outfitColor: "#FFFFFF",
      shoeColor: "#32145F",
      hat: "astral-circlet",
      backpack: "crystal-pack",
      glasses: "none",
      jewellery: "astral-pendant",
      walkStyle: "balanced",
    },
  },
  {
    id: "kaelen",
    name: "Kaelen",
    title: "Skyguard Warden",
    bio: "A Frostpeak defender trained to soar through winter gales and guard the Highland citadels.",
    homeRegion: "frostpeak",
    questId: "q-char-kaelen",
    defaultAppearance: {
      characterId: "kaelen",
      hairstyle: "sky-crest",
      hairColor: "#32145F",
      outfit: "highland-coat",
      outfitColor: "#8055D9",
      shoeColor: "#1E093D",
      hat: "none",
      backpack: "expedition-roll",
      glasses: "desert-goggles",
      jewellery: "royal-signet",
      walkStyle: "heroic",
    },
  },
  {
    id: "lyra",
    name: "Lyra",
    title: "Botanist Sage",
    bio: "Tends luminous lavender blooms across Sky Gardens and records rare wildlife across Evergreen Valley.",
    homeRegion: "sky-gardens",
    questId: "q-char-lyra",
    defaultAppearance: {
      characterId: "lyra",
      hairstyle: "mystic-long",
      hairColor: "#D7C3FF",
      outfit: "frontier-ranger",
      outfitColor: "#F3EDFF",
      shoeColor: "#4D268A",
      hat: "sun-brim",
      backpack: "crystal-pack",
      glasses: "starlight-frames",
      jewellery: "moon-earrings",
      walkStyle: "mystic-float",
    },
  },
  {
    id: "vesper",
    name: "Vesper",
    title: "Shadow Scholar",
    bio: "A historian of The Forgotten City decoding ancient runes and illuminating crystal cavern secrets.",
    homeRegion: "forgotten-city",
    questId: "q-char-vesper",
    defaultAppearance: {
      characterId: "vesper",
      hairstyle: "scholar-bun",
      hairColor: "#6B42C4",
      outfit: "citadel-tunic",
      outfitColor: "#32145F",
      shoeColor: "#FFFFFF",
      hat: "star-beret",
      backpack: "aether-wings",
      glasses: "scholar-monocle",
      jewellery: "astral-pendant",
      walkStyle: "balanced",
    },
  },
];

export const HAIRSTYLES: { id: HairstyleId; label: string }[] = [
  { id: "crown-braid", label: "Crown Braid" },
  { id: "windswept", label: "Windswept Bob" },
  { id: "mystic-long", label: "Long Mystic" },
  { id: "scholar-bun", label: "Scholar Bun" },
  { id: "sky-crest", label: "Sky Crest" },
];

export const OUTFITS: { id: OutfitId; label: string; starterUnlocked?: boolean; unlockHint: string }[] = [
  { id: "citadel-tunic", label: "Celestia Traveler Tunic", starterUnlocked: true, unlockHint: "Starter attire" },
  { id: "celestial-robe", label: "Celestial Starlight Robe", starterUnlocked: true, unlockHint: "Starter attire" },
  { id: "highland-coat", label: "Royal Highland Coat", unlockHint: "Quest or Celestia Boutique" },
  { id: "desert-cloak", label: "Sunset Desert Nomad Cloak", unlockHint: "Sunset Desert Shop or Quest" },
  { id: "frontier-ranger", label: "Lost Frontier Ranger Suit", unlockHint: "Frontier Quest or Boutique" },
  { id: "moonlight-diver", label: "Moonlight Tide Suit", unlockHint: "Lavender Coast Boutique" },
];

export const HATS: { id: HatId; label: string; starterUnlocked?: boolean }[] = [
  { id: "none", label: "None", starterUnlocked: true },
  { id: "astral-circlet", label: "Astral Luminous Halo", starterUnlocked: true },
  { id: "sun-brim", label: "Lavender Sun Hat" },
  { id: "explorer-hat", label: "Frontier Explorer Hat" },
  { id: "star-beret", label: "Twilight Star Beret" },
  { id: "royal-crown", label: "Sovereign White Crown" },
];

export const BACKPACKS: { id: BackpackId; label: string; starterUnlocked?: boolean }[] = [
  { id: "none", label: "Lavender Scarf", starterUnlocked: true },
  { id: "crystal-pack", label: "Crystal Prism Satchel", starterUnlocked: true },
  { id: "expedition-roll", label: "Traveler Bedroll Pack" },
  { id: "ranger-quiver", label: "Sport Archery Quiver" },
  { id: "aether-wings", label: "Sylph Wing Mantle" },
];

export const GLASSES: { id: GlassesId; label: string }[] = [
  { id: "none", label: "None" },
  { id: "starlight-frames", label: "Starlight Glasses" },
  { id: "scholar-monocle", label: "Astral Monocle" },
  { id: "desert-goggles", label: "Dune Wind Goggles" },
];

export const JEWELLERY: { id: JewelleryId; label: string }[] = [
  { id: "none", label: "None" },
  { id: "astral-pendant", label: "Violet Crystal Pendant" },
  { id: "moon-earrings", label: "Crescent Pearl Earrings" },
  { id: "royal-signet", label: "Celestia Crest Pin" },
];

export const WALK_STYLES: { id: WalkStyleId; label: string }[] = [
  { id: "balanced", label: "Balanced Traveler" },
  { id: "heroic", label: "Highland Stride" },
  { id: "mystic-float", label: "Astral Glide" },
];

export const PALETTE_SWATCHES = {
  hair: ["#FFFFFF", "#F3EDFF", "#D7C3FF", "#8055D9", "#32145F", "#241340"],
  outfit: ["#FFFFFF", "#F3EDFF", "#D7C3FF", "#8055D9", "#5B32B0", "#32145F"],
  shoes: ["#32145F", "#1A0933", "#8055D9", "#D7C3FF", "#FFFFFF"],
};

export const DEFAULT_PRESETS: CharacterPreset[] = [
  {
    id: "preset-sanctuary",
    name: "Sanctuary Classic",
    appearance: PLAYABLE_CHARACTERS[0].defaultAppearance,
  },
  {
    id: "preset-night-scholar",
    name: "Midnight Scholar",
    appearance: PLAYABLE_CHARACTERS[3].defaultAppearance,
  },
];

export function cloneAppearance(a: CharacterAppearance): CharacterAppearance {
  return { ...a };
}
