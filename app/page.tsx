import { IntroAnimation } from "@/components/IntroAnimation";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { TechLab } from "@/components/TechLab";
import { CybersecurityJourney } from "@/components/CybersecurityJourney";
import { Education } from "@/components/Education";
import { DigitalCommandCentre } from "@/components/DigitalCommandCentre";
import { ExploreMoreHub } from "@/components/ExploreMoreHub";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <IntroAnimation />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <TechLab />
        <CybersecurityJourney />
        <Education />
        <DigitalCommandCentre />
        <ExploreMoreHub />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
