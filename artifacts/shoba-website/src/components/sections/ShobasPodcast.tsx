import React from "react";
import { motion } from "framer-motion";
import { Check, Users, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "../../content";

const podcast = content.shobasPodcast;

export function ShobasPodcast() {
  return (
    <section id="shobas-podcast" className="py-24 bg-[#F1F1F1]">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">
            {podcast.heading}
          </h2>
          <p className="text-primary text-lg font-medium mb-4">{podcast.tagline}</p>
          <p className="text-base italic text-secondary">{podcast.hook}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-5 text-gray-600 leading-relaxed text-base mb-12"
        >
          {podcast.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h3 className="text-xl font-bold text-secondary mb-5">
              {podcast.discoverHeading}
            </h3>
            <ul className="space-y-3">
              {podcast.discover.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h3 className="text-xl font-bold text-secondary mb-5">
              {podcast.guestsHeading}
            </h3>
            <ul className="space-y-3">
              {podcast.guests.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-lg font-medium text-secondary mb-6">{podcast.closing}</p>
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 text-base font-semibold gap-2"
          >
            <a
              href={podcast.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-podcast-youtube"
            >
              <Youtube className="w-5 h-5" />
              Watch New Episodes on YouTube
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
