import React from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/home/HeroSection";
import { AboutSection } from "../components/about/AboutSection";
import { ProjectsSection } from "../components/projects/ProjectsSection";
import { SkillsSection } from "../components/skills-section/SkillsSection";
import { ContactSection } from "../components/contact/ContactSection";
import { Footer } from "../components/site/Footer";
import { PortfolioBackdrop } from "../components/site/PortfolioBackdrop";
import { SmoothScroll } from "../components/ui/SmoothScroll";
import { ScrollProgress } from "../components/ui/ScrollProgress";
import { SectionTransition } from "../components/ui/SectionTransition";
import { LandscapeLighting } from "../components/site/LandscapeLighting";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-x-clip bg-void text-bone">
      <PortfolioBackdrop />
      <SmoothScroll />
      <ScrollProgress />
      <SectionTransition />
      <Navbar />
      <HeroSection />
      <div className="relative isolate [clip-path:inset(0)]">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[url('/images/journey-crimson-landscape.png')] bg-cover bg-[position:12%_center] bg-no-repeat md:bg-center">
          <LandscapeLighting />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/25" />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection footer={<Footer />} />
      </div>
    </main>
  );
}
