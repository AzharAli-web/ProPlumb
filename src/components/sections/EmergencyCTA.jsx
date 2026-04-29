"use client";

import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function EmergencyCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#ef4444] to-primary overflow-hidden relative">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-background rotate-12 transform origin-left"></div>
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[100%] bg-background -rotate-12 transform origin-right"></div>
      </div>

      <Container className="relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 text-sm font-semibold tracking-wide uppercase border border-white/30">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-background"></span>
            </span>
            Available 24/7
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Need a plumber right now?</h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
            Don't let water damage ruin your home. Our emergency team is on standby and ready to dispatch to your location immediately.
          </p>

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Button 
              href="tel:+15551234567"
              variant="primary" 
              size="lg" 
              className="bg-background text-[#ef4444] hover:bg-background/90 text-xl px-10 py-5 h-auto font-bold gap-3 rounded-full shadow-2xl"
            >
              <PhoneCall size={28} />
              <span>Call Emergency Line</span>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
