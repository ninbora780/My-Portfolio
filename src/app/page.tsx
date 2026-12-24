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

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-x-clip bg-void text-bone">
      <PortfolioBackdrop />
      <SmoothScroll />
      <ScrollProgress />
      <SectionTransition />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection footer={<Footer />} />
    </main>
  );
}
