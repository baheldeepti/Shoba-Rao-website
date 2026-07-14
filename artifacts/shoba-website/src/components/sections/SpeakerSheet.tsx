import React from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import speakerSheetImage from "@assets/Shoba_Rao_-_Speaker_Sheet_1784072496428.png";

export function SpeakerSheet() {
  return (
    <section id="speaker-sheet" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-5">
              Download Speaker Sheet
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Get Shoba's full speaker profile — keynote topics, testimonials, bio, and booking details — all in one polished PDF.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 text-base font-semibold gap-2"
            >
              <a href="/shoba-rao-speaker-profile.pdf" download="Shoba-Rao-Speaker-Profile.pdf">
                <Download className="w-5 h-5" />
                Download PDF
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:justify-end"
          >
            <a
              href="/shoba-rao-speaker-profile.pdf"
              download="Shoba-Rao-Speaker-Profile.pdf"
              className="group relative block w-full max-w-sm cursor-pointer"
            >
              <div className="rounded-xl shadow-lg border border-gray-100 overflow-hidden group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={speakerSheetImage}
                  alt="Shoba Rao speaker sheet"
                  className="w-full h-auto"
                />
              </div>
              <div className="mt-3 flex justify-center">
                <span className="text-xs text-gray-500 group-hover:text-primary transition-colors flex items-center gap-1">
                  <Download className="w-3 h-3" /> Click to download
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
