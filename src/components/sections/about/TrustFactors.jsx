"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Award, Wrench, SearchCode } from "lucide-react";

export function TrustFactors() {
  const factors = [
    {
      icon: <Award size={32} className="text-accent" />,
      title: "Certified Technicians",
      description: "Every member of our team is fully licensed, rigorously background-checked, and regularly trained on the latest plumbing codes."
    },
    {
      icon: <Wrench size={32} className="text-accent" />,
      title: "Modern Tools",
      description: "We invest in state-of-the-art diagnostic and repair equipment to solve your plumbing issues faster and with less disruption."
    },
    {
      icon: <SearchCode size={32} className="text-accent" />,
      title: "Transparent Pricing",
      description: "No guesswork. We provide detailed, upfront estimates before any work begins so you know exactly what you're paying for."
    }
  ];

  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/3">
            <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">Why Trust Us</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">The ProPlumb Guarantee</h3>
            <p className="text-lg text-white/70">
              When you hire us, you're not just getting a quick fix. You're getting a long-term plumbing partner who respects your home.
            </p>
          </div>
          
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {factors.map((factor, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`bg-background/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 ${index === 2 ? 'md:col-span-2' : ''}`}
              >
                <div className="bg-background/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  {factor.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{factor.title}</h4>
                <p className="text-white/70">{factor.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
