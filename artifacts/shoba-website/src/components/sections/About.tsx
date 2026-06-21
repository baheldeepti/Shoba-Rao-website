import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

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
            className="relative"
          >
            <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={content.about.image}
                alt="Shoba Rao portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-secondary/5 mix-blend-multiply" />
            </div>
            {/* Decorative teal blobs */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full pointer-events-none"
              style={{ background: "rgba(116,184,185,0.18)", filter: "blur(24px)" }} />
            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full pointer-events-none"
              style={{ background: "rgba(35,76,116,0.12)", filter: "blur(20px)" }} />

            {/* Floating roles card */}
            <div className="absolute -right-6 bottom-16 bg-white rounded-2xl shadow-xl p-5 border border-gray-100 w-52">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Shoba Rao</div>
              <ul className="text-sm font-semibold text-secondary leading-relaxed space-y-0.5">
                <li>Advocacy Mentor</li>
                <li>Author</li>
                <li>Speaker</li>
                <li>Survivor</li>
                <li>Thriver</li>
                <li>Techie</li>
              </ul>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-4 block">About Shoba</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-8">
              {content.about.heading}
            </h2>

            <div className="space-y-6 text-gray-500 leading-relaxed font-light">
              <p className="text-lg text-secondary font-medium border-l-4 border-primary pl-6 py-1" style={{ borderColor: "#74B8B9" }}>
                Shoba Rao empowers people to advocate for themselves — in healthcare, at work, and in life.
              </p>
              <p className="text-base">{content.about.bio}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 px-6"
              >
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book a Session <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-gray-200 text-secondary hover:border-primary hover:text-primary"
              >
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
