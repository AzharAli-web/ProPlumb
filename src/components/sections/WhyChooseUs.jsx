"use client";

import { motion } from "framer-motion";
import { Zap, DollarSign, Award, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import Image from "next/image";

export function WhyChooseUs() {
  const reasons = [
    {
      icon: <Zap size={28} className="text-accent" />,
      title: "Fast Response Time",
      description: "We arrive quickly, fully equipped to solve your plumbing problems on the spot.",
    },
    {
      icon: <DollarSign size={28} className="text-accent" />,
      title: "Affordable & Transparent Pricing",
      description: "No hidden fees. We provide upfront pricing before any work begins.",
    },
    {
      icon: <Award size={28} className="text-accent" />,
      title: "Skilled & Certified Technicians",
      description: "Our plumbers are fully licensed, insured, and highly trained professionals.",
    },
    {
      icon: <Clock size={28} className="text-accent" />,
      title: "24/7 Availability",
      description: "Plumbing emergencies don't wait for business hours, and neither do we.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Using the hero image as a placeholder for a 'work in progress' shot since it's high quality */}
            <Image 
              src="/images/hero_bg_1777485534016.png" 
              alt="Plumber at work" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent"></div>
          </motion.div>

          {/* Text & Features Section */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">The Trusted Choice for Your Plumbing Needs</h3>
            <p className="text-lg text-foreground/70 mb-10">
              We don't just fix pipes; we provide peace of mind. Our commitment to excellence, transparent pricing, and rapid response sets us apart.
            </p>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8"
            >
              {reasons.map((reason, index) => (
                <motion.div key={index} variants={itemVariants} className="flex gap-4">
                  <div className="bg-primary flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center shadow-soft">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{reason.title}</h4>
                    <p className="text-sm text-foreground/70">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
