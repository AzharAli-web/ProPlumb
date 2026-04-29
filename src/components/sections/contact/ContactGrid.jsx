"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Phone, MessageCircle, Clock, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactGrid() {
  const serviceAreas = ["Downtown Core", "Northside Suburbs", "Westville Heights", "East End", "South County"];

  return (
    <section className="py-24 bg-background relative">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Contact Info & Trust Signals */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 flex flex-col gap-10"
          >
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Reach Us Instantly</h2>
              <p className="text-foreground/70 mb-8">
                Whether you have an emergency or need a quote for a new installation, our dispatch team is ready to assist you.
              </p>
              
              <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 flex flex-col gap-6 shadow-soft">
                <a href="tel:+15551234567" className="group flex items-center gap-4 hover:scale-105 transition-transform origin-left">
                  <div className="bg-primary text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-accent group-hover:text-foreground transition-colors">
                    <Phone size={32} />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-primary uppercase tracking-wider mb-1">Call 24/7 Support</span>
                    <span className="block text-3xl font-bold text-foreground">+1 (555) 123-4567</span>
                  </div>
                </a>
                
                <hr className="border-border/50" />
                
                <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 hover:scale-105 transition-transform origin-left">
                  <div className="bg-[#25D366] text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-[#20bd5a] transition-colors">
                    <MessageCircle size={28} />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-[#25D366] uppercase tracking-wider mb-1">Message Us</span>
                    <span className="block text-xl font-bold text-foreground">WhatsApp Direct</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4 text-foreground">
                  <Clock className="text-primary" size={24} />
                  <h3 className="text-xl font-bold">Business Hours</h3>
                </div>
                <ul className="text-foreground/70 space-y-2">
                  <li className="font-semibold text-accent-foreground">24/7 Emergency Service</li>
                  <li>Standard Hours:</li>
                  <li>Mon - Fri: 8:00 AM - 6:00 PM</li>
                  <li>Sat - Sun: Dispatch Only</li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4 text-foreground">
                  <MapPin className="text-primary" size={24} />
                  <h3 className="text-xl font-bold">Service Areas</h3>
                </div>
                <ul className="text-foreground/70 space-y-2">
                  {serviceAreas.map((area, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-background rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-border/50">
              <h3 className="text-2xl font-bold text-foreground mb-2">Send us a message</h3>
              <p className="text-foreground/70 mb-8">Fill out the form below and we'll get back to you within 30 minutes during standard business hours.</p>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-semibold text-foreground">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="bg-background border border-border/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow text-foreground"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="bg-background border border-border/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow text-foreground"
                      placeholder="(555) 000-0000"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="issue" className="text-sm font-semibold text-foreground">How can we help? *</label>
                  <textarea 
                    id="issue" 
                    rows="5"
                    className="bg-background border border-border/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none text-foreground"
                    placeholder="Describe your plumbing issue (e.g., leaking pipe under kitchen sink)"
                    required
                  ></textarea>
                </div>

                <Button variant="primary" size="lg" className="w-full mt-4 gap-2 text-lg py-4 shadow-lg hover:shadow-xl">
                  <span>Send Message</span>
                  <Send size={20} />
                </Button>
                
                <p className="text-xs text-center text-foreground/50 mt-2">
                  By submitting this form, you agree to our privacy policy.
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
