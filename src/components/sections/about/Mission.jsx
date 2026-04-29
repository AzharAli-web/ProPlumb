"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Zap, ShieldCheck, DollarSign } from "lucide-react";

export function Mission() {
  const values = [
    {
      icon: <Zap size={40} className="text-white" />,
      title: "Fast",
      description: "Plumbing emergencies can't wait. We pride ourselves on rapid response times and efficient repairs.",
      color: "bg-primary"
    },
    {
      icon: <ShieldCheck size={40} className="text-foreground" />,
      title: "Honest",
      description: "Integrity is our core. We never upsell unnecessary services and always explain the problem clearly.",
      color: "bg-accent"
    },
    {
      icon: <DollarSign size={40} className="text-white" />,
      title: "Affordable",
      description: "Premium service shouldn't break the bank. We offer competitive, transparent pricing for all jobs.",
      color: "bg-foreground"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Mission</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Built on Core Values</h3>
          <p className="text-lg text-foreground/70">
            Our mission is to redefine the plumbing industry standard by delivering exceptional service built on three fundamental pillars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-background p-10 rounded-3xl shadow-soft text-center flex flex-col items-center border border-border/50 transition-all"
            >
              <div className={`${value.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-8 rotate-3 shadow-lg`}>
                {value.icon}
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-4">{value.title}</h4>
              <p className="text-foreground/70 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
