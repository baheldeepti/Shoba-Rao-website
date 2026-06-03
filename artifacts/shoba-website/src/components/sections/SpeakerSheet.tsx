import React from "react";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import speakerImg from "@assets/shoba-tedx.jpg";

export function SpeakerSheet() {
  return (
    <section id="speaker-sheet" className="relative py-0 overflow-hidden min-h-[420px] flex items-center">
      <div className="absolute inset-0">
        <img
          src={speakerImg}
          alt="Shoba Rao on stage"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-3">Speaker Resources</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Download Speaker Sheet
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Get Shoba's full speaker profile — keynote topics, testimonials, bio, and booking details — all in one polished PDF.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-secondary hover:bg-white/90 rounded-full px-8 text-base font-semibold gap-2"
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
              className="group relative block w-52 cursor-pointer"
            >
              <div className="bg-white rounded-xl shadow-2xl p-4 rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <div className="bg-muted rounded-lg p-3 mb-3 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-secondary leading-tight">Shoba Rao</p>
                    <p className="text-xs text-muted-foreground leading-tight">Speaker Profile</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {["Self-Advocacy for Health", "Self-Advocacy at Work", "Women Empowerment & Advocacy"].map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <p className="text-xs text-muted-foreground">{topic}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground italic line-clamp-2">"Awfully inspiring is an understatement!"</p>
                </div>
              </div>
              <div className="mt-3 flex justify-center">
                <span className="text-xs text-white/70 group-hover:text-white transition-colors flex items-center gap-1">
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
