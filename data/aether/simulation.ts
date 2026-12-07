import type {
  RegionId,
  SeasonType,
  TimeOfDayPhase,
  WeatherType,
  WorldEventDefinition,
} from "./types";

export interface AtmospherePalette {
  phase: TimeOfDayPhase;
  skyColor: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  sunColor: string;
  sunIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  hemiSky: string;
  hemiGround: string;
  sunPosition: [number, number, number];
  starOpacity: number;
}

export function getTimePhase(timeMinutes: number): TimeOfDayPhase {
  const m = ((timeMinutes % 1440) + 1440) % 1440;
  if (m >= 300 && m < 450) return "sunrise"; // 05:00 - 07:30
  if (m >= 450 && m < 720) return "morning"; // 07:30 - 12:00
  if (m >= 720 && m < 1050) return "afternoon"; // 12:00 - 17:30
  if (m >= 1050 && m < 1200) return "sunset"; // 17:30 - 20:00
  return "night"; // 20:00 - 05:00
}

export function formatGameClock(timeMinutes: number): string {
  const total = Math.floor(((timeMinutes % 1440) + 1440) % 1440);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
}

export function getAtmospherePalette(
  timeMinutes: number,
  weather: WeatherType,
  season: SeasonType,
  regionId: RegionId
): AtmospherePalette {
  const phase = getTimePhase(timeMinutes);

  // Strict white-and-purple palette harmony across times of day
  const baseByPhase: Record<TimeOfDayPhase, AtmospherePalette> = {
    sunrise: {
      phase: "sunrise",
      skyColor: "#EEDBFF",
      fogColor: "#E8D2FF",
      fogNear: 52,
      fogFar: 170,
      sunColor: "#FFFFFF",
      sunIntensity: 1.35,
      ambientColor: "#F3EDFF",
      ambientIntensity: 0.72,
      hemiSky: "#FFFFFF",
      hemiGround: "#6A42B5",
      sunPosition: [60, 28, 22],
      starOpacity: 0.18,
    },
    morning: {
      phase: "morning",
      skyColor: "#EAE0FF",
      fogColor: "#E5D8FF",
      fogNear: 56,
      fogFar: 185,
      sunColor: "#FFFFFF",
      sunIntensity: 1.6,
      ambientColor: "#F6F1FF",
      ambientIntensity: 0.78,
      hemiSky: "#FFFFFF",
      hemiGround: "#4E2A91",
      sunPosition: [36, 56, 28],
      starOpacity: 0.0,
    },
    afternoon: {
      phase: "afternoon",
      skyColor: "#E3D4FF",
      fogColor: "#DDD0FE",
      fogNear: 56,
      fogFar: 185,
      sunColor: "#FFFFFF",
      sunIntensity: 1.65,
      ambientColor: "#F3EDFF",
      ambientIntensity: 0.76,
      hemiSky: "#FFFFFF",
      hemiGround: "#32145F",
      sunPosition: [-22, 62, 18],
      starOpacity: 0.0,
    },
    sunset: {
      phase: "sunset",
      skyColor: "#C8A9F8",
      fogColor: "#C19CF7",
      fogNear: 48,
      fogFar: 165,
      sunColor: "#F3EDFF",
      sunIntensity: 1.32,
      ambientColor: "#D7C3FF",
      ambientIntensity: 0.68,
      hemiSky: "#EBDFFF",
      hemiGround: "#32145F",
      sunPosition: [-64, 20, -24],
      starOpacity: 0.32,
    },
    night: {
      phase: "night",
      skyColor: "#240E49",
      fogColor: "#2C1257",
      fogNear: 44,
      fogFar: 155,
      sunColor: "#D7C3FF",
      sunIntensity: 0.75,
      ambientColor: "#8055D9",
      ambientIntensity: 0.52,
      hemiSky: "#9E78EE",
      hemiGround: "#1A0936",
      sunPosition: [-30, 52, -32],
      starOpacity: 0.92,
    },
  };

  const p = { ...baseByPhase[phase] };

  if (regionId === "crystal-caverns") {
    p.skyColor = "#1F0B3F";
    p.fogColor = "#291053";
    p.fogNear = 28;
    p.fogFar = 105;
    p.ambientColor = "#8055D9";
    p.ambientIntensity = 0.7;
    p.sunIntensity = 0.85;
    p.starOpacity = 0.6;
  }

  if (weather === "fog") {
    p.fogNear = 18;
    p.fogFar = 85;
    p.sunIntensity *= 0.75;
  } else if (weather === "cloudy") {
    p.sunIntensity *= 0.84;
  } else if (weather === "rain" || weather === "heavy-rain") {
    p.fogNear = 28;
    p.fogFar = 120;
    p.sunIntensity *= 0.7;
    p.skyColor = phase === "night" ? "#1E0A3D" : "#B89EEB";
    p.fogColor = p.skyColor;
  } else if (weather === "thunderstorm") {
    p.fogNear = 24;
    p.fogFar = 105;
    p.skyColor = "#26104C";
    p.fogColor = "#32145F";
    p.sunIntensity = 0.6;
    p.ambientIntensity = 0.6;
  } else if (weather === "snow" || season === "winter") {
    p.skyColor = phase === "night" ? "#26124E" : "#EFEAFF";
    p.fogColor = p.skyColor;
    p.fogNear = 36;
    p.fogFar = 140;
  } else if (weather === "sunset-glow") {
    p.skyColor = "#CDAFFA";
    p.fogColor = "#C3A0F7";
    p.sunIntensity = 1.45;
  }

  return p;
}

export const WEATHER_LABELS: Record<WeatherType, { label: string; gameplayNote: string }> = {
  clear: { label: "Clear Skies", gameplayNote: "Clear visibility across all floating islands" },
  cloudy: { label: "Soft Overcast", gameplayNote: "Mild breeze along high ridges" },
  rain: { label: "Lavender Drizzle", gameplayNote: "+1 bonus herb yield when harvesting flora" },
  "heavy-rain": { label: "Downpour", gameplayNote: "Freshwater fish bite 25% faster at piers" },
  thunderstorm: { label: "Astral Storm", gameplayNote: "Electrified sky currents boost storm shards" },
  fog: { label: "Silver Mist", gameplayNote: "Dramatic silhouette atmosphere for photography" },
  snow: { label: "Crystal Snowfall", gameplayNote: "Crisp Frostpeak flurries settle over rooftops" },
  windy: { label: "Sky Gales", gameplayNote: "Sky Gliders & Hot-Air Balloons fly 25% faster" },
  "sunset-glow": { label: "Violet Twilight", gameplayNote: "Twilight Mirage Caravan trades rare goods" },
};

export const SEASON_INFO: Record<
  SeasonType,
  { name: string; foliageColor: string; festivalName: string; description: string }
> = {
  spring: {
    name: "Spring · Blossom Tide",
    foliageColor: "#D7C3FF",
    festivalName: "Celestia Blossom Festival",
    description: "Lavender petals drift across Celestia City and Evergreen Valley gardens.",
  },
  summer: {
    name: "Summer · Solstice Radiance",
    foliageColor: "#F3EDFF",
    festivalName: "Mirror Lake Regatta",
    description: "Long warm afternoons brighten Mirror Lake and Lavender Coast boating.",
  },
  autumn: {
    name: "Autumn · Dusk Harvest",
    foliageColor: "#9E78EE",
    festivalName: "Dusk Lantern Harvest",
    description: "Deep amethyst foliage and travelling twilight merchants across the dunes.",
  },
  winter: {
    name: "Winter · Aurora Frost",
    foliageColor: "#FFFFFF",
    festivalName: "Frostpeak Starfall",
    description: "Gentle frost dusts marble roofs while shimmering auroras cross night skies.",
  },
};

export const WORLD_EVENTS: WorldEventDefinition[] = [
  {
    id: "evt-travelling-merchant",
    title: "Travelling Caravan Sighted",
    description: "An Astral Merchant has parked near Evergreen Valley's crossroads with rare relics.",
    regionId: "evergreen-valley",
    position: [10, 0.4, 44],
    kind: "merchant",
    rewardShards: 85,
    rewardXp: 60,
  },
  {
    id: "evt-blossom-festival",
    title: "Celestia Plaza Festival",
    description: "Sky musicians and lantern bearers invite travellers to celebrate in Town Square.",
    regionId: "celestia",
    position: [-6, 0, 12],
    kind: "festival",
    rewardShards: 100,
    rewardXp: 80,
    activeSeasons: ["spring", "autumn"],
  },
  {
    id: "evt-skyfall-treasure",
    title: "Fallen Starlight Chest",
    description: "A shimmering violet meteoroid cached crystal shards on Sunset Desert's dunes.",
    regionId: "sunset-desert",
    position: [98, 0.8, -6],
    kind: "treasure",
    rewardShards: 120,
    rewardXp: 90,
  },
  {
    id: "evt-rare-deer",
    title: "Starhorn Herd Sighting",
    description: "A serene flock of rare Highland wildlife appeared in The Lost Frontier.",
    regionId: "lost-frontier",
    position: [-100, 2.5, -80],
    kind: "wildlife",
    rewardShards: 95,
    rewardXp: 75,
  },
  {
    id: "evt-lost-traveller",
    title: "Lost Cartographer Aid",
    description: "Help orient a stranded surveyor along Lavender Coast's misty rock jetty.",
    regionId: "lavender-coast",
    position: [64, -0.4, 42],
    kind: "traveller",
    rewardShards: 80,
    rewardXp: 70,
  },
  {
    id: "evt-aurora-surge",
    title: "Frostpeak Aurora Challenge",
    description: "Crystal wind currents surged atop Frostpeak Summit — test your glide!",
    regionId: "frostpeak",
    position: [-46, 8.5, -48],
    kind: "weather",
    rewardShards: 110,
    rewardXp: 95,
  },
];
