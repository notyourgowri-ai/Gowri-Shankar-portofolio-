"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Award, CheckCircle2, Gamepad2, Shield, Sparkles, Timer, X } from "lucide-react";
import {
  DUNGEONS,
  DUNGEON_MAP,
  MINI_GAMES,
  REGIONS,
  TRIVIA_BANK,
  type DungeonId,
  type MiniGameDefinition,
  type MiniGameId,
} from "@/data/aetherWorld";

// Compact Interactive Engines shared seamlessly across all 18 Mini-Games & 7 Dungeons
export function MiniGamesAndDungeonsModal({
  mode,
  activeDungeonId,
  activeMiniGameId,
  clearedDungeons,
  completedMiniGames,
  onCompleteDungeon,
  onCompleteMiniGame,
  onClose,
}: {
  mode: "dungeon" | "minigame";
  activeDungeonId?: DungeonId;
  activeMiniGameId?: MiniGameId;
  clearedDungeons: DungeonId[];
  completedMiniGames: Record<string, number>;
  onCompleteDungeon: (id: DungeonId) => void;
  onCompleteMiniGame: (id: MiniGameId, score: number) => void;
  onClose: () => void;
}) {
  const [selectedDungeon, setSelectedDungeon] = useState<DungeonId>(
    activeDungeonId ?? "ancient-temple"
  );
  const [selectedGame, setSelectedGame] = useState<MiniGameId>(
    activeMiniGameId ?? "crystal-dash"
  );

  // Dungeon Puzzle + Guardian Resonance State
  const [dungeonStage, setDungeonStage] = useState<"intro" | "puzzle" | "guardian" | "victory">("intro");
  const [switches, setSwitches] = useState<number[]>([0, 1, 0, 1]);
  const [mirrorAngles, setMirrorAngles] = useState<number[]>([0, 90, 180]);
  const [runeTarget] = useState<number[]>([2, 0, 3, 1]);
  const [runePicked, setRunePicked] = useState<number[]>([]);
  const [guardianHits, setGuardianHits] = useState(0);

  // Mini-game states
  const [mgPhase, setMgPhase] = useState<"start" | "playing" | "result">("start");
  const [mgScore, setMgScore] = useState(0);
  const [mgTimeLeft, setMgTimeLeft] = useState(20);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [lanePos, setLanePos] = useState(1);
  const [obstacleLane, setObstacleLane] = useState(0);
  const [fishingCursor, setFishingCursor] = useState(20);
  const [memoryCards, setMemoryCards] = useState<number[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [mazePlayer, setMazePlayer] = useState({ x: 0, y: 0 });
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [treasureCell] = useState({ x: 4, y: 3 });
  const [lastRadarHint, setLastRadarHint] = useState("Click grid tiles to triangulate!");

  const dungeonSpec = DUNGEON_MAP[selectedDungeon] ?? DUNGEONS[0];
  const gameSpec: MiniGameDefinition =
    MINI_GAMES.find((g) => g.id === selectedGame) ?? MINI_GAMES[0];

  const startMiniGame = () => {
    setMgPhase("playing");
    setMgScore(0);
    setMgTimeLeft(22);
    setTargetPos({ x: 35 + Math.random() * 40, y: 30 + Math.random() * 45 });
    setMazePlayer({ x: 0, y: 0 });
    setTriviaIndex(0);
    setLastRadarHint("Scan dunes to locate the buried chest!");
    const pairs = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5].sort(() => Math.random() - 0.5);
    setMemoryCards(pairs);
    setFlippedIndices([]);
    setMatchedPairs([]);
  };

  // Animated timers during active mini-game
  useEffect(() => {
    if (mode !== "minigame" || mgPhase !== "playing") return;
    const timer = window.setInterval(() => {
      setMgTimeLeft((t) => {
        if (t <= 1) {
          setMgPhase("result");
          return 0;
        }
        return t - 1;
      });
      setFishingCursor((c) => (c + 17) % 100);
      setObstacleLane((o) => (o + 1) % 3);
    }, 650);
    return () => window.clearInterval(timer);
  }, [mode, mgPhase]);

  const finishMiniGameWithWin = (finalScore: number) => {
    setMgScore(finalScore);
    setMgPhase("result");
    onCompleteMiniGame(gameSpec.id, finalScore);
  };

  // Evaluate puzzle completion per dungeon
  const puzzleSolved = useMemo(() => {
    if (dungeonSpec.puzzleType === "light-reflection") {
      return mirrorAngles.every((a) => a % 360 === 90);
    }
    if (dungeonSpec.puzzleType === "pattern-runes") {
      return runePicked.length === 4 && runePicked.every((v, i) => v === runeTarget[i]);
    }
    return switches.every((v) => v === 1);
  }, [dungeonSpec.puzzleType, mirrorAngles, runePicked, runeTarget, switches]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === "dungeon" ? "Dungeon Sanctum" : "Mini-Game Challenge"}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/86 backdrop-blur-xl p-3 sm:p-6"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl border border-[#D7C3FF]/50 bg-[#FFFFFF] text-[#32145F] shadow-[0_32px_90px_rgba(18,4,44,0.58)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#8055D9]/20 bg-[#F3EDFF] px-6 py-4">
          <div className="flex items-center gap-2.5">
            {mode === "dungeon" ? (
              <Shield className="h-5 w-5 text-[#8055D9]" />
            ) : (
              <Gamepad2 className="h-5 w-5 text-[#8055D9]" />
            )}
            <div>
              <span className="type-micro text-[#8055D9] block">
                {mode === "dungeon"
                  ? `Dungeon · ${REGIONS[dungeonSpec.regionId].shortName}`
                  : `Mini-Game · ${REGIONS[gameSpec.regionId].shortName}`}
              </span>
              <h2 className="font-serif text-2xl font-semibold">
                {mode === "dungeon" ? dungeonSpec.name : gameSpec.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close challenge"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8055D9]/30 hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selector Strip for easy replay of all 7 Dungeons / 18 Mini-Games */}
        <div className="flex overflow-x-auto gap-1.5 px-5 py-2.5 bg-[#FFFFFF] border-b border-[#8055D9]/15">
          {mode === "dungeon"
            ? DUNGEONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setSelectedDungeon(d.id);
                    setDungeonStage("intro");
                    setSwitches([0, 1, 0, 1]);
                    setMirrorAngles([0, 180, 270]);
                    setRunePicked([]);
                    setGuardianHits(0);
                  }}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer ${
                    d.id === selectedDungeon
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "bg-[#F3EDFF] text-[#32145F]"
                  }`}
                >
                  {d.name} {clearedDungeons.includes(d.id) ? "✓" : ""}
                </button>
              ))
            : MINI_GAMES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setSelectedGame(g.id);
                    setMgPhase("start");
                  }}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer ${
                    g.id === selectedGame
                      ? "bg-[#32145F] text-[#FFFFFF]"
                      : "bg-[#F3EDFF] text-[#32145F]"
                  }`}
                >
                  {g.title} {completedMiniGames[g.id] ? "★" : ""}
                </button>
              ))}
        </div>

        {/* Main Stage */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* DUNGEON FLOW */}
          {mode === "dungeon" && (
            <div className="space-y-5">
              {dungeonStage === "intro" && (
                <div className="rounded-2xl bg-[#F3EDFF] p-6 text-center space-y-4">
                  <p className="text-sm text-[#32145F]/85 max-w-xl mx-auto">
                    {dungeonSpec.description}
                  </p>
                  <p className="text-xs font-semibold text-[#8055D9]">
                    Rewards: {dungeonSpec.rewardShards} Shards · {dungeonSpec.rewardXp} XP · Guardian Trial: {dungeonSpec.guardianTrialName}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDungeonStage("puzzle")}
                    className="rounded-full bg-[#32145F] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
                  >
                    Enter Sanctum Chamber
                  </button>
                </div>
              )}

              {dungeonStage === "puzzle" && (
                <div className="rounded-2xl border border-[#8055D9]/30 bg-[#F3EDFF]/55 p-6 space-y-4">
                  <h3 className="font-serif text-xl font-semibold">
                    Environmental Chamber ({dungeonSpec.puzzleType.replace("-", " ")})
                  </h3>

                  {dungeonSpec.puzzleType === "light-reflection" ? (
                    <div className="space-y-3">
                      <p className="text-xs">Rotate all 3 Mirror Prisms until each points to <strong>90°</strong> to reflect the amethyst light beam:</p>
                      <div className="flex justify-center gap-4">
                        {mirrorAngles.map((ang, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setMirrorAngles((prev) =>
                                prev.map((v, i) => (i === idx ? (v + 90) % 360 : v))
                              )
                            }
                            className={`h-24 w-24 rounded-2xl border-2 font-mono text-sm font-bold cursor-pointer transition-all ${
                              ang % 360 === 90
                                ? "border-[#8055D9] bg-[#32145F] text-[#FFFFFF]"
                                : "border-[#8055D9]/40 bg-[#FFFFFF] text-[#32145F]"
                            }`}
                          >
                            Prism {idx + 1}
                            <span className="block text-xs mt-1">{ang}°</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : dungeonSpec.puzzleType === "pattern-runes" ? (
                    <div className="space-y-3">
                      <p className="text-xs">
                        Activate the Library Runes in matching historical sequence: <strong>III → I → IV → II</strong>
                      </p>
                      <div className="flex justify-center gap-3">
                        {["I · Dawn", "II · Tide", "III · Crest", "IV · Crown"].map((label, idx) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() =>
                              setRunePicked((prev) =>
                                prev.length >= 4 ? [idx] : [...prev, idx]
                              )
                            }
                            className={`rounded-xl px-4 py-3 text-xs font-semibold cursor-pointer ${
                              runePicked.includes(idx)
                                ? "bg-[#32145F] text-[#FFFFFF]"
                                : "bg-[#FFFFFF] border border-[#8055D9]/35"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      <p className="text-center text-xs text-[#8055D9]">
                        Selected order count: {runePicked.length} / 4{" "}
                        {runePicked.length === 4 && !puzzleSolved && "— Try sequence III, I, IV, II!"}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs">Harmonize all 4 Sanctuary Nodes (turn every stone ON / Resonating):</p>
                      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
                        {switches.map((val, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setSwitches((prev) => {
                                const next = [...prev];
                                next[idx] = next[idx] ? 0 : 1;
                                return next;
                              })
                            }
                            className={`h-20 rounded-2xl border-2 text-xs font-bold cursor-pointer ${
                              val === 1
                                ? "border-[#D7C3FF] bg-[#32145F] text-[#FFFFFF]"
                                : "border-[#8055D9]/35 bg-[#FFFFFF]"
                            }`}
                          >
                            Node {idx + 1}
                            <span className="block text-[10px] mt-1">{val === 1 ? "HARMONIZED" : "DORMANT"}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {puzzleSolved && (
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setDungeonStage("guardian")}
                        className="rounded-full bg-[#8055D9] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] cursor-pointer"
                      >
                        Chamber Opened · Proceed to Guardian Trial
                      </button>
                    </div>
                  )}
                </div>
              )}

              {dungeonStage === "guardian" && (
                <div className="rounded-2xl bg-[#32145F] text-[#FFFFFF] p-6 text-center space-y-4">
                  <h3 className="font-serif text-2xl">{dungeonSpec.guardianTrialName}</h3>
                  <p className="text-xs text-[#D7C3FF]">
                    Friendly Non-Graphic Resonance Trial: Tap the Guardian Core {3 - guardianHits} more time(s) to harmonize the chamber seal!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const next = guardianHits + 1;
                      setGuardianHits(next);
                      if (next >= 3) {
                        setDungeonStage("victory");
                        onCompleteDungeon(dungeonSpec.id);
                      }
                    }}
                    className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#D7C3FF] bg-[#8055D9] text-xs font-bold uppercase tracking-[0.14em] hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-[0_0_45px_rgba(215,195,255,0.6)]"
                  >
                    Harmonize ({guardianHits}/3)
                  </button>
                </div>
              )}

              {dungeonStage === "victory" && (
                <div className="rounded-2xl bg-[#F3EDFF] p-8 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-[#8055D9] mx-auto" />
                  <h3 className="font-serif text-3xl font-semibold">Dungeon Harmonized!</h3>
                  <p className="text-sm">
                    +{dungeonSpec.rewardShards} Aether Shards &amp; +{dungeonSpec.rewardXp} XP awarded.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-[#32145F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] cursor-pointer"
                  >
                    Return to World
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MINI-GAME FLOW */}
          {mode === "minigame" && (
            <div className="space-y-4">
              {mgPhase === "start" && (
                <div className="rounded-2xl bg-[#F3EDFF] p-7 text-center space-y-4">
                  <p className="text-sm max-w-xl mx-auto">{gameSpec.description}</p>
                  <p className="text-xs font-semibold text-[#8055D9]">
                    Completion Reward: +{gameSpec.rewardShards} Shards · +{gameSpec.rewardXp} XP
                  </p>
                  <button
                    type="button"
                    onClick={startMiniGame}
                    className="rounded-full bg-[#32145F] px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
                  >
                    Start Challenge
                  </button>
                </div>
              )}

              {mgPhase === "playing" && (
                <div className="rounded-2xl border border-[#8055D9]/30 bg-[#F3EDFF]/45 p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Timer className="h-4 w-4 text-[#8055D9]" />
                      Time Left: {mgTimeLeft}s
                    </span>
                    <span className="rounded-full bg-[#32145F] px-3 py-1 text-[#FFFFFF]">
                      Score: {mgScore}
                    </span>
                  </div>

                  {/* Engine 1: Memory Tiles & Crystal Matching */}
                  {(gameSpec.id === "memory-tiles" || gameSpec.id === "crystal-matching") && (
                    <div className="grid grid-cols-4 gap-2.5 max-w-md mx-auto">
                      {memoryCards.map((symbol, idx) => {
                        const revealed = flippedIndices.includes(idx) || matchedPairs.includes(symbol);
                        const runes = ["◆", "★", "☾", "❖", "✦", "◈"];
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              if (revealed || flippedIndices.length >= 2) return;
                              const nextFlip = [...flippedIndices, idx];
                              setFlippedIndices(nextFlip);
                              if (nextFlip.length === 2) {
                                const [a, b] = nextFlip;
                                if (memoryCards[a] === memoryCards[b]) {
                                  const nextMatched = [...matchedPairs, symbol];
                                  setMatchedPairs(nextMatched);
                                  setFlippedIndices([]);
                                  const s = nextMatched.length * 25;
                                  setMgScore(s);
                                  if (nextMatched.length === 6) finishMiniGameWithWin(s + 50);
                                } else {
                                  window.setTimeout(() => setFlippedIndices([]), 500);
                                }
                              }
                            }}
                            className={`h-16 rounded-xl text-xl font-bold cursor-pointer ${
                              revealed ? "bg-[#32145F] text-[#FFFFFF]" : "bg-[#FFFFFF] border border-[#8055D9]/35"
                            }`}
                          >
                            {revealed ? runes[symbol] : "?"}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Engine 2: Maze Explorer */}
                  {gameSpec.id === "maze-explorer" && (
                    <div className="space-y-3 text-center">
                      <p className="text-xs">Navigate from [0,0] to Shrine [3,3]!</p>
                      <div className="grid grid-cols-4 gap-1.5 max-w-xs mx-auto">
                        {Array.from({ length: 16 }).map((_, idx) => {
                          const x = idx % 4;
                          const y = Math.floor(idx / 4);
                          const isWall = (x === 1 && y === 1) || (x === 2 && y === 2) || (x === 1 && y === 3);
                          const isPlayer = mazePlayer.x === x && mazePlayer.y === y;
                          const isGoal = x === 3 && y === 3;
                          return (
                            <div
                              key={idx}
                              className={`h-12 rounded-lg flex items-center justify-center text-xs font-bold ${
                                isPlayer
                                  ? "bg-[#8055D9] text-[#FFFFFF]"
                                  : isGoal
                                  ? "bg-[#32145F] text-[#D7C3FF]"
                                  : isWall
                                  ? "bg-[#32145F]/35"
                                  : "bg-[#FFFFFF] border border-[#8055D9]/25"
                              }`}
                            >
                              {isPlayer ? "YOU" : isGoal ? "EXIT" : isWall ? "■" : ""}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-center gap-2">
                        {[
                          { label: "Up", dx: 0, dy: -1 },
                          { label: "Down", dx: 0, dy: 1 },
                          { label: "Left", dx: -1, dy: 0 },
                          { label: "Right", dx: 1, dy: 0 },
                        ].map((d) => (
                          <button
                            key={d.label}
                            type="button"
                            onClick={() => {
                              const nx = Math.max(0, Math.min(3, mazePlayer.x + d.dx));
                              const ny = Math.max(0, Math.min(3, mazePlayer.y + d.dy));
                              const wall = (nx === 1 && ny === 1) || (nx === 2 && ny === 2) || (nx === 1 && ny === 3);
                              if (!wall) {
                                setMazePlayer({ x: nx, y: ny });
                                if (nx === 3 && ny === 3) finishMiniGameWithWin(120);
                              }
                            }}
                            className="rounded-full bg-[#32145F] px-4 py-1.5 text-xs text-[#FFFFFF] cursor-pointer"
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Engine 3: Treasure Hunt Radar */}
                  {gameSpec.id === "treasure-hunt" && (
                    <div className="space-y-3 text-center">
                      <p className="text-xs font-semibold text-[#8055D9]">{lastRadarHint}</p>
                      <div className="grid grid-cols-6 gap-1.5 max-w-xs mx-auto">
                        {Array.from({ length: 36 }).map((_, idx) => {
                          const x = idx % 6;
                          const y = Math.floor(idx / 6);
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                const dist = Math.abs(x - treasureCell.x) + Math.abs(y - treasureCell.y);
                                if (dist === 0) finishMiniGameWithWin(150);
                                else if (dist <= 2) setLastRadarHint("Burning Hot — 1–2 steps away!");
                                else if (dist <= 4) setLastRadarHint("Warm Resonance nearby.");
                                else setLastRadarHint("Cold Dune — search farther.");
                              }}
                              className="h-10 rounded-lg bg-[#FFFFFF] border border-[#8055D9]/30 hover:bg-[#D7C3FF]/50 text-xs cursor-pointer"
                            >
                              ✦
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Engine 4: Aether Trivia */}
                  {gameSpec.id === "aether-trivia" && (
                    <div className="space-y-3 max-w-lg mx-auto">
                      <h4 className="font-serif text-xl font-semibold">
                        Q{triviaIndex + 1}: {TRIVIA_BANK[triviaIndex].q}
                      </h4>
                      <div className="space-y-2">
                        {TRIVIA_BANK[triviaIndex].options.map((opt, idx) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              const gained = idx === TRIVIA_BANK[triviaIndex].answer ? 40 : 10;
                              const nextScore = mgScore + gained;
                              setMgScore(nextScore);
                              if (triviaIndex + 1 >= 3) {
                                finishMiniGameWithWin(nextScore);
                              } else {
                                setTriviaIndex(triviaIndex + 1);
                              }
                            }}
                            className="w-full text-left rounded-xl bg-[#FFFFFF] border border-[#8055D9]/35 px-4 py-2.5 text-xs hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Engine 5: Timing Meter (Fishing) */}
                  {gameSpec.id === "fishing-challenge" && (
                    <div className="space-y-4 max-w-md mx-auto text-center">
                      <p className="text-xs">Press <strong>Reel Catch</strong> when the white marker sits inside the purple center band (35–65%)!</p>
                      <div className="relative h-8 w-full rounded-full bg-[#32145F] overflow-hidden border border-[#D7C3FF]">
                        <div className="absolute inset-y-0 left-[35%] w-[30%] bg-[#8055D9]" />
                        <div
                          className="absolute inset-y-0 w-2 bg-[#FFFFFF] transition-all"
                          style={{ left: `${fishingCursor}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const hit = fishingCursor >= 35 && fishingCursor <= 65;
                          const next = mgScore + (hit ? 40 : 10);
                          setMgScore(next);
                          if (next >= 80) finishMiniGameWithWin(next);
                        }}
                        className="rounded-full bg-[#32145F] px-6 py-2.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                      >
                        Reel Catch (Need 80 pts)
                      </button>
                    </div>
                  )}

                  {/* Engine 6: Racing / Gliding / Climbing Course */}
                  {(gameSpec.id === "forest-runner" ||
                    gameSpec.id === "boat-racing" ||
                    gameSpec.id === "horse-racing" ||
                    gameSpec.id === "sky-glider" ||
                    gameSpec.id === "mountain-climb") && (
                    <div className="space-y-4 max-w-md mx-auto text-center">
                      <p className="text-xs">Steer across 3 lanes to dodge barriers and capture speed boosts!</p>
                      <div className="grid grid-cols-3 gap-2">
                        {[0, 1, 2].map((lane) => (
                          <div
                            key={lane}
                            className={`h-28 rounded-2xl border-2 flex flex-col items-center justify-between p-2 ${
                              lanePos === lane
                                ? "border-[#32145F] bg-[#FFFFFF]"
                                : "border-[#8055D9]/25 bg-[#F3EDFF]"
                            }`}
                          >
                            <span className="text-[11px] font-semibold">
                              {obstacleLane === lane ? "⚠ Hazard" : "★ Clear"}
                            </span>
                            <span className="text-xs font-bold text-[#8055D9]">
                              {lanePos === lane ? "YOU" : `Lane ${lane + 1}`}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-center gap-2">
                        {[0, 1, 2].map((lane) => (
                          <button
                            key={lane}
                            type="button"
                            onClick={() => {
                              setLanePos(lane);
                              const gained = lane === obstacleLane ? 5 : 30;
                              const next = mgScore + gained;
                              setMgScore(next);
                              if (next >= 90) finishMiniGameWithWin(next);
                            }}
                            className="rounded-full bg-[#32145F] px-4 py-2 text-xs text-[#FFFFFF] cursor-pointer"
                          >
                            Move Lane {lane + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Engine 7: Interactive Target Aiming / Clicking Arena (Crystal Dash, Balloon Pop, Archery, Photo, Delivery, Parkour, Temple Puzzle) */}
                  {(gameSpec.id === "crystal-dash" ||
                    gameSpec.id === "balloon-pop" ||
                    gameSpec.id === "archery-range" ||
                    gameSpec.id === "photography-challenge" ||
                    gameSpec.id === "delivery-challenge" ||
                    gameSpec.id === "parkour-trials" ||
                    gameSpec.id === "temple-puzzle") && (
                    <div className="space-y-3 text-center">
                      <p className="text-xs">
                        Tap 4 glowing targets in the arena to win! ({Math.floor(mgScore / 25)} / 4 captured)
                      </p>
                      <div className="relative h-60 w-full rounded-2xl bg-gradient-to-br from-[#32145F] to-[#562CA8] overflow-hidden border border-[#D7C3FF]">
                        <button
                          type="button"
                          onClick={() => {
                            const next = mgScore + 25;
                            setMgScore(next);
                            setTargetPos({
                              x: 15 + Math.random() * 70,
                              y: 18 + Math.random() * 64,
                            });
                            if (next >= 100) finishMiniGameWithWin(next);
                          }}
                          style={{
                            left: `${targetPos.x}%`,
                            top: `${targetPos.y}%`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full border-2 border-[#FFFFFF] bg-[#8055D9] text-[#FFFFFF] text-[10px] font-bold shadow-[0_0_24px_rgba(215,195,255,0.8)] hover:scale-110 transition-all cursor-pointer flex items-center justify-center"
                        >
                          <Sparkles className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {mgPhase === "result" && (
                <div className="rounded-2xl bg-[#F3EDFF] p-8 text-center space-y-3">
                  <Award className="h-12 w-12 text-[#8055D9] mx-auto" />
                  <h3 className="font-serif text-3xl font-semibold">
                    {mgScore >= 50 ? "Challenge Complete!" : "Time Expired"}
                  </h3>
                  <p className="text-sm">
                    Final Score: <strong>{mgScore}</strong> · Earned{" "}
                    <strong>+{gameSpec.rewardShards} Shards</strong> &amp;{" "}
                    <strong>+{gameSpec.rewardXp} XP</strong>
                  </p>
                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={startMiniGame}
                      className="rounded-full border border-[#32145F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full bg-[#32145F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] cursor-pointer"
                    >
                      Back to World
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
