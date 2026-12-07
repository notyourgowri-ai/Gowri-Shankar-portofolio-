"use client";

import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import {
  Check,
  Heart,
  PawPrint,
  Plus,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  BACKPACKS,
  COMPANIONS,
  GLASSES,
  HAIRSTYLES,
  HATS,
  JEWELLERY,
  OUTFITS,
  PALETTE_SWATCHES,
  PET_ACCESSORIES,
  PLAYABLE_CHARACTERS,
  WALK_STYLES,
  type CharacterAppearance,
  type CharacterPreset,
  type CompanionId,
  type OwnedCompanionState,
  type PetAccessoryId,
  type PlayableCharacterId,
} from "@/data/aetherWorld";
import { CharacterMesh3D } from "./WorldActors3D";

export function CharacterAndPetModal({
  initialTab = "character",
  activeCharacterId,
  appearance,
  presets,
  unlockedOutfits,
  unlockedHats,
  unlockedBackpacks,
  activeCompanionId,
  companions,
  shards,
  treatCount,
  onSelectCharacter,
  onChangeAppearance,
  onSavePreset,
  onApplyPreset,
  onSelectCompanion,
  onPetCompanion,
  onFeedCompanion,
  onPlayCompanion,
  onRenameCompanion,
  onEquipPetAccessory,
  onClose,
}: {
  initialTab?: "character" | "pets";
  activeCharacterId: PlayableCharacterId;
  appearance: CharacterAppearance;
  presets: CharacterPreset[];
  unlockedOutfits: string[];
  unlockedHats: string[];
  unlockedBackpacks: string[];
  activeCompanionId: CompanionId | null;
  companions: Record<CompanionId, OwnedCompanionState>;
  shards: number;
  treatCount: number;
  onSelectCharacter: (id: PlayableCharacterId) => void;
  onChangeAppearance: (next: CharacterAppearance) => void;
  onSavePreset: (name: string) => void;
  onApplyPreset: (preset: CharacterPreset) => void;
  onSelectCompanion: (id: CompanionId | null) => void;
  onPetCompanion: (id: CompanionId) => void;
  onFeedCompanion: (id: CompanionId) => void;
  onPlayCompanion: (id: CompanionId) => void;
  onRenameCompanion: (id: CompanionId, name: string) => void;
  onEquipPetAccessory: (id: CompanionId, acc: PetAccessoryId, cost: number) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"character" | "pets">(initialTab);
  const [presetName, setPresetName] = useState("");
  const [renamingId, setRenamingId] = useState<CompanionId | null>(null);
  const [renameText, setRenameText] = useState("");

  const activeChar =
    PLAYABLE_CHARACTERS.find((c) => c.id === activeCharacterId) ?? PLAYABLE_CHARACTERS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Character & Companions Studio"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/82 backdrop-blur-xl p-3 sm:p-6"
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] shadow-[0_32px_90px_rgba(20,5,50,0.55)] overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8055D9]/20 px-6 py-4 bg-[#F3EDFF]/60">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTab("character")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer transition-colors ${
                tab === "character"
                  ? "bg-[#32145F] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#32145F] hover:bg-[#D7C3FF]/40"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Character Studio
            </button>
            <button
              type="button"
              onClick={() => setTab("pets")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer transition-colors ${
                tab === "pets"
                  ? "bg-[#32145F] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#32145F] hover:bg-[#D7C3FF]/40"
              }`}
            >
              <PawPrint className="h-3.5 w-3.5" />
              Pets &amp; Companions
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#32145F] px-3.5 py-1.5 text-xs font-mono text-[#FFFFFF]">
              {shards} Shards
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8055D9]/30 text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === "character" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Live 3D Turntable + Playable Character Switcher */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative h-72 w-full rounded-2xl border border-[#8055D9]/25 bg-gradient-to-b from-[#32145F] via-[#50289E] to-[#D7C3FF] overflow-hidden">
                  <Canvas camera={{ position: [0, 1.4, 3.3], fov: 44 }}>
                    <ambientLight intensity={0.85} color="#F3EDFF" />
                    <directionalLight position={[3, 5, 4]} intensity={1.4} color="#FFFFFF" />
                    <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#D7C3FF" />
                    <group position={[0, -0.9, 0]}>
                      <CharacterMesh3D appearance={appearance} />
                    </group>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.6} />
                  </Canvas>
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#32145F]/80 backdrop-blur-md px-3.5 py-2 text-[#FFFFFF]">
                    <p className="font-serif text-lg leading-tight">{activeChar.name}</p>
                    <p className="text-[11px] text-[#D7C3FF]">{activeChar.title} · Drag to rotate preview</p>
                  </div>
                </div>

                {/* Playable Character Models */}
                <div>
                  <span className="type-micro text-[#8055D9] block mb-2">Playable Characters</span>
                  <div className="grid grid-cols-2 gap-2">
                    {PLAYABLE_CHARACTERS.map((char) => {
                      const active = char.id === activeCharacterId;
                      return (
                        <button
                          key={char.id}
                          type="button"
                          onClick={() => onSelectCharacter(char.id)}
                          className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#32145F] bg-[#32145F] text-[#FFFFFF]"
                              : "border-[#8055D9]/25 bg-[#F3EDFF]/60 hover:border-[#8055D9]"
                          }`}
                        >
                          <p className="font-serif text-base font-medium">{char.name}</p>
                          <p className={`text-[11px] ${active ? "text-[#D7C3FF]" : "text-[#32145F]/75"}`}>
                            {char.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Outfit Presets */}
                <div className="rounded-2xl bg-[#F3EDFF]/70 p-3.5 border border-[#8055D9]/20">
                  <span className="type-micro text-[#8055D9] block mb-2">Saved Style Presets</span>
                  <div className="flex flex-wrap gap-2 mb-2.5">
                    {presets.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onApplyPreset(p)}
                        className="rounded-full border border-[#8055D9]/35 bg-[#FFFFFF] px-3 py-1 text-xs text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      placeholder="New preset name..."
                      className="flex-1 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF] px-3 py-1.5 text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!presetName.trim()) return;
                        onSavePreset(presetName.trim());
                        setPresetName("");
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#32145F] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Save
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Appearance Sliders & Options */}
              <div className="lg:col-span-7 space-y-4">
                {/* Hairstyle & Hair Color */}
                <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-4">
                  <span className="type-micro text-[#8055D9] block mb-2">Hairstyle &amp; Color</span>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {HAIRSTYLES.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => onChangeAppearance({ ...appearance, hairstyle: h.id })}
                        className={`rounded-full px-3 py-1.5 text-xs cursor-pointer ${
                          appearance.hairstyle === h.id
                            ? "bg-[#32145F] text-[#FFFFFF]"
                            : "bg-[#FFFFFF] border border-[#8055D9]/25 text-[#32145F]"
                        }`}
                      >
                        {h.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {PALETTE_SWATCHES.hair.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => onChangeAppearance({ ...appearance, hairColor: col })}
                        aria-label={`Hair color ${col}`}
                        style={{ backgroundColor: col }}
                        className={`h-7 w-7 rounded-full border-2 cursor-pointer ${
                          appearance.hairColor === col ? "border-[#8055D9] scale-110" : "border-[#32145F]/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Outfits & Colors */}
                <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-4">
                  <span className="type-micro text-[#8055D9] block mb-2">Outfit &amp; Attire Color</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                    {OUTFITS.map((o) => {
                      const unlocked = unlockedOutfits.includes(o.id);
                      return (
                        <button
                          key={o.id}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => onChangeAppearance({ ...appearance, outfit: o.id })}
                          className={`rounded-xl px-3 py-2 text-left text-xs transition-all ${
                            !unlocked
                              ? "opacity-50 bg-[#FFFFFF] border border-dashed border-[#8055D9]/25 cursor-not-allowed"
                              : appearance.outfit === o.id
                              ? "bg-[#32145F] text-[#FFFFFF] cursor-pointer"
                              : "bg-[#FFFFFF] border border-[#8055D9]/25 text-[#32145F] cursor-pointer"
                          }`}
                        >
                          <div className="font-semibold flex items-center justify-between">
                            <span>{o.label}</span>
                            {appearance.outfit === o.id && <Check className="h-3.5 w-3.5" />}
                          </div>
                          {!unlocked && (
                            <span className="text-[10px] opacity-75">{o.unlockHint}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium mr-1">Outfit:</span>
                      {PALETTE_SWATCHES.outfit.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => onChangeAppearance({ ...appearance, outfitColor: col })}
                          style={{ backgroundColor: col }}
                          className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                            appearance.outfitColor === col ? "border-[#8055D9] scale-110" : "border-[#32145F]/20"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium mr-1">Shoes:</span>
                      {PALETTE_SWATCHES.shoes.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => onChangeAppearance({ ...appearance, shoeColor: col })}
                          style={{ backgroundColor: col }}
                          className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                            appearance.shoeColor === col ? "border-[#8055D9] scale-110" : "border-[#32145F]/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hats, Backpacks, Glasses, Jewellery & Walk Style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-3.5">
                    <span className="type-micro text-[#8055D9] block mb-2">Hats &amp; Circlets</span>
                    <div className="flex flex-wrap gap-1.5">
                      {HATS.map((h) => {
                        const unlocked = unlockedHats.includes(h.id);
                        return (
                          <button
                            key={h.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => onChangeAppearance({ ...appearance, hat: h.id })}
                            className={`rounded-full px-2.5 py-1 text-[11px] ${
                              !unlocked
                                ? "opacity-45 bg-[#FFFFFF] cursor-not-allowed"
                                : appearance.hat === h.id
                                ? "bg-[#32145F] text-[#FFFFFF] cursor-pointer"
                                : "bg-[#FFFFFF] border border-[#8055D9]/25 cursor-pointer"
                            }`}
                          >
                            {h.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-3.5">
                    <span className="type-micro text-[#8055D9] block mb-2">Backpacks &amp; Capes</span>
                    <div className="flex flex-wrap gap-1.5">
                      {BACKPACKS.map((b) => {
                        const unlocked = unlockedBackpacks.includes(b.id);
                        return (
                          <button
                            key={b.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => onChangeAppearance({ ...appearance, backpack: b.id })}
                            className={`rounded-full px-2.5 py-1 text-[11px] ${
                              !unlocked
                                ? "opacity-45 bg-[#FFFFFF] cursor-not-allowed"
                                : appearance.backpack === b.id
                                ? "bg-[#32145F] text-[#FFFFFF] cursor-pointer"
                                : "bg-[#FFFFFF] border border-[#8055D9]/25 cursor-pointer"
                            }`}
                          >
                            {b.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-3.5">
                    <span className="type-micro text-[#8055D9] block mb-2">Glasses &amp; Jewellery</span>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {GLASSES.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => onChangeAppearance({ ...appearance, glasses: g.id })}
                          className={`rounded-full px-2.5 py-1 text-[11px] cursor-pointer ${
                            appearance.glasses === g.id
                              ? "bg-[#32145F] text-[#FFFFFF]"
                              : "bg-[#FFFFFF] border border-[#8055D9]/25"
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {JEWELLERY.map((j) => (
                        <button
                          key={j.id}
                          type="button"
                          onClick={() => onChangeAppearance({ ...appearance, jewellery: j.id })}
                          className={`rounded-full px-2.5 py-1 text-[11px] cursor-pointer ${
                            appearance.jewellery === j.id
                              ? "bg-[#8055D9] text-[#FFFFFF]"
                              : "bg-[#FFFFFF] border border-[#8055D9]/25"
                          }`}
                        >
                          {j.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/45 p-3.5">
                    <span className="type-micro text-[#8055D9] block mb-2">Walking Animation Style</span>
                    <div className="flex flex-col gap-1.5">
                      {WALK_STYLES.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => onChangeAppearance({ ...appearance, walkStyle: w.id })}
                          className={`rounded-xl px-3 py-1.5 text-left text-xs cursor-pointer ${
                            appearance.walkStyle === w.id
                              ? "bg-[#32145F] text-[#FFFFFF]"
                              : "bg-[#FFFFFF] border border-[#8055D9]/25"
                          }`}
                        >
                          {w.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* PETS & COMPANIONS TAB */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F3EDFF] px-4 py-3 text-xs">
                <span>
                  Adopt, pet, feed (<strong className="text-[#8055D9]">{treatCount} Treats</strong> in bag), play, rename, or accessorize your companions.
                </span>
                {activeCompanionId && (
                  <button
                    type="button"
                    onClick={() => onSelectCompanion(null)}
                    className="rounded-full border border-[#32145F]/35 px-3 py-1 font-semibold hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    Send Active Companion Home
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {COMPANIONS.map((c) => {
                  const st = companions[c.id];
                  const isActive = activeCompanionId === c.id;
                  return (
                    <div
                      key={c.id}
                      className={`rounded-2xl border p-4 transition-all ${
                        isActive
                          ? "border-[#8055D9] bg-[#F3EDFF]"
                          : "border-[#8055D9]/20 bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif text-xl font-semibold">
                              {st?.customName || c.defaultName}
                            </h3>
                            <span className="rounded-full bg-[#D7C3FF]/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
                              {c.species}
                            </span>
                          </div>
                          <p className="text-xs text-[#32145F]/75 mt-1">{c.personality}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#32145F] px-2.5 py-1 text-[11px] text-[#FFFFFF]">
                          <Heart className="h-3 w-3 text-[#D7C3FF]" />
                          {st?.affection ?? 0}
                        </span>
                      </div>

                      <p className="mt-2.5 rounded-xl bg-[#F3EDFF]/70 px-3 py-2 text-[11px] text-[#32145F]">
                        <Sparkles className="inline h-3 w-3 mr-1 text-[#8055D9]" />
                        <strong>Ability:</strong> {c.specialAbility}
                      </p>

                      {!st?.discovered ? (
                        <div className="mt-3 text-xs text-[#8055D9] font-medium">
                          Discovery Hint: {c.unlockMethod}
                        </div>
                      ) : (
                        <div className="mt-3 space-y-2.5">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectCompanion(isActive ? null : c.id)}
                              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                                isActive
                                  ? "bg-[#8055D9] text-[#FFFFFF]"
                                  : "bg-[#32145F] text-[#FFFFFF]"
                              }`}
                            >
                              {isActive ? "Active · Send Home" : "Call Companion"}
                            </button>
                            <button
                              type="button"
                              onClick={() => onPetCompanion(c.id)}
                              className="rounded-full border border-[#8055D9]/35 px-3 py-1.5 text-[11px] hover:bg-[#D7C3FF]/40 cursor-pointer"
                            >
                              Pet
                            </button>
                            <button
                              type="button"
                              onClick={() => onFeedCompanion(c.id)}
                              disabled={treatCount <= 0}
                              className="rounded-full border border-[#8055D9]/35 px-3 py-1.5 text-[11px] hover:bg-[#D7C3FF]/40 disabled:opacity-45 cursor-pointer"
                            >
                              Feed Treat
                            </button>
                            <button
                              type="button"
                              onClick={() => onPlayCompanion(c.id)}
                              className="rounded-full border border-[#8055D9]/35 px-3 py-1.5 text-[11px] hover:bg-[#D7C3FF]/40 cursor-pointer"
                            >
                              Play
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRenamingId(c.id);
                                setRenameText(st.customName);
                              }}
                              className="rounded-full border border-[#8055D9]/35 px-3 py-1.5 text-[11px] hover:bg-[#D7C3FF]/40 cursor-pointer"
                            >
                              Rename
                            </button>
                          </div>

                          {renamingId === c.id && (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={renameText}
                                onChange={(e) => setRenameText(e.target.value)}
                                className="flex-1 rounded-full border border-[#8055D9]/35 px-3 py-1 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (renameText.trim()) onRenameCompanion(c.id, renameText.trim());
                                  setRenamingId(null);
                                }}
                                className="rounded-full bg-[#32145F] px-3 py-1 text-xs text-[#FFFFFF] cursor-pointer"
                              >
                                Save Name
                              </button>
                            </div>
                          )}

                          {/* Accessories */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="text-[10px] uppercase tracking-[0.12em] text-[#32145F]/65 mr-1">
                              Accessory:
                            </span>
                            {PET_ACCESSORIES.map((acc) => (
                              <button
                                key={acc.id}
                                type="button"
                                onClick={() => onEquipPetAccessory(c.id, acc.id, acc.cost)}
                                className={`rounded-full px-2.5 py-0.5 text-[10px] cursor-pointer ${
                                  st.accessory === acc.id
                                    ? "bg-[#32145F] text-[#FFFFFF]"
                                    : "bg-[#F3EDFF] text-[#32145F] hover:bg-[#D7C3FF]"
                                }`}
                              >
                                {acc.label} {acc.cost > 0 && st.accessory !== acc.id ? `(${acc.cost})` : ""}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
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
