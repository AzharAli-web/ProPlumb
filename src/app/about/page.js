import { AboutHero } from "@/components/sections/about/AboutHero";
import { CompanyStory } from "@/components/sections/about/CompanyStory";
import { Mission } from "@/components/sections/about/Mission";
import { TrustFactors } from "@/components/sections/about/TrustFactors";
import { Team } from "@/components/sections/about/Team";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "About Us | ProPlumb",
  description: "Learn about ProPlumb, your trusted, family-owned plumbing experts with over 10 years of experience.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStory />
      <Mission />
      <TrustFactors />
      <Team />
      <FinalCTA />
    </>
  );
}
