"use client";

import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Compass,
  Gift,
  Heart,
  MapPin,
  MessageSquare,
  Navigation,
  ScrollText,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  COLLECTIBLES,
  DUNGEONS,
  ITEM_MAP,
  NPCS,
  QUESTS,
  REGION_LIST,
  REGIONS,
  WILDLIFE_SPECIES,
  getTimePhase,
  type DungeonId,
  type InventoryItemDefinition,
  type MapMarker,
  type NpcDefinition,
  type NpcDialogueChoice,
  type PhotoEntry,
  type QuestCategory,
  type RegionId,
} from "@/data/aetherWorld";

export type SystemsTab = "npc" | "quests" | "map" | "journal" | "achievements";

export function WorldSystemsModal({
  initialTab = "map",
  activeNpcId,
  currentRegion,
  playerPosition,
  timeMinutes,
  discoveredRegions,
  completedQuests,
  activeQuests,
  questProgress,
  npcFriendship,
  regionalReputation,
  worldFlags,
  inventory,
  collectedIds,
  photographedWildlife,
  clearedDungeons,
  achievementsUnlocked,
  level,
  xp,
  shards,
  photos,
  customMarkers,
  onSelectDialogueChoice,
  onGiveGift,
  onFastTravel,
  onAddMarker,
  onRemoveMarker,
  onClose,
}: {
  initialTab?: SystemsTab;
  activeNpcId?: string | null;
  currentRegion: RegionId;
  playerPosition: [number, number, number];
  timeMinutes: number;
  discoveredRegions: RegionId[];
  completedQuests: string[];
  activeQuests: string[];
  questProgress: Record<string, number>;
  npcFriendship: Record<string, number>;
  regionalReputation: Record<RegionId, number>;
  worldFlags: Record<string, boolean>;
  inventory: Record<string, number>;
  collectedIds: string[];
  photographedWildlife: string[];
  clearedDungeons: DungeonId[];
  achievementsUnlocked: string[];
  level: number;
  xp: number;
  shards: number;
  photos: PhotoEntry[];
  customMarkers: MapMarker[];
  onSelectDialogueChoice: (
    npc: NpcDefinition,
    choice: NpcDialogueChoice
  ) => InventoryItemDefinition["shopKinds"][number] | void;
  onGiveGift: (npc: NpcDefinition, itemId: string) => void;
  onFastTravel: (regionId: RegionId) => void;
  onAddMarker: (marker: MapMarker) => void;
  onRemoveMarker: (id: string) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<SystemsTab>(activeNpcId ? "npc" : initialTab);
  const [selectedNpcId, setSelectedNpcId] = useState<string>(activeNpcId || NPCS[0].id);
  const [dialogueReply, setDialogueReply] = useState<string | null>(null);
  const [questCat, setQuestCat] = useState<QuestCategory | "all">("all");
  const [journalSub, setJournalSub] = useState<"collectibles" | "wildlife" | "photos">("collectibles");
  const [mapFilters, setMapFilters] = useState({
    quests: true,
    npcs: true,
    dungeons: true,
    markers: true,
  });

  const phase = getTimePhase(timeMinutes);
  const selectedNpc = NPCS.find((n) => n.id === selectedNpcId) ?? NPCS[0];
  const npcMemoryText =
    selectedNpc.greetingAfterFlag && worldFlags[selectedNpc.greetingAfterFlag.flag]
      ? selectedNpc.greetingAfterFlag.text
      : phase === "night" && selectedNpc.nightGreeting
      ? selectedNpc.nightGreeting
      : selectedNpc.greetingDefault;

  const giftableItems = Object.entries(inventory)
    .filter(([id, qty]) => qty > 0 && ITEM_MAP[id])
    .slice(0, 8);

  // Map coordinate transform: world X (-140..155) -> SVG X (20..620), world Z (-150..135) -> SVG Y (20..500)
  const toMapX = (wx: number) => 20 + ((wx + 140) / 295) * 600;
  const toMapY = (wz: number) => 20 + ((wz + 150) / 285) * 480;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="World Atlas, Quests, NPCs, and Journal"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/82 backdrop-blur-xl p-3 sm:p-6"
    >
      <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] shadow-[0_32px_90px_rgba(20,5,50,0.55)] overflow-hidden">
        {/* Nav Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8055D9]/20 px-5 py-3.5 bg-[#F3EDFF]/65">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "map", label: "World Map", Icon: Compass },
                { id: "quests", label: `Quests (${completedQuests.length}/${QUESTS.length})`, Icon: ScrollText },
                { id: "npc", label: "Villagers & NPCs", Icon: MessageSquare },
                { id: "journal", label: "Collections & Wildlife", Icon: BookOpen },
                { id: "achievements", label: `Achievements (${achievementsUnlocked.length}/${ACHIEVEMENTS.length})`, Icon: Award },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                  tab === id
                    ? "bg-[#32145F] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#32145F] hover:bg-[#D7C3FF]/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/25 px-3 py-1 text-xs font-semibold">
              Lv {level} · {xp} XP
            </span>
            <span className="rounded-full bg-[#32145F] px-3 py-1 font-mono text-xs text-[#FFFFFF]">
              {shards} Shards
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close world atlas"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8055D9]/30 hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* WORLD MAP TAB */}
          {tab === "map" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F3EDFF] px-4 py-2.5 text-xs">
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { k: "quests", label: "Quests" },
                        { k: "npcs", label: "NPCs" },
                        { k: "dungeons", label: "Dungeons" },
                        { k: "markers", label: "Custom Pins" },
                      ] as const
                    ).map(({ k, label }) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setMapFilters((m) => ({ ...m, [k]: !m[k] }))}
                        className={`rounded-full px-2.5 py-1 text-[11px] cursor-pointer ${
                          mapFilters[k] ? "bg-[#32145F] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#32145F]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-[#8055D9] font-medium">
                    Click any map coordinate to pin · Click a discovered Region to Fast Travel
                  </span>
                </div>

                <div className="rounded-2xl border border-[#8055D9]/30 bg-gradient-to-b from-[#32145F] to-[#4A228A] p-2 overflow-hidden">
                  <svg
                    viewBox="0 0 640 520"
                    className="w-full h-auto cursor-crosshair select-none"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const nx = ((e.clientX - rect.left) / rect.width) * 640;
                      const ny = ((e.clientY - rect.top) / rect.height) * 520;
                      const wx = Math.round(((nx - 20) / 600) * 295 - 140);
                      const wz = Math.round(((ny - 20) / 480) * 285 - 150);
                      onAddMarker({
                        id: `pin-${Date.now()}`,
                        label: `Pin (${wx}, ${wz})`,
                        regionId: currentRegion,
                        x: wx,
                        z: wz,
                      });
                    }}
                  >
                    {/* Major sky roads / bridges */}
                    <g stroke="#D7C3FF" strokeOpacity="0.4" strokeWidth="3" strokeDasharray="5 5">
                      <line x1={toMapX(0)} y1={toMapY(0)} x2={toMapX(44)} y2={toMapY(-16)} />
                      <line x1={toMapX(0)} y1={toMapY(0)} x2={toMapX(0)} y2={toMapY(-50)} />
                      <line x1={toMapX(0)} y1={toMapY(-50)} x2={toMapX(0)} y2={toMapY(-118)} />
                      <line x1={toMapX(0)} y1={toMapY(0)} x2={toMapX(0)} y2={toMapY(52)} />
                      <line x1={toMapX(0)} y1={toMapY(52)} x2={toMapX(0)} y2={toMapY(114)} />
                      <line x1={toMapX(0)} y1={toMapY(0)} x2={toMapX(-44)} y2={toMapY(6)} />
                      <line x1={toMapX(-44)} y1={toMapY(6)} x2={toMapX(-102)} y2={toMapY(-4)} />
                      <line x1={toMapX(-44)} y1={toMapY(6)} x2={toMapX(-52)} y2={toMapY(-48)} />
                      <line x1={toMapX(-52)} y1={toMapY(-48)} x2={toMapX(-106)} y2={toMapY(-78)} />
                      <line x1={toMapX(44)} y1={toMapY(-16)} x2={toMapX(102)} y2={toMapY(4)} />
                      <line x1={toMapX(44)} y1={toMapY(-16)} x2={toMapX(56)} y2={toMapY(38)} />
                      <line x1={toMapX(44)} y1={toMapY(-16)} x2={toMapX(52)} y2={toMapY(-68)} />
                      <line x1={toMapX(56)} y1={toMapY(38)} x2={toMapX(126)} y2={toMapY(72)} />
                    </g>

                    {/* 14 Regions */}
                    {REGION_LIST.map((r) => {
                      const cx = toMapX(r.center[0]);
                      const cy = toMapY(r.center[2]);
                      const discovered = discoveredRegions.includes(r.id);
                      const isCur = r.id === currentRegion;
                      return (
                        <g
                          key={r.id}
                          onClick={(ev) => {
                            ev.stopPropagation();
                            if (discovered) onFastTravel(r.id);
                          }}
                          className={discovered ? "cursor-pointer" : "opacity-55"}
                        >
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r.radius * 0.95}
                            fill={r.hasWater ? "#8055D9" : discovered ? "#F3EDFF" : "#4E2A91"}
                            fillOpacity={discovered ? 0.88 : 0.45}
                            stroke={isCur ? "#FFFFFF" : "#D7C3FF"}
                            strokeWidth={isCur ? 3 : 1.5}
                          />
                          <text
                            x={cx}
                            y={cy + 3}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="700"
                            fill={r.hasWater || !discovered ? "#FFFFFF" : "#32145F"}
                          >
                            {r.shortName}
                          </text>
                        </g>
                      );
                    })}

                    {mapFilters.dungeons &&
                      DUNGEONS.map((d) => (
                        <polygon
                          key={d.id}
                          points={`${toMapX(d.entrancePosition[0])},${toMapY(d.entrancePosition[2]) - 6} ${toMapX(d.entrancePosition[0]) + 5},${toMapY(d.entrancePosition[2]) + 4} ${toMapX(d.entrancePosition[0]) - 5},${toMapY(d.entrancePosition[2]) + 4}`}
                          fill={clearedDungeons.includes(d.id) ? "#FFFFFF" : "#32145F"}
                          stroke="#D7C3FF"
                          strokeWidth="1.2"
                        />
                      ))}

                    {mapFilters.npcs &&
                      NPCS.map((n) => (
                        <circle
                          key={n.id}
                          cx={toMapX(n.position[0])}
                          cy={toMapY(n.position[2])}
                          r={3.2}
                          fill="#8055D9"
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      ))}

                    {mapFilters.quests &&
                      QUESTS.filter((q) => !completedQuests.includes(q.id)).slice(0, 12).map((q) => {
                        const reg = REGIONS[q.regionId];
                        return (
                          <circle
                            key={q.id}
                            cx={toMapX(reg.center[0]) + 10}
                            cy={toMapY(reg.center[2]) - 10}
                            r={3}
                            fill="#FFFFFF"
                          />
                        );
                      })}

                    {mapFilters.markers &&
                      customMarkers.map((m) => (
                        <circle
                          key={m.id}
                          cx={toMapX(m.x)}
                          cy={toMapY(m.z)}
                          r={4.5}
                          fill="#FFFFFF"
                          stroke="#8055D9"
                          strokeWidth="2"
                        />
                      ))}

                    {/* Live Player Indicator */}
                    <circle
                      cx={toMapX(playerPosition[0])}
                      cy={toMapY(playerPosition[2])}
                      r={6}
                      fill="#8055D9"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>

              {/* Right Column: Fast Travel List & Custom Markers */}
              <div className="lg:col-span-4 space-y-3">
                <span className="type-micro text-[#8055D9] block">Fast Travel &amp; Atlas ({discoveredRegions.length}/14 Discovered)</span>
                <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                  {REGION_LIST.map((r) => {
                    const discovered = discoveredRegions.includes(r.id);
                    return (
                      <div
                        key={r.id}
                        className="rounded-xl border border-[#8055D9]/20 bg-[#F3EDFF]/55 px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-serif text-sm font-semibold">{r.name}</p>
                          <p className="text-[10px] text-[#32145F]/70">{r.subtitle}</p>
                        </div>
                        <button
                          type="button"
                          disabled={!discovered}
                          onClick={() => onFastTravel(r.id)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] shrink-0 ${
                            discovered
                              ? "bg-[#32145F] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
                              : "bg-[#FFFFFF] text-[#32145F]/40 cursor-not-allowed"
                          }`}
                        >
                          {discovered ? (
                            <span className="inline-flex items-center gap-1">
                              <Navigation className="h-2.5 w-2.5" /> Go
                            </span>
                          ) : (
                            "Uncharted"
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {customMarkers.length > 0 && (
                  <div className="rounded-2xl bg-[#F3EDFF]/60 p-3 border border-[#8055D9]/20 space-y-1.5">
                    <span className="type-micro text-[#8055D9] block">Your Map Markers</span>
                    {customMarkers.map((m) => (
                      <div key={m.id} className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#8055D9]" />
                          {m.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveMarker(m.id)}
                          className="text-[#8055D9] hover:text-[#32145F] cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* QUESTS TAB */}
          {tab === "quests" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: `All (${QUESTS.length})` },
                    { id: "main", label: "Main · Lost Light" },
                    { id: "side", label: "Side Quests" },
                    { id: "exploration", label: "Exploration" },
                    { id: "companion", label: "Companions" },
                    { id: "character", label: "Characters" },
                    { id: "npc-story", label: "NPC Stories" },
                    { id: "daily-weekly", label: "Daily & Weekly" },
                    { id: "hidden", label: "Hidden Secrets" },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setQuestCat(cat.id)}
                    className={`rounded-full px-3 py-1.5 text-xs cursor-pointer ${
                      questCat === cat.id
                        ? "bg-[#32145F] text-[#FFFFFF]"
                        : "bg-[#F3EDFF] text-[#32145F]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {QUESTS.filter(
                  (q) => questCat === "all" || q.category === questCat
                ).map((q) => {
                  const done = completedQuests.includes(q.id);
                  const prog = done ? q.targetCount : questProgress[q.id] ?? 0;
                  const active = activeQuests.includes(q.id);
                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-4 ${
                        done
                          ? "border-[#8055D9]/35 bg-[#F3EDFF]/70 opacity-85"
                          : active
                          ? "border-[#8055D9] bg-[#FFFFFF]"
                          : "border-[#8055D9]/20 bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-micro text-[#8055D9] uppercase">
                          {q.category} · {REGIONS[q.regionId].shortName}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                            done
                              ? "bg-[#32145F] text-[#FFFFFF]"
                              : "bg-[#F3EDFF] text-[#32145F]"
                          }`}
                        >
                          {done ? "Completed" : `${Math.min(prog, q.targetCount)}/${q.targetCount}`}
                        </span>
                      </div>
                      <h4 className="font-serif text-lg font-semibold mt-1">{q.title}</h4>
                      <p className="text-xs text-[#32145F]/75 mt-1">{q.summary}</p>
                      <p className="text-[11px] font-medium text-[#8055D9] mt-2">
                        Reward: {q.rewardShards} Shards · {q.rewardXp} XP
                        {q.unlockCompanionId ? ` · Unlocks Companion` : ""}
                        {q.unlockOutfitId ? ` · Unlocks Outfit` : ""}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* NPCs & FRIENDSHIP TAB */}
          {tab === "npc" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-4 space-y-1.5 max-h-96 overflow-y-auto pr-1">
                {NPCS.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      setSelectedNpcId(n.id);
                      setDialogueReply(null);
                    }}
                    className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      selectedNpc.id === n.id
                        ? "border-[#32145F] bg-[#32145F] text-[#FFFFFF]"
                        : "border-[#8055D9]/25 bg-[#F3EDFF]/55 hover:border-[#8055D9]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-base font-medium">{n.name}</span>
                      <span className="text-[11px] inline-flex items-center gap-1">
                        <Heart className="h-3 w-3 text-[#D7C3FF]" />
                        {npcFriendship[n.id] ?? 0}
                      </span>
                    </div>
                    <p className={`text-[11px] ${selectedNpc.id === n.id ? "text-[#D7C3FF]" : "text-[#32145F]/75"}`}>
                      {n.role} · {REGIONS[n.regionId].shortName}
                    </p>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/60 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="type-micro text-[#8055D9]">
                        {selectedNpc.role} · Schedule ({phase}): {selectedNpc.schedule[phase].locationLabel}
                      </span>
                      <h3 className="font-serif text-3xl font-semibold mt-0.5">{selectedNpc.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-[#32145F] px-3.5 py-1 text-xs font-semibold text-[#FFFFFF] inline-flex items-center gap-1.5">
                        <Heart className="h-3.5 w-3.5 text-[#D7C3FF]" />
                        Friendship {npcFriendship[selectedNpc.id] ?? 0}
                      </span>
                      <span className="block text-[11px] text-[#32145F]/75 mt-1">
                        Region Rep ({REGIONS[selectedNpc.regionId].shortName}):{" "}
                        {regionalReputation[selectedNpc.regionId] ?? 0}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl bg-[#FFFFFF] p-4 text-sm text-[#32145F] leading-relaxed border border-[#8055D9]/20">
                    &ldquo;{dialogueReply ?? npcMemoryText}&rdquo;
                  </p>

                  {/* Authored Dialogue Choices */}
                  <div className="mt-4 space-y-2">
                    <span className="type-micro text-[#8055D9] block">Dialogue Responses</span>
                    {selectedNpc.choices.map((c, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setDialogueReply(c.reply);
                          onSelectDialogueChoice(selectedNpc, c);
                        }}
                        className="w-full text-left rounded-xl border border-[#8055D9]/30 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Give Gift */}
                <div className="rounded-2xl border border-[#8055D9]/20 bg-[#FFFFFF] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="type-micro text-[#8055D9] flex items-center gap-1.5">
                      <Gift className="h-3.5 w-3.5" />
                      Present Gift (Favorite: {ITEM_MAP[selectedNpc.favoriteGiftItemId]?.name})
                    </span>
                  </div>
                  {giftableItems.length === 0 ? (
                    <p className="text-xs text-[#32145F]/70">Gather items or visit Starlight Cafe to gift villagers.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {giftableItems.map(([id, qty]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            onGiveGift(selectedNpc, id);
                            setDialogueReply(
                              id === selectedNpc.favoriteGiftItemId
                                ? "Oh! How did you know this is my absolute favorite? Thank you so very much!"
                                : "That is very thoughtful of you — thank you, friend!"
                            );
                          }}
                          className="rounded-full border border-[#8055D9]/30 bg-[#F3EDFF] px-3 py-1.5 text-xs hover:bg-[#8055D9] hover:text-[#FFFFFF] cursor-pointer"
                        >
                          Gift {ITEM_MAP[id]?.name} ({qty})
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* COLLECTIONS & WILDLIFE JOURNAL */}
          {tab === "journal" && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setJournalSub("collectibles")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    journalSub === "collectibles"
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "bg-[#F3EDFF] text-[#32145F]"
                  }`}
                >
                  Collectibles ({collectedIds.length}/{COLLECTIBLES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setJournalSub("wildlife")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    journalSub === "wildlife"
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "bg-[#F3EDFF] text-[#32145F]"
                  }`}
                >
                  Wildlife Species ({photographedWildlife.length}/{WILDLIFE_SPECIES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setJournalSub("photos")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    journalSub === "photos"
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "bg-[#F3EDFF] text-[#32145F]"
                  }`}
                >
                  Photo Gallery ({photos.length})
                </button>
              </div>

              {journalSub === "collectibles" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {COLLECTIBLES.map((c) => {
                    const found = collectedIds.includes(c.id);
                    return (
                      <div
                        key={c.id}
                        className={`rounded-2xl border p-3.5 ${
                          found ? "border-[#8055D9] bg-[#F3EDFF]/70" : "border-[#8055D9]/20 bg-[#FFFFFF] opacity-75"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="type-micro text-[#8055D9] uppercase">{c.category}</span>
                          <span className="text-[10px] font-semibold">
                            {found ? "Collected" : c.secret ? "Secret" : REGIONS[c.regionId].shortName}
                          </span>
                        </div>
                        <h4 className="font-serif text-base font-semibold mt-1">{c.title}</h4>
                        <p className="text-xs text-[#32145F]/75 mt-1">{c.hint}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {journalSub === "wildlife" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {WILDLIFE_SPECIES.map((w) => {
                    const recorded = photographedWildlife.includes(w.id);
                    return (
                      <div
                        key={w.id}
                        className={`rounded-2xl border p-4 ${
                          recorded ? "border-[#8055D9] bg-[#F3EDFF]" : "border-[#8055D9]/20 bg-[#FFFFFF]"
                        }`}
                      >
                        <div className="flex justify-between">
                          <span className="type-micro text-[#8055D9] uppercase">
                            {w.category} · {REGIONS[w.regionId].shortName}
                          </span>
                          <span className="text-xs font-semibold">
                            {recorded ? "Photographed" : "Walk close & Press E to Record"}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold mt-1">{w.species}</h4>
                        <p className="text-xs text-[#32145F]/75 mt-1">{w.description}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {journalSub === "photos" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {photos.length === 0 ? (
                    <p className="text-sm text-[#32145F]/70 col-span-full text-center py-8">
                      Open Photo Mode from the top HUD to capture scenic Aether World photographs!
                    </p>
                  ) : (
                    photos.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-[#8055D9]/25 overflow-hidden bg-[#F3EDFF]/50"
                      >
                        {p.dataUrl ? (
                          <img src={p.dataUrl} alt={p.title} className="w-full h-40 object-cover" />
                        ) : (
                          <div className="h-40 bg-[#32145F] flex items-center justify-center text-[#D7C3FF] text-xs">
                            Scenic Snapshot Saved
                          </div>
                        )}
                        <div className="p-3">
                          <p className="font-serif text-base font-semibold">{p.title}</p>
                          <p className="text-[11px] text-[#32145F]/75">
                            {REGIONS[p.regionId].shortName} · {p.timeOfDay} · Filter: {p.filter}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {/* ACHIEVEMENTS TAB */}
          {tab === "achievements" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#32145F] text-[#FFFFFF] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="type-micro text-[#D7C3FF]">Explorer Rank</span>
                  <h3 className="font-serif text-3xl mt-0.5">
                    Level {level} ·{" "}
                    {achievementsUnlocked.length} / {ACHIEVEMENTS.length} Achievements
                  </h3>
                </div>
                <div className="w-full sm:w-64">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Level Progress</span>
                    <span>{xp % 200} / 200 XP</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
                    <div
                      className="h-full bg-[#D7C3FF]"
                      style={{ width: `${((xp % 200) / 200) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ACHIEVEMENTS.map((a) => {
                  const unlocked = achievementsUnlocked.includes(a.id);
                  return (
                    <div
                      key={a.id}
                      className={`rounded-2xl border p-4 ${
                        unlocked
                          ? "border-[#8055D9] bg-[#F3EDFF]"
                          : "border-[#8055D9]/20 bg-[#FFFFFF] opacity-70"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="type-micro text-[#8055D9] uppercase">{a.category}</span>
                        {unlocked && <Sparkles className="h-4 w-4 text-[#8055D9]" />}
                      </div>
                      <h4 className="font-serif text-lg font-semibold mt-1">{a.title}</h4>
                      <p className="text-xs text-[#32145F]/75 mt-1">{a.description}</p>
                      <span className="mt-2 inline-block text-[11px] font-semibold text-[#8055D9]">
                        Reward: {a.rewardShards} Shards
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
