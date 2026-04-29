import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactGrid } from "@/components/sections/contact/ContactGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "Contact Us | ProPlumb",
  description: "Get fast, reliable plumbing help today. Contact ProPlumb for 24/7 emergency service or request a free quote.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactGrid />
      <FinalCTA />
    </>
  );
}
