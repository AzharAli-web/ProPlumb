"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero_bg_1777485534016.png')" }}
      >
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center gap-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/50 text-primary-foreground text-sm font-medium mb-2 backdrop-blur-md"
          >
            #1 Rated Plumbers in Your City
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            24/7 Emergency Plumbing Services in <span className="text-accent">Your City</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">
            Fast, Reliable & Affordable Plumbing Solutions. We fix it right the first time, guaranteed.
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto"
          >
            <Button href="tel:+15551234567" variant="primary" size="lg" className="gap-2 text-lg px-8 py-6 w-full sm:w-auto">
              <Phone size={24} />
              <span>Call Now</span>
            </Button>
            <Button href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg" className="gap-2 text-lg px-8 py-6 w-full sm:w-auto">
              <MessageCircle size={24} />
              <span>WhatsApp Us</span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
