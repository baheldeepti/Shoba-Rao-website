import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Keynotes() {
  return (
    <section id="keynotes" className="py-24" style={{ background: "#F4F8FF" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-4 block">Speaking Topics</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            {content.keynotes.heading}
          </h2>
          <p className="text-xl text-gray-500 font-light">{content.keynotes.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.keynotes.items.map((keynote, idx) => (
            <motion.div
              key={keynote.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 border border-gray-100 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={keynote.image}
                  alt={keynote.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-xl font-serif font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {keynote.title}
                </h3>
                <p className="text-gray-500 mb-6 flex-1 text-sm leading-relaxed font-light">
                  {keynote.description}
                </p>

                {/* Audience pills */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Best For</p>
                  <div className="flex flex-wrap gap-2">
                    {keynote.audiences.map((audience) => (
                      <span
                        key={audience}
                        className="text-xs font-medium px-3 py-1 rounded-full border text-primary"
                        style={{ borderColor: "rgba(42,173,168,0.35)", background: "rgba(42,173,168,0.06)" }}
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full mt-auto rounded-full bg-secondary text-white hover:bg-secondary/90 group/btn"
                >
                  <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                    Book This Keynote
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
