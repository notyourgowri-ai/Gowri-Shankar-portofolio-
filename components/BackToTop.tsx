"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { GRAND_EASE } from "./MotionPrimitives";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          aria-label="Back to top"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: GRAND_EASE }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefersReduced ? "auto" : "smooth",
            })
          }
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#D7C3FF]/50 bg-[#32145F]/92 text-[#FFFFFF] shadow-[0_14px_40px_rgba(50,20,95,0.45)] backdrop-blur-xl hover:bg-[#8055D9] hover:border-[#FFFFFF] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
