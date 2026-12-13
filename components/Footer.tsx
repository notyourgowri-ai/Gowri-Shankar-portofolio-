"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Command, Mail, MessageCircle, Phone, RotateCw, Terminal } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const [cipherDecoded, setCipherDecoded] = useState(false);

  const triggerIntroReplay = () => {
    try {
      sessionStorage.removeItem("gs_ultra3d_intro_seen_v1");
    } catch {
      // Ignore storage access restrictions
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new Event("gs:replay-intro"));
  };

  return (
    <footer className="bg-[#250D48] text-[#FFFFFF] border-t border-[#D7C3FF]/20 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="border-b border-[#D7C3FF]/20 pb-12">
          <span className="type-kicker text-[#D7C3FF] block mb-3">
            {profile.identity}
          </span>
          <h2 className="type-editorial text-[#FFFFFF] tracking-tight">
            {profile.displayTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#D7C3FF]/20 text-sm">
          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Main</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li><Link href="/about" className="hover:text-[#FFFFFF] transition-colors">About</Link></li>
              <li><Link href="/projects" className="hover:text-[#FFFFFF] transition-colors">Projects</Link></li>
              <li><Link href="/#skills" className="hover:text-[#FFFFFF] transition-colors">Skills</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFFFFF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Explore &amp; Journey</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li><Link href="/explore" className="hover:text-[#FFFFFF] transition-colors">Explore Labs &amp; Simulator</Link></li>
              <li><Link href="/explore#radar" className="hover:text-[#FFFFFF] transition-colors">Technology Radar</Link></li>
              <li><Link href="/journey" className="hover:text-[#FFFFFF] transition-colors">Engineering Journey</Link></li>
              <li><Link href="/journey#roadmap" className="hover:text-[#FFFFFF] transition-colors">Future Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Community &amp; Notes</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li><Link href="/community#voting" className="hover:text-[#FFFFFF] transition-colors">Project Voting</Link></li>
              <li><Link href="/community#guestbook" className="hover:text-[#FFFFFF] transition-colors">Digital Guestbook</Link></li>
              <li><Link href="/journey#changelog" className="hover:text-[#FFFFFF] transition-colors">Changelog</Link></li>
              <li><Link href="/explore#mystery" className="hover:text-[#FFFFFF] transition-colors">Project Mystery</Link></li>
            </ul>
          </div>

          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Connect &amp; Controls</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li>
                <a
                  href={profile.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>{profile.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.mobileHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>Mobile: {profile.contact.mobileDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp: {profile.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("gs:open-terminal"))}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <Terminal className="h-3 w-3" />
                  <span>Open Terminal</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("gs:open-command"))}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <Command className="h-3 w-3" />
                  <span>Command Menu</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={triggerIntroReplay}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3 w-3" />
                  <span>Replay Intro</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D7C3FF]/80">
          <p className="flex items-center gap-2">
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} {profile.fullName}. {profile.location}.
            </span>
            <button
              type="button"
              onClick={() => setCipherDecoded((v) => !v)}
              aria-label="Inspect portfolio verification glyph"
              title="Portfolio craft mark"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#D7C3FF]/30 text-[10px] text-[#D7C3FF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors cursor-pointer"
            >
              §
            </button>
          </p>
          <p>
            {cipherDecoded
              ? "Curated Whisper: Always inspect the packet, verify the source, stay curious."
              : "Karunya Institute of Technology · Velammal Bodhi Campus, Kumbakonam"}
          </p>
        </div>
      </div>
    </footer>
  );
}
