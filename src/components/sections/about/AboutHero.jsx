"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-primary/5">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
            Trusted Plumbing Experts in <span className="text-primary">Your City</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 font-light">
            We are a family-owned business dedicated to providing honest, reliable, and premium plumbing services to our community.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
