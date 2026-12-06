export type AreaId = "arrival" | "garden" | "temple" | "cloud";

export interface AreaDefinition {
  id: AreaId;
  name: string;
  subtitle: string;
  center: [number, number, number];
  radius: number;
  floorY: number;
  spawnPoint: [number, number, number];
  description: string;
}

export type SurfaceShape =
  | {
      id: string;
      areaId: AreaId;
      kind: "disc";
      x: number;
      z: number;
      topY: number;
      radius: number;
    }
  | {
      id: string;
      areaId: AreaId;
      kind: "box";
      x: number;
      z: number;
      topY: number;
      halfX: number;
      halfZ: number;
      rotationY?: number;
    };

export interface PillarObstacle {
  id: string;
  x: number;
  z: number;
  yMin: number;
  yMax: number;
  radius: number;
}

export interface CrystalDefinition {
  id: string;
  areaId: AreaId;
  title: string;
  hint: string;
  position: [number, number, number];
  requiresVaultOpen?: boolean;
}

export interface PortalDefinition {
  id: string;
  name: string;
  areaId: AreaId;
  targetAreaId: AreaId;
  position: [number, number, number];
  destination: [number, number, number];
  label: string;
}

export interface ObeliskDefinition {
  id: string;
  label: string;
  position: [number, number, number];
}

export const AREAS: Record<AreaId, AreaDefinition> = {
  arrival: {
    id: "arrival",
    name: "Area I · The Arrival Island",
    subtitle: "Marble Sanctuary of First Light",
    center: [0, 0, 0],
    radius: 14,
    floorY: 0,
    spawnPoint: [0, 0.4, 7.5],
    description:
      "A serene white marble plaza floating amidst lavender clouds with a central awakening portal.",
  },
  garden: {
    id: "garden",
    name: "Area II · The Celestial Garden",
    subtitle: "Cascading Waterfalls & White Groves",
    center: [28, 2.2, -16],
    radius: 13,
    floorY: 2.2,
    spawnPoint: [24, 2.6, -13],
    description:
      "Luminous white trees, purple blossoms, cascading sky waterfalls, and concealed garden ledges.",
  },
  temple: {
    id: "temple",
    name: "Area III · The Ancient Temple",
    subtitle: "Sanctum of the Three Obelisks",
    center: [0, 5.0, -38],
    radius: 15,
    floorY: 5.0,
    spawnPoint: [0, 5.4, -30],
    description:
      "Towering marble colonnades concealing an obelisk resonance puzzle and a secret vault chamber.",
  },
  cloud: {
    id: "cloud",
    name: "Area IV · The Cloud Kingdom",
    subtitle: "High-Altitude Sky Citadel",
    center: [-27, 7.2, -14],
    radius: 12.5,
    floorY: 7.2,
    spawnPoint: [-23, 7.6, -12],
    description:
      "Lofty floating sky islands, suspended platforms, and a towering spire overlooking the lavender sea.",
  },
};

export const WALKABLE_SURFACES: SurfaceShape[] = [
  // Area 1: Arrival Island
  { id: "arrival-main", areaId: "arrival", kind: "disc", x: 0, z: 0, topY: 0, radius: 13.8 },
  { id: "arrival-dais", areaId: "arrival", kind: "disc", x: 0, z: -2, topY: 0.35, radius: 3.6 },

  // Bridge 1 -> 2 (Arrival NE to Celestial Garden SW)
  { id: "br12-1", areaId: "arrival", kind: "box", x: 11.4, z: -6.4, topY: 0.35, halfX: 2.5, halfZ: 2.5, rotationY: 0.52 },
  { id: "br12-2", areaId: "arrival", kind: "box", x: 13.6, z: -7.7, topY: 0.72, halfX: 2.5, halfZ: 2.5, rotationY: 0.52 },
  { id: "br12-3", areaId: "garden", kind: "box", x: 15.8, z: -9.0, topY: 1.1, halfX: 2.5, halfZ: 2.5, rotationY: 0.52 },
  { id: "br12-4", areaId: "garden", kind: "box", x: 18.0, z: -10.3, topY: 1.48, halfX: 2.5, halfZ: 2.5, rotationY: 0.52 },
  { id: "br12-5", areaId: "garden", kind: "box", x: 20.2, z: -11.6, topY: 1.85, halfX: 2.6, halfZ: 2.6, rotationY: 0.52 },

  // Area 2: Celestial Garden + Hidden Cliff Alcove
  { id: "garden-main", areaId: "garden", kind: "disc", x: 28, z: -16, topY: 2.2, radius: 12.8 },
  { id: "garden-bridge-alcove", areaId: "garden", kind: "box", x: 34.5, z: -28.0, topY: 2.0, halfX: 2.2, halfZ: 2.2, rotationY: 0.4 },
  { id: "garden-hidden-ledge", areaId: "garden", kind: "disc", x: 36.5, z: -31.5, topY: 1.85, radius: 3.4 },

  // Bridge 2 -> 3 (Celestial Garden NW to Ancient Temple E)
  { id: "br23-1", areaId: "garden", kind: "box", x: 17.5, z: -23.8, topY: 2.6, halfX: 2.5, halfZ: 2.5, rotationY: -0.65 },
  { id: "br23-2", areaId: "garden", kind: "box", x: 15.6, z: -25.8, topY: 3.05, halfX: 2.5, halfZ: 2.5, rotationY: -0.65 },
  { id: "br23-3", areaId: "temple", kind: "box", x: 13.7, z: -27.8, topY: 3.55, halfX: 2.5, halfZ: 2.5, rotationY: -0.65 },
  { id: "br23-4", areaId: "temple", kind: "box", x: 11.8, z: -29.8, topY: 4.05, halfX: 2.5, halfZ: 2.5, rotationY: -0.65 },
  { id: "br23-5", areaId: "temple", kind: "box", x: 9.8, z: -31.8, topY: 4.55, halfX: 2.7, halfZ: 2.7, rotationY: -0.65 },

  // Area 3: Ancient Temple + Raised Altar + Secret Vault + Hidden Cave Ledge
  { id: "temple-main", areaId: "temple", kind: "disc", x: 0, z: -38, topY: 5.0, radius: 14.8 },
  { id: "temple-step1", areaId: "temple", kind: "box", x: 0, z: -35.8, topY: 5.3, halfX: 3.2, halfZ: 1.4 },
  { id: "temple-altar-dais", areaId: "temple", kind: "box", x: 0, z: -41.5, topY: 5.6, halfX: 5.2, halfZ: 4.6 },
  { id: "temple-secret-vault", areaId: "temple", kind: "box", x: 0, z: -49.5, topY: 5.2, halfX: 3.8, halfZ: 3.2 },
  { id: "temple-cave-step", areaId: "temple", kind: "disc", x: -11.5, z: -31.5, topY: 4.1, radius: 2.4 },
  { id: "temple-cave-floor", areaId: "temple", kind: "disc", x: -13.5, z: -27.8, topY: 3.3, radius: 3.3 },

  // Bridge 1 -> 4 (Suspended Sky Stepping Monoliths from Arrival W to Cloud Kingdom)
  { id: "br14-1", areaId: "arrival", kind: "box", x: -12.0, z: -4.8, topY: 1.1, halfX: 2.3, halfZ: 2.3, rotationY: -0.45 },
  { id: "br14-2", areaId: "arrival", kind: "box", x: -14.5, z: -6.4, topY: 2.35, halfX: 2.3, halfZ: 2.3, rotationY: -0.45 },
  { id: "br14-3", areaId: "cloud", kind: "box", x: -16.8, z: -8.0, topY: 3.65, halfX: 2.3, halfZ: 2.3, rotationY: -0.45 },
  { id: "br14-4", areaId: "cloud", kind: "box", x: -19.2, z: -9.6, topY: 5.0, halfX: 2.3, halfZ: 2.3, rotationY: -0.45 },
  { id: "br14-5", areaId: "cloud", kind: "box", x: -21.2, z: -11.0, topY: 6.2, halfX: 2.4, halfZ: 2.4, rotationY: -0.45 },

  // Area 4: Cloud Kingdom + Elevated Cloud Spire
  { id: "cloud-main", areaId: "cloud", kind: "disc", x: -27, z: -14, topY: 7.2, radius: 12.3 },
  { id: "cloud-step-1", areaId: "cloud", kind: "disc", x: -29.2, z: -18.8, topY: 8.3, radius: 2.4 },
  { id: "cloud-step-2", areaId: "cloud", kind: "disc", x: -31.2, z: -21.2, topY: 9.4, radius: 2.4 },
  { id: "cloud-spire", areaId: "cloud", kind: "disc", x: -33.2, z: -23.6, topY: 10.4, radius: 4.1 },

  // Suspended High Bridge (Temple W to Cloud Kingdom N)
  { id: "br34-1", areaId: "temple", kind: "box", x: -13.8, z: -32.2, topY: 5.5, halfX: 2.3, halfZ: 2.3 },
  { id: "br34-2", areaId: "cloud", kind: "box", x: -17.5, z: -28.0, topY: 6.1, halfX: 2.3, halfZ: 2.3 },
  { id: "br34-3", areaId: "cloud", kind: "box", x: -21.0, z: -23.6, topY: 6.7, halfX: 2.4, halfZ: 2.4 },
];

export const PILLAR_OBSTACLES: PillarObstacle[] = [
  // Arrival marble pillars
  { id: "p-arr-1", x: -7.2, z: 4.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-arr-2", x: 7.2, z: 4.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-arr-3", x: -7.2, z: -6.5, yMin: 0, yMax: 6, radius: 0.72 },
  { id: "p-arr-4", x: 7.2, z: -6.5, yMin: 0, yMax: 6, radius: 0.72 },
  // Garden tree trunks
  { id: "p-gar-1", x: 24, z: -11, yMin: 2, yMax: 9, radius: 0.7 },
  { id: "p-gar-2", x: 33.5, z: -12.5, yMin: 2, yMax: 9, radius: 0.7 },
  { id: "p-gar-3", x: 29, z: -23, yMin: 2, yMax: 9, radius: 0.7 },
  // Temple columns
  { id: "p-tem-1", x: -8.5, z: -34, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-tem-2", x: 8.5, z: -34, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-tem-3", x: -8.5, z: -43, yMin: 5, yMax: 13, radius: 0.8 },
  { id: "p-tem-4", x: 8.5, z: -43, yMin: 5, yMax: 13, radius: 0.8 },
  // Cloud kingdom pillars
  { id: "p-cld-1", x: -32, z: -11, yMin: 7, yMax: 14, radius: 0.75 },
  { id: "p-cld-2", x: -23, z: -19, yMin: 7, yMax: 14, radius: 0.75 },
];

export const CRYSTALS: CrystalDefinition[] = [
  {
    id: "cry-arr-1",
    areaId: "arrival",
    title: "Crystal of First Dawn",
    hint: "Resting beside the northern arrival colonnade.",
    position: [5.2, 1.35, -4.6],
  },
  {
    id: "cry-arr-2",
    areaId: "arrival",
    title: "Crystal of the West Arch",
    hint: "Floating near the western sky stepping monoliths.",
    position: [-9.2, 1.35, -1.8],
  },
  {
    id: "cry-gar-1",
    areaId: "garden",
    title: "Blossom Grove Shard",
    hint: "Nestled beneath the white canopy in the Celestial Garden.",
    position: [26.2, 3.5, -18.8],
  },
  {
    id: "cry-gar-2",
    areaId: "garden",
    title: "Cascade Mist Crystal",
    hint: "Hovering near the edge of the eastern sky waterfall.",
    position: [36.8, 3.55, -15.2],
  },
  {
    id: "cry-gar-3",
    areaId: "garden",
    title: "Hidden Waterfall Alcove Shard",
    hint: "Concealed along the narrow northern cliff ledge behind the garden.",
    position: [36.5, 3.2, -31.5],
  },
  {
    id: "cry-tem-1",
    areaId: "temple",
    title: "Sanctum Courtyards Shard",
    hint: "Floating in the eastern ruined colonnade of the Ancient Temple.",
    position: [10.4, 6.4, -39.5],
  },
  {
    id: "cry-tem-2",
    areaId: "temple",
    title: "Hidden Cave Relic",
    hint: "Descend the stepped stone ledge along the south-west temple rim.",
    position: [-13.5, 4.7, -27.8],
  },
  {
    id: "cry-tem-3",
    areaId: "temple",
    title: "Vault of Resonance Core",
    hint: "Harmonize all 3 Temple Obelisks to unseal the rear Vault Chamber.",
    position: [0, 6.7, -49.8],
    requiresVaultOpen: true,
  },
  {
    id: "cry-cld-1",
    areaId: "cloud",
    title: "Nimbus Terrace Crystal",
    hint: "Guarded by the Cloud Kingdom's floating marble pavilion.",
    position: [-26.2, 8.6, -9.2],
  },
  {
    id: "cry-cld-2",
    areaId: "cloud",
    title: "Crown Crystal of the Spire",
    hint: "Climb the suspended stepping discs to the highest Cloud Spire.",
    position: [-33.2, 11.95, -23.6],
  },
];

export const PORTALS: PortalDefinition[] = [
  {
    id: "portal-arrival-garden",
    name: "Awakening Gate",
    areaId: "arrival",
    targetAreaId: "garden",
    position: [0, 0.35, -2],
    destination: [28, 2.7, -9.5],
    label: "Warp to Celestial Garden",
  },
  {
    id: "portal-garden-temple",
    name: "Grove Conduit",
    areaId: "garden",
    targetAreaId: "temple",
    position: [28, 2.2, -23.5],
    destination: [0, 5.5, -29.5],
    label: "Warp to Ancient Temple",
  },
  {
    id: "portal-temple-cloud",
    name: "Astral Archway",
    areaId: "temple",
    targetAreaId: "cloud",
    position: [-10.5, 5.0, -39.5],
    destination: [-22.5, 7.7, -12.5],
    label: "Warp to Cloud Kingdom",
  },
  {
    id: "portal-cloud-arrival",
    name: "Sky Return Gate",
    areaId: "cloud",
    targetAreaId: "arrival",
    position: [-29.5, 7.2, -11.5],
    destination: [0, 0.5, 6.8],
    label: "Return to Arrival Island",
  },
];

export const TEMPLE_OBELISKS: ObeliskDefinition[] = [
  { id: "ob-west", label: "West Resonance Obelisk", position: [-6.4, 5.0, -36.5] },
  { id: "ob-east", label: "East Resonance Obelisk", position: [6.4, 5.0, -36.5] },
  { id: "ob-north", label: "North Sanctum Obelisk", position: [0, 5.6, -44.2] },
];

export function detectAreaAt(x: number, y: number, z: number): AreaId {
  let closest: AreaId = "arrival";
  let bestDist = Number.POSITIVE_INFINITY;
  (Object.keys(AREAS) as AreaId[]).forEach((id) => {
    const a = AREAS[id];
    const dx = x - a.center[0];
    const dz = z - a.center[2];
    const dy = (y - a.floorY) * 1.6;
    const d = Math.hypot(dx, dz, dy);
    if (d < bestDist) {
      bestDist = d;
      closest = id;
    }
  });
  return closest;
}
