import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServiceBlock } from "@/components/sections/services/ServiceBlock";
import { MidCTA } from "@/components/sections/services/MidCTA";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "Plumbing Services | ProPlumb",
  description: "Comprehensive residential and commercial plumbing services including emergency repair, leak detection, drain cleaning, and installations.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      
      <ServiceBlock 
        title="Emergency Plumbing"
        description="Plumbing disasters don't wait for business hours, and neither do we. Our emergency response team is fully equipped to handle burst pipes, severe flooding, and critical failures at any time of day or night. We arrive fast to mitigate damage and restore your home's safety."
        benefits={["24/7 round-the-clock availability", "Rapid dispatch within minutes", "Fully stocked emergency vans", "No overtime charges for emergencies"]}
        imageSrc="/images/hero_bg_1777485534016.png"
        imageSide="left"
        ctaText="Call Emergency Line"
      />

      <ServiceBlock 
        title="Leak Repair"
        description="Even a small drip can lead to catastrophic water damage and skyrocketing utility bills. Our advanced leak detection equipment finds hidden issues behind walls or under slabs without destructive searching. From dripping faucets to main line breaks, we seal it tight."
        benefits={["Precision pipe leak detection", "Faucet and fixture repair", "Slab leak specialized services", "Preventative maintenance"]}
        imageSrc="/images/plumb_before_1777485613409.png"
        imageSide="right"
        ctaText="Schedule Leak Repair"
      />

      <MidCTA />

      <ServiceBlock 
        title="Drain Cleaning"
        description="Stubborn clogs require professional power. Store-bought chemicals can damage your pipes, but our professional snaking and hydro-jetting services clear the toughest blockages—including tree roots and grease buildup—safely and permanently."
        benefits={["Fast blocked drain clearing", "High-pressure sewer cleaning", "Video camera line inspections", "Safe, non-destructive methods"]}
        imageSrc="/images/plumb_after_1777485641003.png"
        imageSide="left"
        ctaText="Clear My Drains"
      />

      <ServiceBlock 
        title="Water Heater Services"
        description="Never suffer through a cold shower again. We provide comprehensive water heater services, from rapid repairs of existing units to the installation of high-efficiency traditional and tankless systems designed to lower your energy bills."
        benefits={["Same-day repair & installation", "Tankless upgrade specialists", "Routine flushing and maintenance", "Energy efficiency consultations"]}
        imageSrc="/images/company_story_1777487489034.png"
        imageSide="right"
        ctaText="Get Hot Water Now"
      />

      <ServiceBlock 
        title="Pipe Installation"
        description="Whether you're building a new home, remodeling a bathroom, or need to replace old, corroded galvanized pipes, our repiping experts deliver flawless installations. We use premium materials designed to last a lifetime with perfect pressure."
        benefits={["Complete home repiping", "New construction installation", "Appliance plumbing lines", "Durable copper and PEX options"]}
        imageSrc="/images/hero_bg_1777485534016.png"
        imageSide="left"
        ctaText="Request an Estimate"
      />

      <FinalCTA />
    </>
  );
}
