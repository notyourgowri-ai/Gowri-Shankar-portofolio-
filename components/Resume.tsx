"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, FileText, Info, X } from "lucide-react";
import { profile } from "@/data/profile";
import { skillsList } from "@/data/skills";
import { projects } from "@/data/projects";
import { acquireBodyScrollLock } from "@/lib/bodyScrollLock";
import { GRAND_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

export function Resume() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    const releaseScroll = acquireBodyScrollLock();
    window.addEventListener("keydown", onKey);
    return () => {
      releaseScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <section
      id="resume"
      className="relative scroll-mt-24 py-20 sm:py-24 bg-[#F3EDFF] text-[#32145F] border-b border-[#8055D9]/20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              tone="light"
              kicker="Curriculum Vitae"
              title="RESUME SUMMARY"
              subtitle="Live summary compiled strictly from confirmed personal information. Official PDF download activates once a real resume PDF is supplied."
            />

            <Reveal delay={0.12} className="mt-6">
              <div className="rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-4 flex items-start gap-3">
                <Info className="h-4 w-4 text-[#8055D9] shrink-0 mt-0.5" />
                <p className="text-xs text-[#32145F]/80 leading-relaxed">
                  {profile.resume.notice}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#32145F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[46px]"
              >
                <Eye className="h-4 w-4" />
                <span>Preview Verified CV Summary</span>
              </button>

              {profile.resume.hasRealPdf && profile.resume.realPdfUrl ? (
                <a
                  href={profile.resume.realPdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#8055D9] bg-[#FFFFFF] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#32145F] hover:bg-[#8055D9] hover:text-[#FFFFFF] transition-colors min-h-[46px]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume PDF</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8055D9]/30 bg-[#FFFFFF]/80 px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#32145F]/65 min-h-[46px]">
                  <FileText className="h-4 w-4 text-[#8055D9]" />
                  <span>{profile.resume.statusLabel}</span>
                </span>
              )}
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.14}>
              <div className="white-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between border-b border-[#8055D9]/15 pb-3.5">
                  <span className="font-serif text-2xl text-[#32145F]">
                    {profile.fullName}
                  </span>
                  <span className="rounded-full bg-[#F3EDFF] px-3 py-1 type-micro text-[#8055D9]">
                    Live Summary
                  </span>
                </div>

                <div className="rounded-2xl bg-[#F3EDFF] p-4">
                  <span className="type-micro text-[#8055D9] block mb-1">Education</span>
                  <p className="text-sm font-medium text-[#32145F]">
                    Karunya Institute of Technology — B.Tech CSE (Cyber Security)
                  </p>
                  <p className="text-xs text-[#32145F]/75 mt-1">
                    Velammal Bodhi Campus, Kumbakonam, Tamil Nadu, India
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3EDFF] p-4">
                  <span className="type-micro text-[#8055D9] block mb-1">Confirmed Stack</span>
                  <p className="text-xs sm:text-sm text-[#32145F]">
                    {skillsList.map((s) => s.name).join(" · ")}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3EDFF] p-4">
                  <span className="type-micro text-[#8055D9] block mb-1">Projects</span>
                  <p className="text-xs sm:text-sm text-[#32145F]">
                    {projects.map((p) => `${p.title} (${p.status})`).join(" · ")}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3EDFF] p-4">
                  <span className="type-micro text-[#8055D9] block mb-1">Direct Contact</span>
                  <p className="text-xs sm:text-sm text-[#32145F]">
                    {profile.contact.email} · Mobile: {profile.contact.mobileDisplay} · WhatsApp:{" "}
                    {profile.contact.whatsappDisplay}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Live Verified CV Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="cv-summary-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Verified Portfolio CV Summary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: GRAND_EASE }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#32145F]/85 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.32, ease: GRAND_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#FFFFFF] text-[#32145F] p-6 sm:p-10 shadow-[0_32px_90px_rgba(20,5,50,0.5)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#8055D9]/20 pb-5">
                <div>
                  <span className="type-micro text-[#8055D9]">
                    Portfolio Summary · Official PDF Pending
                  </span>
                  <h4 className="font-serif text-3xl text-[#32145F] mt-1">
                    {profile.fullName}
                  </h4>
                  <p className="text-xs text-[#32145F]/75 mt-1">
                    {profile.identity} · {profile.location}
                  </p>
                  <p className="text-xs text-[#8055D9] mt-1 font-medium">
                    {profile.contact.email} · Mobile: {profile.contact.mobileDisplay} · WhatsApp:{" "}
                    {profile.contact.whatsappDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close CV summary modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8055D9]/30 text-[#32145F] hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <h5 className="type-kicker text-[#8055D9] mb-2">Education</h5>
                  {profile.education.map((e) => (
                    <div key={e.id} className="mb-3 rounded-2xl bg-[#F3EDFF] p-4">
                      <p className="font-semibold text-[#32145F]">{e.institution}</p>
                      <p className="text-xs text-[#32145F]/85">
                        {e.degree} — {e.location}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="type-kicker text-[#8055D9] mb-2">Skills &amp; Tools</h5>
                  <div className="flex flex-wrap gap-2">
                    {skillsList.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-full bg-[#F3EDFF] border border-[#8055D9]/20 px-3 py-1 text-xs text-[#32145F]"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="type-kicker text-[#8055D9] mb-2">Projects</h5>
                  <div className="space-y-3">
                    {projects.map((p) => (
                      <div key={p.slug} className="rounded-2xl bg-[#F3EDFF] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#32145F]">{p.title}</span>
                          <span className="type-micro text-[#8055D9]">{p.status}</span>
                        </div>
                        <p className="text-xs text-[#32145F]/80 mt-1">{p.shortDescription}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
