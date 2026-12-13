"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Cpu,
  Info,
  Mic,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import {
  electricalZonePresets,
  mobileShieldSamples,
  shadowVoiceCommands,
  shadowVoiceProfiles,
} from "@/data/upgradeExplore";
import { GRAND_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

type SimulatorTab = "cybershield" | "electrical" | "shadow";

const URGENCY_TERMS = ["urgent", "immediately", "verify", "otp", "limited", "claim", "confirm"];

function analyzeSafeSample(payload: string) {
  const normalized = payload.trim();
  const lower = normalized.toLowerCase();
  const hasHttp = /\bhttp:\/\//i.test(normalized);
  const hasHttps = /\bhttps:\/\//i.test(normalized);
  const hasIpHost = /https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/i.test(normalized);
  const matchedTerms = URGENCY_TERMS.filter((term) => lower.includes(term));

  const steps = [
    {
      stage: "1. Input Normalization",
      detail: `Parsed ${normalized.length} characters locally (safe read-only string pattern inspection).`,
      flagged: false,
    },
    {
      stage: "2. Scheme Inspection",
      detail: hasHttp
        ? "Detected unencrypted http:// scheme in embedded URL."
        : hasHttps
          ? "Verified encrypted https:// URL transport prefix."
          : "No explicit web scheme found in text excerpt.",
      flagged: hasHttp,
    },
    {
      stage: "3. Host Structure Check",
      detail: hasIpHost
        ? "Detected raw IPv4 literal host instead of an institutional domain name."
        : "No raw IPv4 address host pattern detected.",
      flagged: hasIpHost,
    },
    {
      stage: "4. Social Urgency Cues",
      detail:
        matchedTerms.length > 0
          ? `Matched social-pressure keywords: ${matchedTerms.join(", ")}.`
          : "Zero high-pressure social-engineering tokens matched.",
      flagged: matchedTerms.length > 0,
    },
  ];

  const flagCount = steps.filter((s) => s.flagged).length;
  return {
    steps,
    disposition: flagCount > 0 ? "Flagged for Review" : "Clean Baseline",
    flagCount,
    advice:
      flagCount > 0
        ? "Concept triage recommends verifying the sender independently and avoiding link taps until confirmed."
        : "No obvious simulated smishing triggers detected; standard destination verification still applies.",
  };
}

export function ProjectSimulator() {
  const [activeTab, setActiveTab] = useState<SimulatorTab>("cybershield");

  // MobileCyberShield simulation state
  const [selectedPresetId, setSelectedPresetId] = useState(mobileShieldSamples[0].id);
  const [shieldText, setShieldText] = useState(mobileShieldSamples[0].payload);
  const [shieldRan, setShieldRan] = useState(true);

  const shieldResult = useMemo(() => analyzeSafeSample(shieldText), [shieldText]);

  // Smart Electrical Fault Localization state
  const [elecPresetId, setElecPresetId] = useState(electricalZonePresets[0].id);
  const [r1Current, setR1Current] = useState(electricalZonePresets[0].room1CurrentA);
  const [r1Temp, setR1Temp] = useState(electricalZonePresets[0].room1TempC);
  const [r2Current, setR2Current] = useState(electricalZonePresets[0].room2CurrentA);
  const [r2Temp, setR2Temp] = useState(electricalZonePresets[0].room2TempC);

  const CURRENT_LIMIT = 2.5;
  const TEMP_LIMIT = 45.0;
  const r1Fault = r1Current > CURRENT_LIMIT || r1Temp > TEMP_LIMIT;
  const r2Fault = r2Current > CURRENT_LIMIT || r2Temp > TEMP_LIMIT;

  // SHADOW conceptual flow state
  const [shadowProfileIdx, setShadowProfileIdx] = useState(0);
  const [shadowCmdIdx, setShadowCmdIdx] = useState(0);
  const [shadowStepReveal, setShadowStepReveal] = useState(5);

  const activeShadowProfile = shadowVoiceProfiles[shadowProfileIdx] ?? shadowVoiceProfiles[0];
  const activeShadowCmd = shadowVoiceCommands[shadowCmdIdx] ?? shadowVoiceCommands[0];

  const applyElectricalPreset = (id: string) => {
    const found = electricalZonePresets.find((p) => p.id === id);
    if (!found) return;
    setElecPresetId(found.id);
    setR1Current(found.room1CurrentA);
    setR1Temp(found.room1TempC);
    setR2Current(found.room2CurrentA);
    setR2Temp(found.room2TempC);
  };

  return (
    <section
      id="simulator"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            tone="light"
            kicker="Interactive Project Demonstrations"
            title="PROJECT SIMULATOR"
            subtitle="Explore simplified, step-by-step concept simulations using predefined safe inputs and fictional telemetry values."
          />

          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/35 bg-[#F3EDFF] px-4 py-2 type-micro text-[#32145F]">
              <Info className="h-3.5 w-3.5 text-[#8055D9]" />
              Simulated Data · Non-Production Demo
            </span>
          </Reveal>
        </div>

        {/* Project Tab Switcher */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {[
            { id: "cybershield" as const, label: "01 · MobileCyberShield", icon: ShieldAlert },
            { id: "electrical" as const, label: "02 · Electrical Fault IoT", icon: Activity },
            { id: "shadow" as const, label: "03 · SHADOW Voice Flow", icon: Mic },
          ].map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-all cursor-pointer min-h-[44px] ${
                  active
                    ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                    : "bg-[#F3EDFF] text-[#32145F]/85 border-[#8055D9]/25 hover:border-[#8055D9]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Simulator Canvas */}
        <div className="mt-8 rounded-3xl border border-[#8055D9]/25 bg-[#F3EDFF] p-6 sm:p-9 shadow-[0_24px_65px_rgba(50,20,95,0.08)]">
          <AnimatePresence mode="wait">
            {activeTab === "cybershield" && (
              <motion.div
                key="sim-cybershield"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16, ease: GRAND_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <span className="type-micro text-[#8055D9]">
                      Mobile Security Concept Walkthrough
                    </span>
                    <h3 className="font-serif text-3xl text-[#32145F] mt-1">
                      Safe SMS &amp; URL Triage Simulator
                    </h3>
                    <p className="mt-2 text-sm text-[#32145F]/80">
                      Select a safe sample scenario or test a harmless custom URL string to observe
                      step-by-step heuristic inspection.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {mobileShieldSamples.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          setSelectedPresetId(sample.id);
                          setShieldText(sample.payload);
                          setShieldRan(true);
                        }}
                        className={`px-3.5 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                          selectedPresetId === sample.id && shieldText === sample.payload
                            ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                            : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                        }`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor="shield-sim-input"
                      className="type-micro text-[#8055D9] block mb-2"
                    >
                      Simulated Input Message / URL
                    </label>
                    <textarea
                      id="shield-sim-input"
                      rows={3}
                      maxLength={280}
                      value={shieldText}
                      onChange={(e) => {
                        setShieldText(e.target.value);
                        setShieldRan(false);
                      }}
                      className="w-full rounded-2xl border border-[#8055D9]/30 bg-[#FFFFFF] p-4 text-sm text-[#32145F] focus:outline-none focus:border-[#8055D9]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShieldRan(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#32145F] text-[#FFFFFF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[42px]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Run Heuristic Inspection
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPresetId(mobileShieldSamples[0].id);
                        setShieldText(mobileShieldSamples[0].payload);
                        setShieldRan(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#32145F] hover:border-[#8055D9] transition-colors cursor-pointer min-h-[42px]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#8055D9]/15 pb-4">
                    <div>
                      <span className="type-micro text-[#8055D9]">Simulated Disposition</span>
                      <h4 className="font-serif text-2xl text-[#32145F] mt-0.5">
                        {shieldRan ? shieldResult.disposition : "Click Inspect to Run"}
                      </h4>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 type-micro border ${
                        shieldResult.flagCount > 0
                          ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                          : "bg-[#F3EDFF] text-[#32145F] border-[#8055D9]/30"
                      }`}
                    >
                      {shieldResult.flagCount > 0 ? (
                        <ShieldAlert className="h-3.5 w-3.5 text-[#D7C3FF]" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5 text-[#8055D9]" />
                      )}
                      {shieldResult.flagCount} Heuristic Cues
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {shieldResult.steps.map((step) => (
                      <div
                        key={step.stage}
                        className={`rounded-xl border p-3.5 text-xs ${
                          step.flagged
                            ? "border-[#8055D9] bg-[#F3EDFF]"
                            : "border-[#8055D9]/15 bg-[#FFFFFF]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-[#32145F]">
                          <span>{step.stage}</span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8055D9]">
                            {step.flagged ? "Flagged Cue" : "Nominal"}
                          </span>
                        </div>
                        <p className="mt-1 text-[#32145F]/80 leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#32145F]/75 border-t border-[#8055D9]/15 pt-3">
                    {shieldResult.advice}
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "electrical" && (
              <motion.div
                key="sim-electrical"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16, ease: GRAND_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <span className="type-micro text-[#8055D9]">
                      ESP32 Dual-Zone Concept Model
                    </span>
                    <h3 className="font-serif text-3xl text-[#32145F] mt-1">
                      Building Telemetry &amp; Fault Localization
                    </h3>
                    <p className="mt-2 text-sm text-[#32145F]/80">
                      Trigger predefined scenarios or adjust fictional INA219 current and DS18B20
                      thermal sensors per room to observe local 20×4 I2C LCD isolation logic.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {electricalZonePresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyElectricalPreset(preset.id)}
                        className={`px-3.5 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                          elecPresetId === preset.id
                            ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                            : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#8055D9]/20 p-4 space-y-3">
                      <span className="type-micro text-[#8055D9]">Room 1 · INA219 &amp; DS18B20</span>
                      <div>
                        <div className="flex justify-between text-xs font-medium">
                          <span>Current Draw</span>
                          <span className="font-mono">{r1Current.toFixed(2)} A</span>
                        </div>
                        <input
                          type="range"
                          min="0.4"
                          max="4.2"
                          step="0.05"
                          value={r1Current}
                          aria-label="Room 1 simulated current in amperes"
                          onChange={(e) => setR1Current(parseFloat(e.target.value))}
                          className="w-full accent-[#8055D9] mt-1"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-medium">
                          <span>Temperature</span>
                          <span className="font-mono">{r1Temp.toFixed(1)} °C</span>
                        </div>
                        <input
                          type="range"
                          min="24"
                          max="62"
                          step="0.5"
                          value={r1Temp}
                          aria-label="Room 1 simulated temperature in Celsius"
                          onChange={(e) => setR1Temp(parseFloat(e.target.value))}
                          className="w-full accent-[#8055D9] mt-1"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#8055D9]/20 p-4 space-y-3">
                      <span className="type-micro text-[#8055D9]">Room 2 · INA219 &amp; DS18B20</span>
                      <div>
                        <div className="flex justify-between text-xs font-medium">
                          <span>Current Draw</span>
                          <span className="font-mono">{r2Current.toFixed(2)} A</span>
                        </div>
                        <input
                          type="range"
                          min="0.4"
                          max="4.2"
                          step="0.05"
                          value={r2Current}
                          aria-label="Room 2 simulated current in amperes"
                          onChange={(e) => setR2Current(parseFloat(e.target.value))}
                          className="w-full accent-[#8055D9] mt-1"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-medium">
                          <span>Temperature</span>
                          <span className="font-mono">{r2Temp.toFixed(1)} °C</span>
                        </div>
                        <input
                          type="range"
                          min="24"
                          max="62"
                          step="0.5"
                          value={r2Temp}
                          aria-label="Room 2 simulated temperature in Celsius"
                          onChange={(e) => setR2Temp(parseFloat(e.target.value))}
                          className="w-full accent-[#8055D9] mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  {/* Simulated 20x4 I2C LCD Replica */}
                  <div className="rounded-2xl border border-[#D7C3FF]/30 bg-[#210A42] p-5 text-[#FFFFFF]">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#D7C3FF] mb-3">
                      <span>20×4 I2C LCD PREVIEW (ADDR 0x27)</span>
                      <span>SIMULATED OUTPUT</span>
                    </div>
                    <div className="rounded-xl border border-[#D7C3FF]/30 bg-[#170630] p-4 font-mono text-xs sm:text-sm space-y-1 text-[#F3EDFF]">
                      <p>SMART FAULT MONITOR</p>
                      <p>
                        R1: {r1Current.toFixed(2)}A {r1Temp.toFixed(1)}C [
                        {r1Fault ? "FAULT!" : "NORMAL"}]
                      </p>
                      <p>
                        R2: {r2Current.toFixed(2)}A {r2Temp.toFixed(1)}C [
                        {r2Fault ? "FAULT!" : "NORMAL"}]
                      </p>
                      <p>
                        BUZZER: {r1Fault || r2Fault ? "ALERT ACTIVE" : "STANDBY OK"}
                      </p>
                    </div>
                  </div>

                  {/* Diagnostic Decision Flow */}
                  <div className="rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-5 space-y-2.5 text-xs">
                    <div className="font-semibold text-[#32145F]">
                      ESP32 Diagnostic Cycle Evaluation (Thresholds: 2.50 A / 45.0 °C)
                    </div>
                    <p className="text-[#32145F]/80">
                      1. Polls INA219 channels (0x40 &amp; 0x41) over I2C and DS18B20 probes over
                      1-Wire bus.
                    </p>
                    <p className="text-[#32145F]/80">
                      2. Evaluates sustained breach against threshold: Room 1 is{" "}
                      <strong>{r1Fault ? "FAULTED" : "NOMINAL"}</strong>, Room 2 is{" "}
                      <strong>{r2Fault ? "FAULTED" : "NOMINAL"}</strong>.
                    </p>
                    <p className="text-[#32145F]/80">
                      3. Pinpoints faulty zone on local LCD &amp; conceptual building dashboard
                      without blind global shutdown guesswork.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "shadow" && (
              <motion.div
                key="sim-shadow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16, ease: GRAND_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <span className="type-micro text-[#8055D9]">
                      ESP32-S3 Interactive Prototype Flow
                    </span>
                    <h3 className="font-serif text-3xl text-[#32145F] mt-1">
                      SHADOW Voice Activation Flow Simulator
                    </h3>
                    <p className="mt-2 text-sm text-[#32145F]/80">
                      Choose one of 5 user profile configurations and trigger a conceptual voice
                      command to trace audio capture, TFT display update, and speaker output.
                    </p>
                  </div>

                  <div>
                    <span className="type-micro text-[#8055D9] block mb-2">
                      Active Hardware Profile (1–5)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {shadowVoiceProfiles.map((prof, idx) => (
                        <button
                          key={prof.id}
                          type="button"
                          onClick={() => setShadowProfileIdx(idx)}
                          className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                            shadowProfileIdx === idx
                              ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                              : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25"
                          }`}
                        >
                          {prof.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="type-micro text-[#8055D9] block mb-2">
                      Spoken Wake Command Scenario
                    </span>
                    <div className="space-y-2">
                      {shadowVoiceCommands.map((cmd, idx) => (
                        <button
                          key={cmd.id}
                          type="button"
                          onClick={() => {
                            setShadowCmdIdx(idx);
                            setShadowStepReveal(cmd.pipelineSteps.length);
                          }}
                          className={`w-full text-left rounded-xl border px-4 py-3 text-xs transition-all cursor-pointer flex items-center justify-between ${
                            shadowCmdIdx === idx
                              ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F]"
                              : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25 hover:border-[#8055D9]"
                          }`}
                        >
                          <span className="font-medium">&ldquo;{cmd.phrase}&rdquo;</span>
                          <Cpu className="h-3.5 w-3.5 opacity-80" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  {/* Conceptual TFT Screen Visualization */}
                  <div className="rounded-2xl border border-[#D7C3FF]/30 bg-[#1B0737] p-6 text-[#FFFFFF] flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative h-28 w-28 shrink-0 rounded-full border-2 border-[#D7C3FF] flex items-center justify-center bg-[#090212] shadow-[0_0_32px_rgba(128,85,217,0.45)]">
                      <div className="h-16 w-16 rounded-full border border-dashed border-[#8055D9] flex items-center justify-center animate-[spin_10s_linear_infinite]">
                        <div className="h-6 w-6 rounded-full bg-[#D7C3FF]" />
                      </div>
                    </div>
                    <div className="space-y-1.5 text-center sm:text-left">
                      <span className="type-micro text-[#D7C3FF]">
                        {activeShadowProfile.name} · TFT Display
                      </span>
                      <div className="font-mono text-xs text-[#FFFFFF]">
                        {activeShadowCmd.tftStateLabel}
                      </div>
                      <p className="text-xs text-[#F3EDFF]/85 leading-relaxed flex items-start gap-2">
                        <Volume2 className="h-4 w-4 text-[#D7C3FF] shrink-0 mt-0.5" />
                        <span>&ldquo;{activeShadowCmd.audioResponse}&rdquo;</span>
                      </p>
                    </div>
                  </div>

                  {/* Step-by-Step Hardware Pipeline */}
                  <div className="rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-5 space-y-2">
                    <span className="type-micro text-[#8055D9]">
                      Simulated ESP32-S3 Execution Pipeline
                    </span>
                    {activeShadowCmd.pipelineSteps
                      .slice(0, shadowStepReveal)
                      .map((step, i) => (
                        <div
                          key={step}
                          className="flex items-start gap-2.5 text-xs text-[#32145F]/85 pt-1"
                        >
                          <span className="font-mono text-[#8055D9] font-semibold">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
