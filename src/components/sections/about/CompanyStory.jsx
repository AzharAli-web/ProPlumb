"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CheckCircle } from "lucide-react";

export function CompanyStory() {
  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Story</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Over 10 Years of Professional Excellence</h3>
            <p className="text-lg text-foreground/70 mb-6">
              Founded on the principles of integrity and hard work, ProPlumb started with a single van and a commitment to doing things right the first time. Today, we are one of the most trusted plumbing providers in the region.
            </p>
            <p className="text-lg text-foreground/70 mb-8">
              We understand that inviting a contractor into your home requires trust. That's why we've spent the last decade building a team of certified professionals who respect your time and property.
            </p>
            
            <ul className="flex flex-col gap-4">
              {["Licensed, bonded, and fully insured", "Continuous training on the latest technology", "Respectful, clean, and courteous technicians"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle className="text-primary" size={24} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/company_story_1777487489034.png" 
                alt="ProPlumb experienced plumber"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
