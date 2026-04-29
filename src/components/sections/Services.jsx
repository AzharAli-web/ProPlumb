"use client";

import { motion } from "framer-motion";
import { Wrench, Droplet, Waves, Flame, ArrowRight, Bath } from "lucide-react";
import { Container } from "@/components/layout/Container";
import Link from "next/link";

export function Services() {
  const services = [
    {
      icon: <Wrench size={40} className="text-primary" />,
      title: "Emergency Plumbing",
      description: "24/7 rapid response for burst pipes, severe leaks, and plumbing emergencies.",
    },
    {
      icon: <Droplet size={40} className="text-primary" />,
      title: "Leak Repair",
      description: "Expert detection and repair of hidden leaks to prevent water damage.",
    },
    {
      icon: <Waves size={40} className="text-primary" />,
      title: "Drain Cleaning",
      description: "Professional snaking and hydro-jetting to clear the most stubborn clogs.",
    },
    {
      icon: <Flame size={40} className="text-primary" />,
      title: "Water Heater Repair",
      description: "Installation, maintenance, and repair for both tankless and traditional systems.",
    },
    {
      icon: <Bath size={40} className="text-primary" />,
      title: "Pipe Installation",
      description: "Complete repiping and new installations using premium, durable materials.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="py-24 bg-background">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Expert Plumbing Solutions</h3>
          <p className="text-lg text-foreground/70">
            From minor leaks to major installations, our certified plumbers have the skills and tools to handle any residential or commercial plumbing issue.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-background border border-border/40 rounded-2xl p-8 shadow-soft hover:shadow-lg transition-all duration-300 group flex flex-col"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-foreground/70 mb-6 flex-1">{service.description}</p>
              <Link 
                href="#contact" 
                className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all mt-auto"
              >
                Book Service <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
