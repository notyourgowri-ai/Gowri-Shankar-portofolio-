"use client";

import React, { useCallback, useEffect, useState, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Compass,
  FolderKanban,
  Terminal,
  GraduationCap,
  Send,
  Sun,
  Moon,
  X,
  ArrowRight,
  Cpu,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { GROUPED_NAV_MENUS } from "@/data/navigation";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import { usePortfolioTheme } from "./ThemeProvider";
import { GRAND_EASE } from "./MotionPrimitives";

interface CommandAction {
  id: string;
  label: string;
  group: "Sections" | "Projects" | "Explore & Journey" | "Actions";
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = usePortfolioTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setSelectedIndex(0);
          }
          return !prev;
        });
      } else if (e.key === "Escape") {
        closePalette();
      }
    };

    const onOpenEvent = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("gs:open-command", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("gs:open-command", onOpenEvent);
    };
  }, [closePalette]);

  useEffect(() => {
    if (!open) return;
    return acquireBodyScrollLock();
  }, [open]);

  const navigateSection = (hash: string) => {
    closePalette();
    if (pathname === "/") {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(`/${hash}`);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "sec-home",
        label: "Home & 3D Globe",
        group: "Sections",
        keywords: "home hero globe 3d top",
        icon: <Compass className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#home"),
      },
      {
        id: "sec-about",
        label: "About & Academic Timeline",
        group: "Sections",
        keywords: "about timeline velammal karunya",
        icon: <Compass className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#about"),
      },
      {
        id: "sec-skills",
        label: "Skills & Capabilities",
        group: "Sections",
        keywords: "skills c python sql networking matlab git",
        icon: <Cpu className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#skills"),
      },
      {
        id: "sec-projects",
        label: "3D Project Showcase",
        group: "Sections",
        keywords: "projects mobilecybershield shadow electrical fault",
        icon: <FolderKanban className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#projects"),
      },
      {
        id: "sec-techlab",
        label: "Tech Lab Terminal",
        group: "Sections",
        keywords: "tech lab code c python sql matlab networking",
        icon: <Terminal className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#tech-lab"),
      },
      {
        id: "sec-education",
        label: "Education & Cybersecurity Journey",
        group: "Sections",
        keywords: "education school college karunya velammal journey",
        icon: <GraduationCap className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#education"),
      },
      {
        id: "sec-command",
        label: "Digital Command Centre & Resume",
        group: "Sections",
        keywords: "command centre dashboard resume cv",
        icon: <Compass className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#command-centre"),
      },
      {
        id: "sec-contact",
        label: "Contact & Social Links",
        group: "Sections",
        keywords: "contact form github linkedin",
        icon: <Send className="h-4 w-4 text-[#8055D9]" />,
        run: () => navigateSection("#contact"),
      },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: `Case Study: ${p.title}`,
        group: "Projects" as const,
        keywords: `${p.title} ${p.category} ${p.technologies.join(" ")}`,
        icon: <FolderKanban className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          router.push(`/projects/${p.slug}`);
        },
      })),
      ...GROUPED_NAV_MENUS.flatMap((group) =>
        group.items.map((item) => ({
          id: item.id,
          label: `${group.label}: ${item.label}`,
          group: "Explore & Journey" as const,
          keywords: `${group.label} ${item.label} ${item.keywords}`,
          icon: <Compass className="h-4 w-4 text-[#8055D9]" />,
          run: () => {
            closePalette();
            router.push(item.href);
          },
        }))
      ),
      {
        id: "act-terminal",
        label: "Launch Interactive Portfolio Terminal (Ctrl + `)",
        group: "Actions",
        keywords: "terminal cli shell interactive console",
        icon: <Terminal className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.dispatchEvent(new Event("gs:open-terminal"));
        },
      },
      {
        id: "act-theme",
        label: theme === "dark" ? "Switch to Soft Lavender / Light Mode" : "Switch to Deep Purple Mode",
        group: "Actions",
        keywords: "theme light dark purple lavender appearance toggle",
        icon: theme === "dark" ? <Sun className="h-4 w-4 text-[#8055D9]" /> : <Moon className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "act-github",
        label: "Open GitHub (@notyourgowri-ai)",
        group: "Actions",
        keywords: "github social profile",
        icon: <ArrowRight className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.open(profile.links.github.url, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn Profile",
        group: "Actions",
        keywords: "linkedin social profile",
        icon: <ArrowRight className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.open(profile.links.linkedin.url, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-email",
        label: `Email: ${profile.contact.email}`,
        group: "Actions",
        keywords: "email gmail mail contact direct",
        icon: <Mail className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.location.href = profile.contact.emailHref;
        },
      },
      {
        id: "act-gmail",
        label: `Compose in Gmail (${profile.contact.email})`,
        group: "Actions",
        keywords: "gmail compose webmail message send",
        icon: <Mail className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.open(profile.contact.gmailComposeHref, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-mobile",
        label: `Call Mobile: ${profile.contact.mobileDisplay}`,
        group: "Actions",
        keywords: "mobile phone call number",
        icon: <Phone className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.location.href = profile.contact.mobileHref;
        },
      },
      {
        id: "act-whatsapp",
        label: `WhatsApp: ${profile.contact.whatsappDisplay}`,
        group: "Actions",
        keywords: "whatsapp chat message phone",
        icon: <MessageCircle className="h-4 w-4 text-[#8055D9]" />,
        run: () => {
          closePalette();
          window.open(profile.contact.whatsappHref, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [theme, toggleTheme, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Command Navigation Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: GRAND_EASE }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[65] flex items-start justify-center bg-[#32145F]/82 backdrop-blur-xl px-4 pt-20 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.3, ease: GRAND_EASE }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyNavigation}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#D7C3FF]/40 bg-[#FFFFFF] text-[#32145F] shadow-[0_32px_90px_rgba(20,5,50,0.48)]"
          >
            <div className="flex items-center gap-3 border-b border-[#8055D9]/20 px-5 py-4 bg-[#F3EDFF]">
              <Search className="h-4 w-4 text-[#8055D9] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, project case study, or theme..."
                className="w-full bg-transparent text-sm text-[#32145F] placeholder:text-[#32145F]/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#8055D9]/30 text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-3 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#32145F]/65">
                  No matching navigation entries found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#F3EDFF] text-[#32145F] ring-1 ring-[#8055D9]/40"
                          : "hover:bg-[#F3EDFF]/60 text-[#32145F]/85"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#8055D9]/20">
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <span className="type-micro text-[#8055D9]">{item.group}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#8055D9]/15 bg-[#F3EDFF]/70 px-5 py-2.5 text-[11px] text-[#32145F]/70">
              <span>Arrow keys to select · Enter to navigate</span>
              <span className="font-mono">Ctrl / Cmd + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
