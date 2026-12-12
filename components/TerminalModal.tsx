"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GRAND_EASE } from "./MotionPrimitives";
import { InteractiveTerminal } from "./InteractiveTerminal";

export function TerminalModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("gs:open-terminal", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("gs:open-terminal", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="terminal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Portfolio Terminal Launcher"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: GRAND_EASE }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[72] flex items-center justify-center bg-[#32145F]/82 backdrop-blur-xl px-4 py-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.32, ease: GRAND_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl"
          >
            <div className="mb-3 flex items-center justify-between text-[#FFFFFF] px-1">
              <div className="flex items-center gap-3">
                <span className="type-micro text-[#D7C3FF]">Quick Launcher · Ctrl + `</span>
                <Link
                  href="/explore#terminal"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D7C3FF]/35 bg-[#FFFFFF]/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors"
                >
                  Open Full Explore View
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close portfolio terminal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C3FF]/40 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <InteractiveTerminal compact onNavigateClose={() => setOpen(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
