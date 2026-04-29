"use client";

import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function MidCTA() {
  return (
    <section className="py-20 bg-primary overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-[50%] -right-[10%] w-[40%] h-[200%] bg-background rotate-12 transform origin-right"></div>
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8 text-white max-w-5xl mx-auto"
        >
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Need urgent help?</h2>
            <p className="text-xl text-white/80 font-light">
              Don't wait for the damage to get worse. Our expert team is ready to dispatch immediately.
            </p>
          </div>
          
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex-shrink-0"
          >
            <Button 
              href="tel:+15551234567"
              variant="primary" 
              size="lg" 
              className="bg-background text-primary hover:bg-background/90 text-xl px-10 py-5 h-auto font-bold gap-3 rounded-2xl shadow-xl"
            >
              <PhoneCall size={28} />
              <span>Call Now</span>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
