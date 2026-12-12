import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectVoting } from "@/components/ProjectVoting";
import { DigitalGuestbook } from "@/components/DigitalGuestbook";

export const metadata: Metadata = {
  title: "Community — Project Voting & Guestbook",
  description:
    "Vote on upcoming project concepts and leave a moderated digital guestbook message.",
};

export default function CommunityPage() {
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
                  <Users className="h-3.5 w-3.5" />
                  Visitor Interaction &amp; Feedback
                </span>
                <h1 className="type-display text-[#FFFFFF] mt-3">COMMUNITY HUB</h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href="#voting"
                  className="rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/8 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#F3EDFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors"
                >
                  Project Voting
                </a>
                <a
                  href="#guestbook"
                  className="rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/8 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#F3EDFF] hover:bg-[#FFFFFF] hover:text-[#32145F] transition-colors"
                >
                  Digital Guestbook
                </a>
              </div>
            </div>
          </div>
        </section>

        <ProjectVoting />
        <DigitalGuestbook />
      </main>
      <Footer />
    </div>
  );
}
