import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { ExternalLink, Stethoscope, Compass } from "lucide-react";

const icons = [Stethoscope, Compass];

export function Resources() {
  return (
    <section id="resources" className="py-24 bg-[#F1F1F1]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {content.resources.heading}
          </h2>
          <p className="text-lg text-gray-600">{content.resources.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {content.resources.items.map((item, idx) => {
            const Icon = icons[idx] || Stethoscope;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">
                  {item.subtitle}
                </p>
                <h3 className="text-xl font-bold text-secondary mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed flex-1 mb-8">{item.description}</p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full border-gray-300 text-secondary hover:border-primary hover:text-primary group/btn"
                >
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.cta}
                    <ExternalLink className="w-4 h-4 ml-2 text-gray-400 group-hover/btn:text-primary transition-colors" />
                  </a>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
