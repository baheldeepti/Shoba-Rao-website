import React from "react";
import { motion } from "framer-motion";
import { Check, Users, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "../../content";
import collageWide from "@assets/Logo_with_SS_1784088002885.png";
import collageSudha from "@assets/Sudha_logo_1784087970502.png";
import collageSneha from "@assets/sneha-logo_1784087986551.png";
import collageGloria from "@assets/Glorialogo_1784088014716.png";
import collageJamie from "@assets/Jamielogo_1784089967876.png";

const podcast = content.shobasPodcast;

const introUrl = "https://youtu.be/xa7joWPUSwQ?si=h00I4G49KSy96Pwx";

const collage = [
  {
    src: collageSudha,
    alt: "The Wellness Circuit episode with guest Sudha Rajagopalan",
    url: "https://youtu.be/mn8AvsER2DI?si=SvIGj1n1Xd9b02SN",
  },
  {
    src: collageSneha,
    alt: "The Wellness Circuit episode with guest Sneha Airani",
    url: "https://youtu.be/ZOSX8AAsT9E?si=ZoGmI5kMDgxQ-xqR",
  },
  {
    src: collageJamie,
    alt: "The Wellness Circuit episode with guest Jamie Imhof",
    url: "https://youtu.be/iFi9mkTm1pQ?si=Dipsb3fu39H4jRrb",
  },
  {
    src: collageGloria,
    alt: "The Wellness Circuit episode with guest Gloria Gene Moore",
    url: null,
  },
];

export function ShobasPodcast() {
  return (
    <section id="shobas-podcast" className="py-24 bg-[#F1F1F1]">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-14">
          {/* Left — Collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <a
              href={introUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid="link-podcast-intro"
            >
              <img
                src={collageWide}
                alt="The Wellness Circuit podcast hosted by Shoba and Sudha — watch the introduction"
                className="w-full h-auto"
              />
            </a>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {collage.map(({ src, alt, url }) =>
                url ? (
                  <a
                    key={alt}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <img src={src} alt={alt} className="w-full h-full object-cover" />
                  </a>
                ) : (
                  <div key={alt} className="rounded-xl overflow-hidden shadow-md">
                    <img src={src} alt={alt} className="w-full h-full object-cover" />
                  </div>
                ),
              )}
            </div>
          </motion.div>

          {/* Right — Intro */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">
              {podcast.heading}
            </h2>
            <p className="text-primary text-lg font-medium mb-4">{podcast.tagline}</p>
            <p className="text-base italic text-secondary mb-6">{podcast.hook}</p>
            <div className="space-y-5 text-gray-600 leading-relaxed text-base">
              {podcast.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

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
