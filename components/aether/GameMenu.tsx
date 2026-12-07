"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Compass,
  FolderOpen,
  HelpCircle,
  LogOut,
  Play,
  RotateCcw,
  Save,
  Sliders,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  REGIONS,
  type GameSettings,
  type SaveSlotData,
} from "@/data/aetherWorld";
import { GRAND_EASE } from "../MotionPrimitives";

export function GameLoadingScreen({
  progress,
  sceneReady,
  saveSlots,
  activeSlotId,
  onContinue,
  onNewGame,
  onLoadSlot,
  onDeleteSlot,
  onOpenCharacterSelect,
  onOpenWorldMap,
  onOpenSettings,
  onOpenAchievements,
  onOpenJournal,
  onExit,
}: {
  progress: number;
  sceneReady: boolean;
  saveSlots: (SaveSlotData | null)[];
  activeSlotId: number;
  onContinue: () => void;
  onNewGame: (slotId: number) => void;
  onLoadSlot: (slotId: number) => void;
  onDeleteSlot: (slotId: number) => void;
  onOpenCharacterSelect: () => void;
  onOpenWorldMap: () => void;
  onOpenSettings: () => void;
  onOpenAchievements: () => void;
  onOpenJournal: () => void;
  onExit: () => void;
}) {
  const [showLoadDrawer, setShowLoadDrawer] = useState(false);
  const [confirmDeleteSlot, setConfirmDeleteSlot] = useState<number | null>(null);

  const activeSave = saveSlots[activeSlotId - 1];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: GRAND_EASE }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#32145F]/90 backdrop-blur-md text-[#FFFFFF] px-6 text-center overflow-y-auto py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50rem 44rem at 50% 38%, rgba(128, 85, 217, 0.45), transparent 70%)",
        }}
      />

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-[#D7C3FF]/50 bg-[#FFFFFF]/10 shadow-[0_0_60px_rgba(215,195,255,0.32)]"
      >
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <polygon points="32,4 54,28 32,60 10,28" fill="#8055D9" stroke="#D7C3FF" strokeWidth="2" />
          <polygon points="32,4 54,28 32,34" fill="#D7C3FF" fillOpacity="0.65" />
        </svg>
      </motion.div>

      <span className="type-kicker text-[#D7C3FF]">Aether World 3.0 · 14 Connected Realms</span>
      <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold tracking-[0.06em]">
        AETHER WORLD
      </h1>
      <p className="mt-2 font-serif italic text-base sm:text-lg text-[#F3EDFF]/90">
        &ldquo;A world beyond the ordinary awaits.&rdquo;
      </p>

      {/* Progress Bar */}
      <div className="mt-5 w-full max-w-xs relative">
        <div className="h-1.5 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#8055D9] via-[#D7C3FF] to-[#FFFFFF]"
            initial={{ width: "18%" }}
            animate={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
        <span className="mt-2 block font-mono text-[11px] text-[#D7C3FF]">
          {sceneReady ? "All 14 Floating Realms Streaming · Ready" : `Manifesting Sky Realms (${progress}%)`}
        </span>
      </div>

      {/* Primary Game Menu Buttons */}
      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onContinue}
          disabled={!sceneReady}
          className="inline-flex items-center gap-2.5 min-h-[48px] px-8 rounded-full bg-[#FFFFFF] text-[#32145F] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#F3EDFF] hover:scale-[1.02] disabled:opacity-60 transition-all cursor-pointer shadow-[0_14px_35px_rgba(0,0,0,0.3)]"
        >
          <Sparkles className="h-4 w-4 text-[#8055D9]" />
          <span>{activeSave ? "Continue / Start Exploring" : "Start Exploring"}</span>
        </button>

        <button
          type="button"
          onClick={() => onNewGame(activeSlotId)}
          disabled={!sceneReady}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-[#D7C3FF]/50 bg-[#8055D9]/35 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
        >
          <Play className="h-4 w-4" />
          <span>New Game</span>
        </button>

        <button
          type="button"
          onClick={() => setShowLoadDrawer((s) => !s)}
          disabled={!sceneReady}
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full border border-[#D7C3FF]/40 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#FFFFFF]/12 transition-colors cursor-pointer"
        >
          <FolderOpen className="h-4 w-4" />
          <span>Load Game</span>
        </button>
      </div>

      {/* Secondary Feature Navigation */}
      <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2 max-w-2xl">
        {[
          { label: "Character Selection", Icon: User, onClick: onOpenCharacterSelect },
          { label: "World Map", Icon: Compass, onClick: onOpenWorldMap },
          { label: "Achievements", Icon: Award, onClick: onOpenAchievements },
          { label: "Collection Journal", Icon: BookOpen, onClick: onOpenJournal },
          { label: "Settings", Icon: Sliders, onClick: onOpenSettings },
          { label: "Return to Portfolio", Icon: LogOut, onClick: onExit },
        ].map(({ label, Icon, onClick }) => (
          <button
            key={label}
            type="button"
            disabled={!sceneReady && label !== "Return to Portfolio"}
            onClick={onClick}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/8 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[#F3EDFF] hover:bg-[#FFFFFF]/20 disabled:opacity-45 cursor-pointer transition-colors"
          >
            <Icon className="h-3.5 w-3.5 text-[#D7C3FF]" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Save Slots Drawer */}
      {showLoadDrawer && (
        <div className="relative mt-5 w-full max-w-2xl rounded-2xl border border-[#D7C3FF]/40 bg-[#FFFFFF] text-[#32145F] p-4 text-left shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-serif text-lg font-semibold">Save Slots (Local Browser Storage)</h3>
              <p className="text-[11px] text-[#32145F]/70">
                Progress saves locally in your current browser on this device and does not automatically sync across other devices.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[1, 2, 3].map((slotId) => {
              const s = saveSlots[slotId - 1];
              return (
                <div
                  key={slotId}
                  className="rounded-xl border border-[#8055D9]/25 bg-[#F3EDFF]/65 p-3 flex flex-col justify-between"
                >
                  <div>
                    <span className="type-micro text-[#8055D9]">Slot {slotId}</span>
                    {s ? (
                      <>
                        <p className="font-serif text-base font-semibold mt-0.5">
                          {REGIONS[s.currentRegion]?.shortName ?? "Celestia City"}
                        </p>
                        <p className="text-[11px] text-[#32145F]/75">
                          Lv {s.level} · {s.shards} Shards · {s.collectedIds.length} Finds
                        </p>
                        <p className="text-[10px] text-[#32145F]/60 mt-0.5">
                          {new Date(s.updatedAt).toLocaleString()}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs text-[#32145F]/60 mt-1">Empty Save Slot</p>
                    )}
                  </div>

                  <div className="mt-3 flex gap-1.5">
                    {s ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onLoadSlot(slotId)}
                          className="flex-1 rounded-full bg-[#32145F] py-1.5 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
                        >
                          Load
                        </button>
                        {confirmDeleteSlot === slotId ? (
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteSlot(slotId);
                              setConfirmDeleteSlot(null);
                            }}
                            className="rounded-full bg-[#8055D9] px-2.5 py-1.5 text-[10px] font-semibold text-[#FFFFFF] cursor-pointer"
                          >
                            Confirm?
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSlot(slotId)}
                            aria-label={`Delete slot ${slotId}`}
                            className="rounded-full border border-[#8055D9]/35 p-1.5 text-[#8055D9] hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNewGame(slotId)}
                        className="w-full rounded-full border border-[#32145F] py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        Start Here
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function GamePauseMenu({
  soundEnabled,
  settings,
  saveSlots,
  activeSlotId,
  onToggleSound,
  onUpdateSettings,
  onManualSave,
  onLoadSlot,
  onDeleteSlot,
  onReplayTutorial,
  onResume,
  onResetWorld,
  onExit,
}: {
  soundEnabled: boolean;
  settings: GameSettings;
  saveSlots: (SaveSlotData | null)[];
  activeSlotId: number;
  onToggleSound: () => void;
  onUpdateSettings: (next: GameSettings) => void;
  onManualSave: (slotId: number) => void;
  onLoadSlot: (slotId: number) => void;
  onDeleteSlot: (slotId: number) => void;
  onReplayTutorial: () => void;
  onResume: () => void;
  onResetWorld: () => void;
  onExit: () => void;
}) {
  const [subTab, setSubTab] = useState<"menu" | "settings" | "saves">("menu");
  const [confirmDel, setConfirmDel] = useState<number | null>(null);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Aether World Pause Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: GRAND_EASE }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/84 backdrop-blur-xl p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] p-6 shadow-[0_32px_90px_rgba(20,5,50,0.52)] overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8055D9]/20 pb-3.5">
          <div>
            <span className="type-micro text-[#8055D9]">Realm Paused · Slot {activeSlotId}</span>
            <h2 className="font-serif text-3xl text-[#32145F]">AETHER WORLD</h2>
          </div>
          <div className="flex gap-1.5">
            {(
              [
                { id: "menu", label: "Overview" },
                { id: "settings", label: "Settings" },
                { id: "saves", label: "Save Slots" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  subTab === t.id ? "bg-[#32145F] text-[#FFFFFF]" : "bg-[#F3EDFF] text-[#32145F]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {subTab === "menu" && (
            <>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-[#F3EDFF] px-4 py-3">
                  <span className="font-medium">Sound Effects</span>
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#32145F] px-3 py-1 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                  >
                    {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                    <span>{soundEnabled ? "On" : "Muted"}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#F3EDFF] px-4 py-3">
                  <span className="font-medium">Graphics</span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ ...settings, highQuality: !settings.highQuality })
                    }
                    className="rounded-full bg-[#8055D9] px-3 py-1 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                  >
                    {settings.highQuality ? "High" : "Lite"}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/55 p-3.5 text-xs leading-relaxed">
                <strong>Controls:</strong> {settings.keyForward.toUpperCase()}/{settings.keyBackward.toUpperCase()}/
                {settings.keyLeft.toUpperCase()}/{settings.keyRight.toUpperCase()} or Arrows Move · Shift Sprint ·
                Space Jump · Drag Mouse Look · {settings.keyInteract.toUpperCase()} Interact · M Map · Q Quests · C Character · B Bag/Craft/Home · P Photo · Esc Menu
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onManualSave(activeSlotId);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDFF] border border-[#8055D9]/35 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-[#8055D9]" /> Quick Save Slot {activeSlotId}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onReplayTutorial();
                    onResume();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDFF] border border-[#8055D9]/35 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#8055D9]" /> Replay Tutorial
                </button>
              </div>
            </>
          )}

          {subTab === "settings" && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-[#F3EDFF] p-3">
                  <span className="font-semibold block mb-1">Resolution DPR</span>
                  <div className="flex gap-1.5">
                    {([0.75, 1, 1.5] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => onUpdateSettings({ ...settings, resolutionScale: sc })}
                        className={`rounded-full px-2.5 py-1 cursor-pointer ${
                          settings.resolutionScale === sc ? "bg-[#32145F] text-[#FFFFFF]" : "bg-[#FFFFFF]"
                        }`}
                      >
                        {sc}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F3EDFF] p-3 flex flex-col justify-between">
                  <span className="font-semibold">Camera &amp; Accessibility</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {[
                      { key: "subtitles", label: "Subtitles" },
                      { key: "invertY", label: "Invert Y" },
                      { key: "reducedVisualEffects", label: "Low FX" },
                      { key: "reducedMotion", label: "Reduced Motion" },
                    ].map(({ key, label }) => {
                      const val = settings[key as keyof GameSettings] as boolean;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            onUpdateSettings({ ...settings, [key]: !val })
                          }
                          className={`rounded-full px-2.5 py-1 text-[10px] cursor-pointer ${
                            val ? "bg-[#32145F] text-[#FFFFFF]" : "bg-[#FFFFFF]"
                          }`}
                        >
                          {label}: {val ? "On" : "Off"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Volume & Sensitivity Sliders */}
              {[
                { key: "cameraSensitivity", label: "Camera Sensitivity", min: 0.5, max: 2.0, step: 0.1 },
                { key: "mouseSensitivity", label: "Mouse Look Sensitivity", min: 0.5, max: 2.0, step: 0.1 },
                { key: "masterVolume", label: "Master Volume", min: 0, max: 1, step: 0.05 },
                { key: "musicVolume", label: "Ambient Music Volume", min: 0, max: 1, step: 0.05 },
                { key: "sfxVolume", label: "SFX Volume", min: 0, max: 1, step: 0.05 },
              ].map((sl) => (
                <div key={sl.key} className="rounded-2xl bg-[#F3EDFF] px-4 py-2.5">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{sl.label}</span>
                    <span className="font-mono text-[#8055D9]">
                      {(settings[sl.key as keyof GameSettings] as number).toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={sl.min}
                    max={sl.max}
                    step={sl.step}
                    value={settings[sl.key as keyof GameSettings] as number}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        [sl.key]: parseFloat(e.target.value),
                      })
                    }
                    className="w-full accent-[#8055D9]"
                  />
                </div>
              ))}

              {/* Keybindings Customizer */}
              <div className="rounded-2xl bg-[#F3EDFF] p-3">
                <span className="font-semibold block mb-2">Key Bindings (Click &amp; Type Single Key)</span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "keyForward", label: "Forward" },
                      { key: "keyBackward", label: "Back" },
                      { key: "keyLeft", label: "Left" },
                      { key: "keyRight", label: "Right" },
                      { key: "keyInteract", label: "Interact" },
                    ] as const
                  ).map((kb) => (
                    <label key={kb.key} className="flex items-center justify-between bg-[#FFFFFF] rounded-xl px-2.5 py-1.5">
                      <span>{kb.label}</span>
                      <input
                        type="text"
                        maxLength={1}
                        value={settings[kb.key]}
                        onChange={(e) => {
                          const v = e.target.value.toLowerCase();
                          if (v) onUpdateSettings({ ...settings, [kb.key]: v });
                        }}
                        className="w-7 text-center font-mono uppercase border border-[#8055D9]/35 rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {subTab === "saves" && (
            <div className="space-y-3 text-xs">
              <p className="rounded-xl bg-[#F3EDFF] px-3 py-2 text-[#32145F]/80">
                Save data is stored in this browser&apos;s localStorage on your current device and will not automatically transfer to another browser or device.
              </p>
              {[1, 2, 3].map((slotId) => {
                const s = saveSlots[slotId - 1];
                return (
                  <div
                    key={slotId}
                    className="rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/50 p-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-serif text-base font-semibold">
                        Save Slot {slotId} {slotId === activeSlotId ? "(Active)" : ""}
                      </span>
                      {s ? (
                        <p className="text-[11px] text-[#32145F]/75">
                          {REGIONS[s.currentRegion]?.shortName} · Lv {s.level} · {s.shards} Shards ·{" "}
                          {new Date(s.updatedAt).toLocaleString()}
                        </p>
                      ) : (
                        <p className="text-[11px] text-[#32145F]/60">Empty Slot</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onManualSave(slotId)}
                        className="rounded-full bg-[#32145F] px-3 py-1.5 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
                      >
                        Save Here
                      </button>
                      {s && (
                        <>
                          <button
                            type="button"
                            onClick={() => onLoadSlot(slotId)}
                            className="rounded-full border border-[#32145F] px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
                          >
                            Load
                          </button>
                          {confirmDel === slotId ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSlot(slotId);
                                setConfirmDel(null);
                              }}
                              className="rounded-full bg-[#8055D9] px-3 py-1.5 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDel(slotId)}
                              className="rounded-full border border-[#8055D9]/35 p-1.5 text-[#8055D9] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="pt-3 border-t border-[#8055D9]/20 space-y-2">
          <button
            type="button"
            onClick={onResume}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-[#32145F] text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
          >
            <Play className="h-4 w-4" />
            <span>Resume Exploring</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onResetWorld}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] text-xs font-semibold uppercase tracking-[0.14em] text-[#32145F] hover:bg-[#D7C3FF] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-full border border-[#32145F]/35 bg-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Exit Game</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
