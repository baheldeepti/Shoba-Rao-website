import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { content } from "../../content";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-14"
        >
          {content.testimonials.heading}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {content.testimonials.items.map((testimonial, i) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 flex flex-col"
              data-testid={`card-testimonial-${i}`}
            >
              <Quote className="w-8 h-8 text-primary mb-5" />
              <blockquote className="text-gray-600 text-base leading-relaxed flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-gray-100">
                <p className="font-bold text-secondary">{testimonial.name}</p>
                <p className="text-sm text-gray-500 mt-1">{testimonial.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
