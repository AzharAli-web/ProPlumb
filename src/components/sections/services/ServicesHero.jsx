"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ServicesHero() {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden bg-foreground">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-primary rotate-12 transform origin-left"></div>
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[100%] bg-accent -rotate-12 transform origin-right"></div>
      </div>

      <Container className="relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Our Plumbing Services in <span className="text-accent">Your City</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto mb-10">
            From emergency repairs to full-scale pipe installations, we provide comprehensive plumbing solutions with guaranteed satisfaction.
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button href="tel:+15551234567" variant="primary" size="lg" className="gap-2 text-lg px-8 py-5 w-full sm:w-auto">
              <Phone size={24} />
              <span>Call Now</span>
            </Button>
            <Button href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg" className="gap-2 text-lg px-8 py-5 w-full sm:w-auto">
              <MessageCircle size={24} />
              <span>WhatsApp Us</span>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
