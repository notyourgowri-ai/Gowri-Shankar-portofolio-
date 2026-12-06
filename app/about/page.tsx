import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, Velammal Bodhi Campus and Karunya Institute of Technology journey, and technical approach of S. Gowri Shankar.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#32145F]">
      <Navbar />
      <main className="pt-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8055D9] hover:text-[#32145F] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
        <About showFullPageLink={false} headingLevel="h1" />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
