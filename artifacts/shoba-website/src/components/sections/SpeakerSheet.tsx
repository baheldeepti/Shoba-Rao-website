import React from "react";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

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
              className="group relative block w-56 cursor-pointer"
            >
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 group-hover:shadow-xl transition-shadow duration-300">
                <div className="bg-[#F1F1F1] rounded-lg p-3 mb-3 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-secondary leading-tight">Shoba Rao</p>
                    <p className="text-xs text-gray-500 leading-tight">Speaker Profile</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {["Self-Advocacy for Health", "Self-Advocacy at Work", "Women Empowerment & Advocacy"].map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <p className="text-xs text-gray-500">{topic}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 italic line-clamp-2">"Awfully inspiring is an understatement!"</p>
                </div>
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
