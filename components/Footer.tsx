"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Command, RotateCw } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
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
            <span className="type-micro text-[#D7C3FF] block mb-4">Navigation</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li><Link href="/" className="hover:text-[#FFFFFF] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#FFFFFF] transition-colors">About</Link></li>
              <li><Link href="/projects" className="hover:text-[#FFFFFF] transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFFFFF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Explore</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li><Link href="/#skills" className="hover:text-[#FFFFFF] transition-colors">Skills</Link></li>
              <li><Link href="/#tech-lab" className="hover:text-[#FFFFFF] transition-colors">Tech Lab</Link></li>
              <li><Link href="/#journey" className="hover:text-[#FFFFFF] transition-colors">Cybersecurity Journey</Link></li>
              <li><Link href="/#command-centre" className="hover:text-[#FFFFFF] transition-colors">Command Centre</Link></li>
              <li><Link href="/#aether-world" className="hover:text-[#FFFFFF] transition-colors">Aether World (3D)</Link></li>
            </ul>
          </div>

          <div>
            <span className="type-micro text-[#D7C3FF] block mb-4">Projects</span>
            <ul className="space-y-2.5 text-[#F3EDFF]/80">
              <li>
                <Link href="/projects/mobile-cybershield" className="hover:text-[#FFFFFF] transition-colors">
                  MobileCyberShield
                </Link>
              </li>
              <li>
                <Link href="/projects/smart-electrical-fault-localization" className="hover:text-[#FFFFFF] transition-colors">
                  Electrical Fault Localization
                </Link>
              </li>
              <li>
                <Link href="/projects/shadow" className="hover:text-[#FFFFFF] transition-colors">
                  SHADOW
                </Link>
              </li>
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
              <li className="pt-1">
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
          <p>
            © {new Date().getFullYear()} {profile.fullName}. {profile.location}.
          </p>
          <p>
            Karunya Institute of Technology · Velammal Bodhi Campus, Kumbakonam
          </p>
        </div>
      </div>
    </footer>
  );
}
