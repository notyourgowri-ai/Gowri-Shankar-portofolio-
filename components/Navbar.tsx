"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Command,
  ArrowUpRight,
  ChevronDown,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import {
  GROUPED_NAV_MENUS,
  MAIN_NAV_ITEMS,
  type NavGroupMenu,
  type PrimaryNavItem,
} from "@/data/navigation";
import { usePortfolioTheme } from "./ThemeProvider";
import { GRAND_EASE } from "./MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { theme, toggleTheme } = usePortfolioTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<NavGroupMenu["id"] | null>(null);
  const navWrapperRef = useRef<HTMLDivElement>(null);

  const isLight = theme === "light";

  useEffect(() => {
    setOpenDropdown(null);
    if (pathname.startsWith("/explore")) {
      setActiveId("explore");
      return;
    }
    if (pathname.startsWith("/journey")) {
      setActiveId("journey");
      return;
    }
    if (pathname.startsWith("/community")) {
      setActiveId("community");
      return;
    }
    if (pathname.startsWith("/projects")) {
      setActiveId("projects");
      return;
    }
    if (pathname.startsWith("/about")) {
      setActiveId("about");
      return;
    }
    if (pathname.startsWith("/contact")) {
      setActiveId("contact");
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const offsets = MAIN_NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Number.POSITIVE_INFINITY };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 150) };
      });
      const closest = offsets.reduce((best, curr) => (curr.top < best.top ? curr : best));
      if (closest.top !== Number.POSITIVE_INFINITY) {
        setActiveId(closest.id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (navWrapperRef.current && !navWrapperRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    return acquireBodyScrollLock();
  }, [mobileOpen]);

  const handleMainNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: PrimaryNavItem
  ) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (pathname === "/") {
      const target = document.getElementById(item.id);
      if (target) {
        e.preventDefault();
        setActiveId(item.id);
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    }
  };

  return (
    <>
      <header
        ref={navWrapperRef}
        className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-6xl pointer-events-none"
      >
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto relative mx-auto flex items-center justify-between gap-2 rounded-full px-3.5 sm:px-5 py-2 glass-nav transition-all duration-500 ${
            scrolled ? "shadow-[0_22px_65px_rgba(25,8,55,0.38)]" : ""
          }`}
        >
          {/* Monogram */}
          <Link
            href="/"
            onClick={(e) => handleMainNavClick(e, MAIN_NAV_ITEMS[0])}
            className="flex items-center gap-2.5 min-h-[40px] pr-1 group shrink-0"
            aria-label="S. Gowri Shankar Home"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border font-serif text-sm font-semibold tracking-wider transition-colors ${
                isLight
                  ? "border-[#8055D9] bg-[#F3EDFF] text-[#32145F]"
                  : "border-[#D7C3FF]/70 bg-[#32145F] text-[#FFFFFF] group-hover:border-[#FFFFFF]"
              }`}
            >
              {profile.monogram}
            </span>
            <span
              className={`hidden sm:inline lg:hidden xl:inline font-serif text-sm tracking-[0.14em] uppercase transition-colors ${
                isLight
                  ? "text-[#32145F] group-hover:text-[#8055D9]"
                  : "text-[#FFFFFF] group-hover:text-[#D7C3FF]"
              }`}
            >
              Gowri Shankar
            </span>
          </Link>

          {/* Desktop Primary + Grouped Dropdown Links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {MAIN_NAV_ITEMS.slice(0, 4).map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={item.href}
                    onClick={(e) => handleMainNavClick(e, item)}
                    className={`relative px-2 xl:px-3 py-2 text-[12px] tracking-[0.06em] transition-colors inline-flex items-center min-h-[40px] ${
                      isLight
                        ? isActive
                          ? "text-[#32145F] font-semibold"
                          : "text-[#32145F]/75 hover:text-[#32145F]"
                        : isActive
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#D7C3FF]/85 hover:text-[#FFFFFF]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className={`absolute left-2.5 right-2.5 bottom-1.5 h-[1.5px] ${
                          isLight ? "bg-[#8055D9]" : "bg-[#FFFFFF]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}

            {/* Grouped Secondary Dropdown Menus: Explore, Journey, Community */}
            {GROUPED_NAV_MENUS.map((group) => {
              const isOpen = openDropdown === group.id;
              const isActive = activeId === group.id;
              return (
                <li key={group.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === group.id ? null : group.id))
                    }
                    className={`relative px-2 xl:px-3 py-2 text-[12px] tracking-[0.06em] transition-colors inline-flex items-center gap-1 min-h-[40px] cursor-pointer ${
                      isLight
                        ? isActive || isOpen
                          ? "text-[#32145F] font-semibold"
                          : "text-[#32145F]/75 hover:text-[#32145F]"
                        : isActive || isOpen
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#D7C3FF]/85 hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className={`absolute left-2.5 right-2.5 bottom-1.5 h-[1.5px] ${
                          isLight ? "bg-[#8055D9]" : "bg-[#FFFFFF]"
                        }`}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: GRAND_EASE }}
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-2xl border border-[#8055D9]/30 bg-[#FFFFFF] text-[#32145F] p-2.5 shadow-[0_24px_65px_rgba(25,8,55,0.28)]"
                      >
                        <div className="px-3 py-1.5 border-b border-[#8055D9]/15 mb-1.5 flex items-center justify-between">
                          <span className="type-micro text-[#8055D9]">{group.label} Hub</span>
                          <Link
                            href={group.basePath}
                            onClick={() => setOpenDropdown(null)}
                            className="text-[11px] font-medium text-[#32145F] hover:text-[#8055D9]"
                          >
                            View All →
                          </Link>
                        </div>
                        <ul className="space-y-0.5">
                          {group.items.map((linkItem) => (
                            <li key={linkItem.id}>
                              <Link
                                href={linkItem.href}
                                onClick={() => setOpenDropdown(null)}
                                className="block rounded-xl px-3 py-2 hover:bg-[#F3EDFF] transition-colors"
                              >
                                <span className="block text-xs font-semibold text-[#32145F]">
                                  {linkItem.label}
                                </span>
                                <span className="block text-[11px] text-[#32145F]/70 leading-snug mt-0.5">
                                  {linkItem.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}

            {MAIN_NAV_ITEMS.slice(4).map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={item.href}
                    onClick={(e) => handleMainNavClick(e, item)}
                    className={`relative px-2 xl:px-3 py-2 text-[12px] tracking-[0.06em] transition-colors inline-flex items-center min-h-[40px] ${
                      isLight
                        ? isActive
                          ? "text-[#32145F] font-semibold"
                          : "text-[#32145F]/75 hover:text-[#32145F]"
                        : isActive
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#D7C3FF]/85 hover:text-[#FFFFFF]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className={`absolute left-2.5 right-2.5 bottom-1.5 h-[1.5px] ${
                          isLight ? "bg-[#8055D9]" : "bg-[#FFFFFF]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Utilities: Terminal Launcher, Cmd+K, Theme Toggle, Mobile Trigger */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                window.dispatchEvent(new Event("gs:open-terminal"));
              }}
              aria-label="Open interactive portfolio terminal"
              title="Launch Interactive Terminal (Ctrl+`)"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border h-9 px-2.5 sm:px-3 text-[11px] font-mono transition-colors cursor-pointer ${
                isLight
                  ? "border-[#8055D9]/35 bg-[#F3EDFF] text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF]"
                  : "border-[#D7C3FF]/35 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span className="hidden xl:inline font-sans uppercase tracking-[0.12em]">CLI</span>
            </button>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("gs:open-command"))}
              aria-label="Open quick command menu (Ctrl+K)"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] tracking-[0.12em] transition-colors cursor-pointer min-h-[38px] ${
                isLight
                  ? "border-[#8055D9]/30 bg-[#F3EDFF] text-[#32145F] hover:border-[#8055D9]"
                  : "border-[#D7C3FF]/35 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF]/20"
              }`}
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isLight ? "Switch to Deep Purple dark mode" : "Switch to Soft Lavender light mode"
              }
              className={`flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full border transition-colors cursor-pointer ${
                isLight
                  ? "border-[#8055D9]/35 bg-[#F3EDFF] text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF]"
                  : "border-[#D7C3FF]/40 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F]"
              }`}
            >
              {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden flex items-center justify-center h-10 w-10 rounded-full border transition-colors cursor-pointer ${
                isLight
                  ? "border-[#8055D9]/35 bg-[#F3EDFF] text-[#32145F]"
                  : "border-[#D7C3FF]/40 bg-[#FFFFFF]/10 text-[#FFFFFF]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Drawer with Grouped Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: GRAND_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#32145F]/98 backdrop-blur-2xl px-6 py-6 sm:px-10 overflow-y-auto text-[#FFFFFF]"
          >
            <div className="flex items-center justify-between border-b border-[#D7C3FF]/25 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C3FF] font-serif text-sm font-semibold text-[#FFFFFF]">
                  {profile.monogram}
                </span>
                <span className="type-kicker text-[#D7C3FF]">Portfolio Navigation</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(new Event("gs:open-terminal"));
                  }}
                  aria-label="Launch interactive terminal"
                  className="flex items-center justify-center gap-1 h-11 px-3.5 rounded-full border border-[#D7C3FF]/35 text-xs uppercase tracking-[0.14em] text-[#FFFFFF]"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  CLI
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(new Event("gs:open-command"));
                  }}
                  aria-label="Open command menu"
                  className="flex items-center justify-center h-11 px-3.5 rounded-full border border-[#D7C3FF]/35 text-xs uppercase tracking-[0.14em] text-[#FFFFFF]"
                >
                  ⌘K
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex items-center justify-center h-11 w-11 rounded-full border border-[#D7C3FF]/40 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="my-6 space-y-6">
              <div>
                <span className="type-micro text-[#D7C3FF] block mb-2">Main</span>
                <ul className="grid grid-cols-2 gap-2">
                  {MAIN_NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={(e) => handleMainNavClick(e, item)}
                          className={`flex items-baseline gap-2.5 rounded-2xl border px-3.5 py-2.5 ${
                            isActive
                              ? "border-[#FFFFFF] bg-[#FFFFFF]/15 text-[#FFFFFF]"
                              : "border-[#D7C3FF]/20 text-[#F3EDFF]/90"
                          }`}
                        >
                          <span className="font-mono text-[10px] text-[#D7C3FF]">
                            {item.number}
                          </span>
                          <span className="font-serif text-xl">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {GROUPED_NAV_MENUS.map((group) => (
                <div key={group.id}>
                  <span className="type-micro text-[#D7C3FF] block mb-2">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((linkItem) => (
                      <Link
                        key={linkItem.id}
                        href={linkItem.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-full border border-[#D7C3FF]/25 bg-[#FFFFFF]/8 px-3.5 py-2 text-xs text-[#F3EDFF]"
                      >
                        {linkItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#D7C3FF]/25 pt-5">
              <a
                href={profile.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[46px] rounded-full border border-[#D7C3FF]/40 bg-[#FFFFFF]/10 text-xs uppercase tracking-[0.18em] text-[#FFFFFF]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.18em] text-[#32145F]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
