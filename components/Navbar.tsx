"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Sun, Moon, Command, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { usePortfolioTheme } from "./ThemeProvider";
import { GRAND_EASE } from "./MotionPrimitives";

interface NavItem {
  id: string;
  label: string;
  href: string;
  number: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/#home", number: "01" },
  { id: "about", label: "About", href: "/#about", number: "02" },
  { id: "skills", label: "Skills", href: "/#skills", number: "03" },
  { id: "projects", label: "Projects", href: "/#projects", number: "04" },
  { id: "tech-lab", label: "Tech Lab", href: "/#tech-lab", number: "05" },
  { id: "education", label: "Education", href: "/#education", number: "06" },
  { id: "contact", label: "Contact", href: "/#contact", number: "07" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { theme, toggleTheme } = usePortfolioTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLight = theme === "light";

  useEffect(() => {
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
      const offsets = NAV_ITEMS.map((item) => {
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
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setMobileOpen(false);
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
      <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-6xl pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-2 rounded-full px-3.5 sm:px-5 py-2 glass-nav transition-all duration-500 ${
            scrolled ? "shadow-[0_22px_65px_rgba(25,8,55,0.38)]" : ""
          }`}
        >
          {/* Monogram */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="flex items-center gap-2.5 min-h-[40px] pr-1 group"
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
              className={`hidden sm:inline font-serif text-sm tracking-[0.14em] uppercase transition-colors ${
                isLight
                  ? "text-[#32145F] group-hover:text-[#8055D9]"
                  : "text-[#FFFFFF] group-hover:text-[#D7C3FF]"
              }`}
            >
              Gowri Shankar
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`relative px-3 py-2 text-[12px] tracking-[0.06em] transition-colors inline-flex items-center min-h-[40px] ${
                      isLight
                        ? isActive
                          ? "text-[#32145F] font-semibold"
                          : "text-[#32145F]/70 hover:text-[#32145F]"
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
                        className={`absolute left-3 right-3 bottom-1.5 h-[1.5px] ${
                          isLight ? "bg-[#8055D9]" : "bg-[#FFFFFF]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Utilities: Cmd+K, Theme Toggle, Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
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

      {/* Mobile Full-Screen Drawer */}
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
            transition={{ duration: 0.35, ease: GRAND_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#32145F]/98 backdrop-blur-2xl px-6 py-6 sm:px-10 overflow-y-auto text-[#FFFFFF]"
          >
            <div className="flex items-center justify-between border-b border-[#D7C3FF]/25 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C3FF] font-serif text-sm font-semibold text-[#FFFFFF]">
                  {profile.monogram}
                </span>
                <span className="type-kicker text-[#D7C3FF]">Navigation</span>
              </div>
              <div className="flex items-center gap-2">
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

            <ul className="my-8 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.4, ease: GRAND_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className="flex items-baseline gap-4 py-2 min-h-[48px] group"
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-[#D7C3FF]">
                        {item.number}
                      </span>
                      <span
                        className={`font-serif text-3xl sm:text-4xl transition-colors ${
                          isActive
                            ? "text-[#FFFFFF] underline decoration-[#D7C3FF] underline-offset-8"
                            : "text-[#F3EDFF]/80 group-hover:text-[#FFFFFF]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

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
