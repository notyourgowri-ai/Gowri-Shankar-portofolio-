import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Interactive 3D showcase of cybersecurity, IoT, and embedded hardware projects by S. Gowri Shankar.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#32145F]">
      <Navbar />
      <main>
        <ProjectsArchiveClient />
      </main>
      <Footer />
    </div>
  );
}
