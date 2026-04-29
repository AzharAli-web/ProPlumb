"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Phone, MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="contact" className="py-24 bg-background text-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-foreground text-white rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to fix your plumbing?</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Don't wait for the problem to get worse. Contact our expert team today for a free estimate and rapid service.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button href="tel:+15551234567" variant="primary" size="lg" className="gap-2 text-lg px-8 py-6">
                <Phone size={24} />
                <span>+1 (555) 123-4567</span>
              </Button>
              <Button href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg" className="gap-2 text-lg px-8 py-6">
                <MessageCircle size={24} />
                <span>WhatsApp Us</span>
              </Button>
            </div>
            
            <p className="mt-8 text-sm text-white/50">
              * Emergency services are subject to an after-hours dispatch fee.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
