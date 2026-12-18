import React from "react";
import { Navbar } from "@/components/Navbar";
import { StippledWave } from "@/components/StippledWave";
import { HeroSection } from "@/components/HeroSection";
import { LinkedInSection } from "@/components/LinkedInSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { DesignSection } from "@/components/DesignSection";
import { UiSection } from "@/components/UiPlayground";
import { ExperienceEducationSection } from "@/components/ExperienceEducationSection";
import { DrawboardStrip } from "@/components/DrawboardStrip";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <div id="top" className="editorial-shell">
      <ScrollReveal />
      <Navbar isHome />
      <main>
        <StippledWave position="top" />
        <HeroSection />
        <LinkedInSection />
        <ProjectsSection />
        <DesignSection />
        <UiSection />
        <ExperienceEducationSection />
      </main>
      <DrawboardStrip />
      <Footer showWave />
    </div>
  );
}
