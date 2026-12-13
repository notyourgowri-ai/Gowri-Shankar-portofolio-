import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with S. Gowri Shankar via email (notyourgowri@gmail.com), mobile, WhatsApp, LinkedIn, GitHub, or the validated portfolio inquiry form.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#32145F] text-[#FFFFFF]">
      <Navbar />
      <main className="pt-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7C3FF] hover:text-[#FFFFFF] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
        <Contact headingLevel="h1" />
      </main>
      <Footer />
    </div>
  );
}
