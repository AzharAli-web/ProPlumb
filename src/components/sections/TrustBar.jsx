"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle, ShieldCheck, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";

export function TrustBar() {
  const trustItems = [
    {
      icon: <Star className="text-accent fill-accent" size={32} />,
      title: "4.9 Google Rating",
      subtitle: "From 500+ Reviews",
    },
    {
      icon: <CheckCircle className="text-primary" size={32} />,
      title: "1000+ Jobs Completed",
      subtitle: "Happy Customers",
    },
    {
      icon: <ShieldCheck className="text-primary" size={32} />,
      title: "Licensed & Insured",
      subtitle: "100% Protected",
    },
    {
      icon: <Clock className="text-primary" size={32} />,
      title: "24/7 Emergency",
      subtitle: "Always Available",
    },
  ];

  return (
    <section className="relative -mt-16 z-20 px-4 md:px-6">
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-background rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-border/50 p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-border/50">
            {trustItems.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center pt-8 md:pt-0 first:pt-0">
                <div className="mb-4 p-3 bg-primary/5 rounded-full">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-foreground/60 mt-1">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
