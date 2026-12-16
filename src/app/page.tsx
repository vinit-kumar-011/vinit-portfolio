import { CinematicHero } from "@/components/hero/CinematicHero";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Footer } from "@/components/layout/Footer";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { AboutSection } from "@/components/sections/AboutSection";
import { DeveloperJourney } from "@/components/sections/DeveloperJourney";
import { EngineeringLab } from "@/components/sections/EngineeringLab";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * The complete cinematic homepage — hero plus seven editorial sections and
 * the global footer. Section order and ids follow config/navigation.ts
 * (pageSections), which the progress indicator and scroll-spy read.
 */
export default function Home() {
  return (
    <main id="app-content" className="relative">
      <CinematicHero />

      <SectionContainer id="work" className="section-work">
        <SelectedWork />
      </SectionContainer>

      <SectionContainer id="expertise" className="section-expertise">
        <TechnicalExpertise />
      </SectionContainer>

      <SectionContainer id="about" className="section-about">
        <AboutSection />
      </SectionContainer>

      <SectionContainer id="journey" className="section-journey">
        <DeveloperJourney />
      </SectionContainer>

      <SectionContainer id="lab" className="section-lab">
        <EngineeringLab />
      </SectionContainer>

      <SectionContainer id="github" className="section-github">
        <GitHubActivity />
      </SectionContainer>

      <SectionContainer id="contact" className="section-contact">
        <ContactSection />
      </SectionContainer>

      <Footer />
    </main>
  );
}
