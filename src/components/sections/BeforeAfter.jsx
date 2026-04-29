"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import Image from "next/image";

export function BeforeAfter() {
  const comparisons = [
    {
      id: 1,
      title: "Under Sink Pipe Replacement",
      before: "/images/plumb_before_1777485613409.png",
      after: "/images/plumb_after_1777485641003.png",
    }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Work</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Before & After Showcase</h3>
          <p className="text-lg text-foreground/70">
            See the difference professional plumbing makes. We turn messy, dangerous leaks into clean, robust installations.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {comparisons.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-background rounded-3xl p-6 md:p-8 shadow-soft border border-border/50"
            >
              <h4 className="text-2xl font-bold text-center mb-8">{item.title}</h4>
              
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Before Image */}
                <div className="flex-1 group">
                  <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-4 shadow-inner">
                    <Image 
                      src={item.before}
                      alt="Plumbing before repair"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                      Before
                    </div>
                  </div>
                </div>

                {/* Arrow / Divider for desktop */}
                <div className="hidden md:flex items-center justify-center -mx-4 z-10">
                  <div className="bg-primary w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>

                {/* After Image */}
                <div className="flex-1 group">
                  <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-4 shadow-inner border-2 border-primary/20">
                    <Image 
                      src={item.after}
                      alt="Plumbing after repair"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                      After
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
