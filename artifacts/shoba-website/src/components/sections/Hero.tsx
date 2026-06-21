import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";

const base = import.meta.env.BASE_URL;

export function Hero() {
  const splitToken = " She fervently believes";
  const [intro, after] = content.about.bio.split(splitToken);
  const second = after ? splitToken.trim() + after : "";

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={content.hero.image}
          alt="Shoba Rao speaking on the TEDx stage"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 38%, rgba(0,0,0,0.4) 68%, rgba(0,0,0,0.15) 100%)",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-32 pb-20">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            {content.global.name}
          </h1>

          <p className="text-sm md:text-base text-white/85 leading-relaxed mb-4">{intro}</p>

          {second && (
            <p className="text-sm md:text-base text-white/85 leading-relaxed mb-7">{second}</p>
          )}

          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-full px-7 text-sm font-semibold bg-[#F1F1F1] text-secondary hover:bg-[#e6e6e6]"
            >
              <a href={`${base}#about`}>Learn More</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
