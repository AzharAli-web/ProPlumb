"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";

export function Team() {
  const team = [
    {
      id: 1,
      name: "David Reynolds",
      role: "Master Plumber & Founder",
      image: "/images/team_1_1777487896081.png",
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      role: "Lead Dispatch & Operations",
      image: "/images/team_2_1777487911393.png",
    },
    {
      id: 3,
      name: "Marcus Thorne",
      role: "Senior Technician",
      image: "/images/team_1_1777487896081.png", // Reusing image 1 for demo purposes
    }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Team</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Meet the Experts</h3>
          <p className="text-lg text-foreground/70">
            Behind every successful repair is a dedicated professional. Get to know the certified experts who keep your water flowing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="group"
            >
              <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6 shadow-soft">
                <Image 
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-bold text-foreground">{member.name}</h4>
                <p className="text-primary font-medium mt-1">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
