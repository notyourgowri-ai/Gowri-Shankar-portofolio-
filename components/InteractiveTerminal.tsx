"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Sparkles, Terminal, Trash2 } from "lucide-react";
import { profile } from "@/data/profile";
import { skillsList } from "@/data/skills";
import { projects } from "@/data/projects";
import { experimentCategories, techExperiments } from "@/data/upgradeExplore";
import { futureRoadmapPhases } from "@/data/upgradeJourney";

interface TerminalLine {
  id: string;
  kind: "command" | "output" | "accent" | "error" | "hint";
  text: string;
  linkUrl?: string;
  linkLabel?: string;
}

interface CommandMeta {
  name: string;
  summary: string;
  hidden?: boolean;
}

const PREDEFINED_COMMANDS: CommandMeta[] = [
  { name: "help", summary: "List available portfolio CLI commands" },
  { name: "about", summary: "Identity, approach & academic background" },
  { name: "skills", summary: "Confirmed languages, knowledge & tools" },
  { name: "projects", summary: "Verified concepts & hardware prototype" },
  { name: "education", summary: "School & B.Tech Cyber Security track" },
  { name: "roadmap", summary: "Current learning & exploration roadmap" },
  { name: "experiments", summary: "6 technical experiment tracks" },
  { name: "contact", summary: "Email, Mobile, WhatsApp & inquiry details" },
  { name: "social", summary: "Verified GitHub & LinkedIn URLs" },
  { name: "date", summary: "Print current local date & time" },
  { name: "clear", summary: "Clear terminal session output" },
  { name: "whoami", summary: "Easter egg identity check", hidden: true },
  { name: "secrets", summary: "Reveal curated portfolio Easter egg guide", hidden: true },
  { name: "sudo", summary: "Permission boundary response", hidden: true },
];

const INTERNAL_ROUTE_SHORTCUTS: Record<string, { label: string; href: string }> = {
  about: { label: "About Section", href: "/about" },
  projects: { label: "Projects Archive", href: "/projects" },
  contact: { label: "Contact Section", href: "/contact" },
  "tech-lab": { label: "Tech Lab", href: "/#tech-lab" },
  simulator: { label: "Project Simulator", href: "/explore#simulator" },
  experiments: { label: "Technical Experiments", href: "/explore#experiments" },
  radar: { label: "Technology Radar", href: "/explore#radar" },
  graph: { label: "Knowledge Graph", href: "/explore#graph" },
  mystery: { label: "Project Mystery", href: "/explore#mystery" },
  "problem-solving": { label: "Problem Solving", href: "/journey#problem-solving" },
  "behind-build": { label: "Behind the Build", href: "/journey#behind-build" },
  debugging: { label: "Debugging Stories", href: "/journey#debugging" },
  ideas: { label: "Ideas Laboratory", href: "/journey#ideas" },
  roadmap: { label: "Future Roadmap", href: "/journey#roadmap" },
  changelog: { label: "Portfolio Changelog", href: "/journey#changelog" },
  voting: { label: "Project Voting", href: "/community#voting" },
  guestbook: { label: "Digital Guestbook", href: "/community#guestbook" },
};

const INITIAL_LINES: TerminalLine[] = [
  {
    id: "boot-1",
    kind: "accent",
    text: "S. GOWRI SHANKAR · PORTFOLIO EXPLORATION SHELL v2.2",
  },
  {
    id: "boot-2",
    kind: "output",
    text: "Safe read-only command environment — OS commands disabled. Type 'help' or click a command below.",
  },
];

export function InteractiveTerminal({
  compact = false,
  onNavigateClose,
}: {
  compact?: boolean;
  onNavigateClose?: () => void;
}) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const suggestions = useMemo(() => {
    const q = input.trim().toLowerCase();
    const visibleCmds = PREDEFINED_COMMANDS.filter((c) => !c.hidden);
    if (!q) return visibleCmds.slice(0, 7);

    const routeCmds: CommandMeta[] = Object.entries(INTERNAL_ROUTE_SHORTCUTS).map(
      ([key, meta]) => ({
        name: `open ${key}`,
        summary: `Navigate to ${meta.label}`,
      })
    );

    const primaryMatches = visibleCmds.filter(
      (c) => c.name.startsWith(q) || c.summary.toLowerCase().includes(q)
    );
    const routeMatches = routeCmds.filter((r) => {
      const targetName = r.name.replace(/^open\s+/, "");
      return (
        r.name.startsWith(q) ||
        targetName.startsWith(q) ||
        r.summary.toLowerCase().includes(q)
      );
    });
    return [...primaryMatches, ...routeMatches].slice(0, 8);
  }, [input]);

  const appendBatch = useCallback((entries: Omit<TerminalLine, "id">[]) => {
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setLines((prev) => [
      ...prev,
      ...entries.map((item, i) => ({ ...item, id: `${stamp}-${i}` })),
    ]);
  }, []);

  const navigateSafely = useCallback(
    (href: string) => {
      onNavigateClose?.();
      router.push(href);
    },
    [onNavigateClose, router]
  );

  const runCommand = useCallback(
    (rawInput: string) => {
      const cleaned = rawInput.trim();
      if (!cleaned) return;

      const lower = cleaned.toLowerCase();
      const [cmd, arg] = lower.split(/\s+/, 2);

      if (cmd === "clear") {
        setLines(INITIAL_LINES);
        setHistory((h) => [cleaned, ...h.slice(0, 29)]);
        setHistoryIdx(-1);
        setInput("");
        return;
      }

      const nextOut: Omit<TerminalLine, "id">[] = [
        { kind: "command", text: `gowri@portfolio:~$ ${cleaned}` },
      ];

      switch (cmd) {
        case "help": {
          nextOut.push({
            kind: "accent",
            text: "Available Verified Commands:",
          });
          PREDEFINED_COMMANDS.filter((c) => !c.hidden).forEach((c) => {
            nextOut.push({
              kind: "output",
              text: `  ${c.name.padEnd(13, " ")} — ${c.summary}`,
            });
          });
          nextOut.push({
            kind: "hint",
            text: "Tip: Use ArrowUp/ArrowDown for history, Tab for autocomplete, or run 'open <simulator|radar|graph|mystery|voting|guestbook>'.",
          });
          break;
        }
        case "about": {
          nextOut.push(
            {
              kind: "accent",
              text: `${profile.fullName} — ${profile.identity}`,
            },
            { kind: "output", text: profile.heroIntro },
            {
              kind: "hint",
              text: "Education Path: Velammal Bodhi Campus (Kumbakonam) -> Karunya Institute of Technology.",
            }
          );
          break;
        }
        case "skills": {
          nextOut.push({
            kind: "accent",
            text: "Confirmed Skills (no unverified ratings or additions):",
          });
          const groups = [
            {
              label: "Programming",
              items: skillsList.filter((s) => s.category === "programming").map((s) => s.name),
            },
            {
              label: "Knowledge",
              items: skillsList.filter((s) => s.category === "knowledge").map((s) => s.name),
            },
            {
              label: "Tools",
              items: skillsList.filter((s) => s.category === "tools").map((s) => s.name),
            },
          ];
          groups.forEach((g) => {
            nextOut.push({
              kind: "output",
              text: `  [${g.label}] ${g.items.join(" · ")}`,
            });
          });
          break;
        }
        case "projects": {
          nextOut.push({
            kind: "accent",
            text: `Documented Builds (${projects.length} verified entries):`,
          });
          projects.forEach((p) => {
            nextOut.push({
              kind: "output",
              text: `  [${p.index}] ${p.title} (${p.status}) — ${p.shortDescription}`,
              linkLabel: `View ${p.title}`,
              linkUrl: `/projects/${p.slug}`,
            });
          });
          break;
        }
        case "education": {
          profile.education.forEach((ed) => {
            nextOut.push(
              {
                kind: "accent",
                text: `${ed.institution} — ${ed.level}`,
              },
              {
                kind: "output",
                text: `  Degree: ${ed.degree} | Location: ${ed.location}`,
              }
            );
          });
          break;
        }
        case "roadmap": {
          nextOut.push({
            kind: "accent",
            text: "Learning & Engineering Roadmap (editable, zero fabricated dates):",
          });
          futureRoadmapPhases.forEach((r) => {
            nextOut.push({
              kind: "output",
              text: `  [${r.phase}] ${r.items[0]}`,
            });
          });
          nextOut.push({
            kind: "hint",
            text: "Explore the complete timeline at /journey#roadmap.",
            linkLabel: "Open Roadmap",
            linkUrl: "/journey#roadmap",
          });
          break;
        }
        case "experiments": {
          nextOut.push({
            kind: "accent",
            text: `Tech Experiments across ${experimentCategories.length} categories:`,
          });
          techExperiments.forEach((exp) => {
            nextOut.push({
              kind: "output",
              text: `  [${exp.category}] ${exp.title}`,
            });
          });
          nextOut.push({
            kind: "hint",
            text: "Inspect diagrams & snippets cleanly in Technical Experiments.",
            linkLabel: "Open Experiments",
            linkUrl: "/explore#experiments",
          });
          break;
        }
        case "contact": {
          nextOut.push(
            {
              kind: "accent",
              text: "Direct Contact Channels:",
            },
            {
              kind: "output",
              text: `  Email    : ${profile.contact.email}`,
              linkLabel: "Send Email",
              linkUrl: profile.contact.emailHref,
            },
            {
              kind: "output",
              text: `  Mobile   : ${profile.contact.mobileDisplay}`,
              linkLabel: "Call Mobile",
              linkUrl: profile.contact.mobileHref,
            },
            {
              kind: "output",
              text: `  WhatsApp : ${profile.contact.whatsappDisplay}`,
              linkLabel: "Open WhatsApp",
              linkUrl: profile.contact.whatsappHref,
            },
            {
              kind: "hint",
              text: "Or submit the portfolio inquiry form.",
              linkLabel: "Open Contact Section",
              linkUrl: "/#contact",
            }
          );
          break;
        }
        case "social": {
          nextOut.push(
            {
              kind: "accent",
              text: "Verified Social Channels:",
            },
            {
              kind: "output",
              text: `  GitHub   : ${profile.links.github.url}`,
              linkLabel: "Open GitHub",
              linkUrl: profile.links.github.url,
            },
            {
              kind: "output",
              text: `  LinkedIn : ${profile.links.linkedin.url}`,
              linkLabel: "Open LinkedIn",
              linkUrl: profile.links.linkedin.url,
            }
          );
          break;
        }
        case "date": {
          nextOut.push({
            kind: "output",
            text: `Local System Timestamp: ${new Date().toLocaleString()}`,
          });
          break;
        }
        case "open": {
          const target = arg ? INTERNAL_ROUTE_SHORTCUTS[arg] : undefined;
          if (!target) {
            nextOut.push({
              kind: "error",
              text: `Unknown route target. Try: open ${Object.keys(INTERNAL_ROUTE_SHORTCUTS).join(" | ")}`,
            });
          } else {
            nextOut.push({
              kind: "hint",
              text: `Navigating to ${target.label} (${target.href})...`,
            });
            navTimerRef.current = window.setTimeout(() => navigateSafely(target.href), 180);
          }
          break;
        }
        // Subtle Easter egg commands (non-intrusive)
        case "whoami": {
          nextOut.push({
            kind: "hint",
            text: "visitor@digital-exploration-system — Guest explorer inspecting S. Gowri Shankar's portfolio.",
          });
          break;
        }
        case "sudo": {
          nextOut.push({
            kind: "error",
            text: "Permission denied: Defensive portfolio enforces least-privilege mode. Try 'secrets' instead!",
          });
          break;
        }
        case "secrets":
        case "easteregg": {
          nextOut.push(
            {
              kind: "accent",
              text: "Hidden Discoveries Inside This Portfolio (Optional Curiosities):",
            },
            {
              kind: "output",
              text: "  1. Hero 3D Globe: Click all 6 nodes (or Shift-click 'DIGITAL EXPLORATION SYSTEM') to reveal signal sync whisper.",
            },
            {
              kind: "output",
              text: "  2. Terminal Shell: You discovered 'secrets', 'whoami', and 'sudo' safe commands.",
            },
            {
              kind: "output",
              text: "  3. Footer Craft Mark: Look for the tiny glyph beside the portfolio footer line to decode a cyber-hygiene note.",
            }
          );
          break;
        }
        default: {
          nextOut.push({
            kind: "error",
            text: `Unrecognized command '${cleaned}'. Only predefined portfolio commands are supported. Type 'help' or pick a command suggestion below.`,
          });
        }
      }

      appendBatch(nextOut);
      setHistory((h) => [cleaned, ...h.slice(0, 29)]);
      setHistoryIdx(-1);
      setInput("");
    },
    [appendBatch, navigateSafely]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? "");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0].name);
      }
    }
  };

  return (
    <div
      className="rounded-3xl border border-[#D7C3FF]/30 bg-[#210A42] text-[#FFFFFF] shadow-[0_28px_80px_rgba(18,5,45,0.48)] overflow-hidden"
      onClick={() => {
        if (!window.getSelection()?.toString()) {
          inputRef.current?.focus();
        }
      }}
    >
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7C3FF]/20 bg-[#2A0E53] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D7C3FF]/65" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8055D9]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/85" />
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#D7C3FF]">
            <Terminal className="h-3.5 w-3.5 text-[#FFFFFF]" />
            gowri@portfolio:~ — Interactive Portfolio Shell
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            runCommand("clear");
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer"
        >
          <Trash2 className="h-3 w-3" />
          Clear
        </button>
      </div>

      {/* Output Log Viewport */}
      <div
        ref={viewportRef}
        role="log"
        aria-live="polite"
        aria-label="Interactive Terminal Output"
        className={`overflow-y-auto px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 bg-[#170630] ${
          compact ? "h-[280px] sm:h-[320px]" : "h-[340px] sm:h-[390px]"
        }`}
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={`whitespace-pre-wrap break-words ${
              line.kind === "command"
                ? "text-[#FFFFFF] font-semibold pt-1"
                : line.kind === "accent"
                  ? "text-[#D7C3FF] font-semibold"
                  : line.kind === "error"
                    ? "text-[#F3EDFF] bg-[#8055D9]/25 border-l-2 border-[#D7C3FF] pl-3 py-1 rounded-r-lg"
                    : line.kind === "hint"
                      ? "text-[#D7C3FF]/90 flex flex-wrap items-center gap-2"
                      : "text-[#F3EDFF]/85"
            }`}
          >
            <span>{line.text}</span>
            {line.linkUrl && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (line.linkUrl!.startsWith("http")) {
                    window.open(line.linkUrl, "_blank", "noopener,noreferrer");
                  } else if (
                    line.linkUrl!.startsWith("mailto:") ||
                    line.linkUrl!.startsWith("tel:")
                  ) {
                    window.location.href = line.linkUrl!;
                  } else {
                    navigateSafely(line.linkUrl!);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#D7C3FF]/40 bg-[#FFFFFF]/10 px-2.5 py-0.5 text-[11px] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer ml-1"
              >
                <span>{line.linkLabel}</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Prompt Input & Blinking Cursor */}
      <div className="border-t border-[#D7C3FF]/20 bg-[#1B0737] px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px]">
          <span className="text-[#D7C3FF] shrink-0">gowri@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (help, about, skills, projects, clear...)"
            aria-label="Portfolio terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[#FFFFFF] placeholder:text-[#D7C3FF]/45 focus:outline-none caret-[#D7C3FF]"
          />
          <span
            aria-hidden="true"
            className="h-4 w-2 bg-[#D7C3FF] animate-pulse shrink-0"
          />
          <button
            type="button"
            onClick={() => runCommand(input)}
            className="shrink-0 rounded-full bg-[#8055D9] hover:bg-[#FFFFFF] hover:text-[#32145F] px-3.5 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors cursor-pointer"
          >
            Run
          </button>
        </div>

        {/* Interactive Suggestion Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[10px] font-sans uppercase tracking-[0.18em] text-[#D7C3FF]/75 mr-1">
            <Sparkles className="h-3 w-3" />
            Suggestions:
          </span>
          {suggestions.map((cmd) => (
            <button
              key={cmd.name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd.name);
              }}
              title={cmd.summary}
              className="rounded-full border border-[#D7C3FF]/25 bg-[#FFFFFF]/8 hover:bg-[#FFFFFF] hover:text-[#32145F] px-2.5 py-1 font-mono text-[11px] text-[#F3EDFF] transition-colors cursor-pointer"
            >
              {cmd.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
