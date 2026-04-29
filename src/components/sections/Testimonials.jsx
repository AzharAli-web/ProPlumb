"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Container } from "@/components/layout/Container";

export function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      date: "2 weeks ago",
      text: "Absolutely fantastic service! Our water heater broke on a Sunday night, and they were here within an hour. Professional, polite, and fixed it perfectly.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      date: "1 month ago",
      text: "Very transparent pricing. The plumber explained exactly what needed to be done with our clogged main line before starting any work. Highly recommend.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      date: "3 months ago",
      text: "I've used ProPlumb three times now for my property management business. They are consistently reliable and their work is top-notch. The only plumbers I trust.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-primary/5">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">What Our Clients Say</h3>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="text-accent fill-accent" size={24} />
              ))}
            </div>
            <span className="font-bold text-lg">4.9 / 5.0</span>
          </div>
          <p className="text-lg text-foreground/70">Based on 500+ Google Reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-background p-8 rounded-2xl shadow-soft relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/10" size={60} />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="text-accent fill-accent" size={18} />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 italic relative z-10">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-foreground">{review.name}</h5>
                  <span className="text-sm text-foreground/50">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
