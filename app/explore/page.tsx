import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Terminal as TerminalIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { ProjectSimulator } from "@/components/ProjectSimulator";
import { TechExperimentsGallery } from "@/components/TechExperimentsGallery";
import { TechnologyRadar } from "@/components/TechnologyRadar";
import { TechnicalKnowledgeGraph } from "@/components/TechnicalKnowledgeGraph";
import { ProjectMystery } from "@/components/ProjectMystery";

export const metadata: Metadata = {
  title: "Explore Labs & Simulators",
  description:
    "Interactive portfolio shell, safe project concept simulators, 6-category technical experiments, technology radar, knowledge graph, and project mystery.",
};

const QUICK_JUMP = [
  { label: "Interactive Terminal", href: "#terminal" },
  { label: "Project Simulator", href: "#simulator" },
  { label: "Tech Experiments", href: "#experiments" },
  { label: "Technology Radar", href: "#radar" },
  { label: "Knowledge Graph", href: "#graph" },
  { label: "Project Mystery", href: "#mystery" },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-[#32145F] text-[#FFFFFF]">
      <Navbar />
      <main>
        {/* Terminal Hero Section */}
        <section
          id="terminal"
          className="scroll-mt-24 pt-28 sm:pt-36 pb-20 sm:pb-28 bg-[#32145F] border-b border-[#D7C3FF]/20"
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 type-kicker text-[#D7C3FF]">
                  <TerminalIcon className="h-3.5 w-3.5" />
                  Explore Hub · Signature Console &amp; Interactive Labs
                </span>
                <h1 className="type-display text-[#FFFFFF] mt-3">EXPLORE LABS</h1>
              </div>

              <div className="flex flex-wrap gap-2">
                {QUICK_JUMP.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/8 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#F3EDFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <InteractiveTerminal />
          </div>
        </section>

        <ProjectSimulator />
        <TechExperimentsGallery />
        <TechnologyRadar />
        <TechnicalKnowledgeGraph />
        <ProjectMystery />
      </main>
      <Footer />
    </div>
  );
}
