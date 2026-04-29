"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function ContactHero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-primary/5">
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent text-foreground text-sm font-bold mb-4">
            Available 24/7
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
            Get Fast Plumbing Help <span className="text-primary">Today</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 font-light">
            Don't let a plumbing issue disrupt your life. Reach out now for rapid, reliable service.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
