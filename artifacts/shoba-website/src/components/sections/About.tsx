import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <a
              href="/shoba-rao-speaker-profile.pdf"
              download="Shoba-Rao-Speaker-Profile.pdf"
              className="group block max-w-md mx-auto lg:mx-0 cursor-pointer"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={content.about.image}
                  alt="Shoba Rao speaker sheet"
                  className="w-full h-auto"
                />
              </div>
              <div className="mt-3 flex justify-center">
                <span className="text-xs text-gray-500 group-hover:text-primary transition-colors flex items-center gap-1">
                  <Download className="w-3 h-3" /> Click to download the speaker sheet
                </span>
              </div>
            </a>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
              {content.about.heading}
            </h2>

            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p className="text-lg text-secondary font-medium">
                {content.about.title}
              </p>
              <p className="text-base italic text-secondary">{content.about.hook}</p>
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-7"
              >
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book a Session
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-gray-300 text-secondary hover:border-primary hover:text-primary"
              >
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-gray-300 text-secondary hover:border-primary hover:text-primary gap-2"
              >
                <a href="/shoba-rao-speaker-profile.pdf" download="Shoba-Rao-Speaker-Profile.pdf">
                  <Download className="w-4 h-4" />
                  Download Speaker Sheet
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
