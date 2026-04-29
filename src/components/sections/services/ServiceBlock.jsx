"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ServiceBlock({ 
  title, 
  description, 
  benefits, 
  imageSrc, 
  imageSide = "left", 
  ctaText = "Book Service" 
}) {
  const isLeft = imageSide === "left";

  return (
    <section className="py-24 bg-background border-b border-border/40 last:border-0 overflow-hidden">
      <Container>
        <div className={`flex flex-col gap-12 lg:gap-16 items-center ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image 
              src={imageSrc} 
              alt={title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">{title}</h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              {description}
            </p>
            
            <div className="mb-10">
              <h4 className="text-lg font-bold text-foreground mb-4 border-b border-border/50 pb-2 inline-block">Key Benefits</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/80 font-medium">
                    <CheckCircle className="text-accent shrink-0 mt-0.5" size={20} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button href="tel:+15551234567" variant="primary" size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl px-10">
              {ctaText}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
