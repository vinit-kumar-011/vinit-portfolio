import { getGitHubActivity } from "@/lib/github";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { AboutSection } from "@/components/sections/AboutSection";
import { DeveloperJourney } from "@/components/sections/DeveloperJourney";
import { EngineeringLab } from "@/components/sections/EngineeringLab";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { ContactSection } from "@/components/sections/ContactSection";

/** Recruiter-first homepage sequence; detailed pages remain independently linkable. */
export const revalidate = 3_600;

export default async function Home() {
  const activity = await getGitHubActivity();

  return (
    <main id="app-content" className="relative">
      <CinematicHero />

      <SectionContainer id="work" className="section-work">
        <SelectedWork />
      </SectionContainer>

      <SectionContainer id="lab" className="section-lab">
        <EngineeringLab />
      </SectionContainer>

      <SectionContainer id="about" className="section-about">
        <AboutSection />
        <div id="expertise" className="mt-20 scroll-mt-24 border-t pt-12 lg:mt-28 lg:pt-16" style={{ borderColor: "var(--divider)" }}>
          <TechnicalExpertise />
        </div>
      </SectionContainer>

      <SectionContainer id="journey" className="section-journey">
        <DeveloperJourney />
      </SectionContainer>

      <SectionContainer id="github" className="section-github">
        <GitHubActivity activity={activity} />
      </SectionContainer>

      <SectionContainer id="contact" className="section-contact">
        <ContactSection />
      </SectionContainer>
    </main>
  );
}
