import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-20" />
        <img 
          src={content.hero.image} 
          alt="Shoba Rao on TEDx stage" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container relative z-30 mx-auto px-4 lg:px-8 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
              {content.global.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-8">
              {content.hero.title.split(" · ").map((part, i, arr) => (
                <React.Fragment key={part}>
                  {part.startsWith("TEDx") ? (
                    <span className="inline-flex items-baseline gap-0 text-xl md:text-2xl font-medium tracking-wide uppercase">
                      <span
                        className="inline-block px-2 py-0.5 text-white font-extrabold tracking-tight"
                        style={{ background: "#E62B1E", fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", letterSpacing: "0.02em" }}
                      >
                        TED
                        <span style={{ fontWeight: 300 }}>x</span>
                      </span>
                      <span className="text-primary ml-1.5">{part.slice(4)}</span>
                    </span>
                  ) : (
                    <span className="text-xl md:text-2xl font-medium text-primary tracking-wide uppercase">{part}</span>
                  )}
                  {i < arr.length - 1 && (
                    <span className="text-primary/60 text-xl md:text-2xl font-medium">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-lg md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              {content.hero.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button size="lg" className="text-lg px-10 py-6 bg-accent text-accent-foreground hover:bg-accent/90 rounded-full w-full sm:w-auto" asChild>
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Shoba
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-white text-white hover:bg-white/10 hover:text-white rounded-full w-full sm:w-auto backdrop-blur-sm bg-transparent" asChild>
              <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                Get the Book
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur border-t border-border/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            {content.hero.stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
