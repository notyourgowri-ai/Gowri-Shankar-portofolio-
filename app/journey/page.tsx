import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemSolvingShowcase } from "@/components/ProblemSolvingShowcase";
import { BehindTheBuild } from "@/components/BehindTheBuild";
import { DebuggingStories } from "@/components/DebuggingStories";
import { IdeasLaboratory } from "@/components/IdeasLaboratory";
import { FutureRoadmap } from "@/components/FutureRoadmap";
import { PortfolioChangelog } from "@/components/PortfolioChangelog";

export const metadata: Metadata = {
  title: "Engineering Journey & Roadmap",
  description:
    "Problem-solving breakdowns, Behind the Build chronicle, debugging notes, Ideas Laboratory, future roadmap, and release changelog.",
};

const QUICK_JUMP = [
  { label: "Problem Solving", href: "#problem-solving" },
  { label: "Behind the Build", href: "#behind-build" },
  { label: "Debugging Stories", href: "#debugging" },
  { label: "Ideas Lab", href: "#ideas" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Changelog", href: "#changelog" },
];

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-[#32145F] text-[#FFFFFF]">
      <Navbar />
      <main>
        <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#32145F] border-b border-[#D7C3FF]/20">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 type-kicker text-[#D7C3FF]">
                  <Compass className="h-3.5 w-3.5" />
                  Process, Engineering Thinking &amp; Direction
                </span>
                <h1 className="type-display text-[#FFFFFF] mt-3">
                  ENGINEERING JOURNEY
                </h1>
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
          </div>
        </section>

        <ProblemSolvingShowcase />
        <BehindTheBuild />
        <DebuggingStories />
        <IdeasLaboratory />
        <FutureRoadmap />
        <PortfolioChangelog />
      </main>
      <Footer />
    </div>
  );
}
