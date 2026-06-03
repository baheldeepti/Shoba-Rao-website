import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import shobaPortrait from "@assets/shoba-blue-portrait.png";

const badges = ["TEDx Speaker", "3× Cancer Survivor", "Stanford Engineer"];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20">
      {/* Subtle background blob */}
      <div
        className="absolute top-0 right-0 w-[60%] h-full pointer-events-none"
        style={{ background: "linear-gradient(135deg, #F4F8FF 0%, #EBF4F4 100%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(42,173,168,0.08) 0%, transparent 70%)" }}
      />

      <div className="container relative z-10 mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left — Text */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {badges.map((b) => (
                <span
                  key={b}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border text-primary"
                  style={{ borderColor: "rgba(42,173,168,0.4)", background: "rgba(42,173,168,0.06)" }}
                >
                  {b}
                </span>
              ))}
            </div>

            <h1 className="text-[64px] md:text-[80px] lg:text-[88px] font-serif font-bold text-secondary leading-[1.02] mb-6 tracking-tight">
              Advocate<br />
              for{" "}
              <em className="text-primary not-italic" style={{ fontStyle: "italic" }}>yourself.</em>
            </h1>

            <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-lg mb-4 font-light">
              {content.hero.tagline}
            </p>

            {/* TEDx title strip */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-10">
              {content.hero.title.split(" · ").map((part, i, arr) => (
                <React.Fragment key={part}>
                  {part.startsWith("TEDx") ? (
                    <span className="inline-flex items-baseline">
                      <span
                        className="inline-block px-2 py-0.5 text-white font-extrabold text-xs tracking-tight"
                        style={{ background: "#E62B1E", fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}
                      >
                        TED<span style={{ fontWeight: 300 }}>x</span>
                      </span>
                      <span className="text-xs font-semibold text-primary ml-1 uppercase tracking-widest">{part.slice(4)}</span>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{part}</span>
                  )}
                  {i < arr.length - 1 && <span className="text-gray-300 text-xs">·</span>}
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg"
              >
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba →
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-8 py-6 text-base font-medium border-gray-200 text-secondary hover:border-primary hover:text-primary"
              >
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-8 border-t border-gray-100">
              {content.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl md:text-4xl font-serif font-bold text-secondary">{stat.value}</div>
                  <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Portrait + floating cards */}
          <motion.div
            className="lg:col-span-6 flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <div className="relative" style={{ width: 440, height: 580 }}>
              {/* Teal blob behind portrait */}
              <div
                className="absolute inset-0 rounded-[40px]"
                style={{ background: "rgba(42,173,168,0.12)", transform: "translate(12px, 12px)" }}
              />

              {/* Portrait */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden shadow-2xl">
                <img
                  src={shobaPortrait}
                  alt="Shoba Rao"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating card — Latest Talk */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -left-12 top-16 bg-white rounded-2xl shadow-xl p-4 w-52 border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary text-sm font-bold">✦</span>
                  </div>
                  <span className="text-xs font-semibold text-secondary">Latest Talk</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">TEDx — The Power of Self-Advocacy in Healthcare</p>
              </motion.div>

              {/* Floating card — Stat */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="absolute -right-6 bottom-24 bg-secondary rounded-2xl shadow-xl p-5 w-40 text-white"
              >
                <div className="text-4xl font-serif font-bold">10k+</div>
                <div className="text-xs opacity-70 tracking-wider uppercase mt-1">Lives Empowered</div>
              </motion.div>

              {/* Floating card — Book */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -left-8 bottom-8 bg-accent rounded-2xl shadow-lg p-4 w-44"
              >
                <div className="text-xs font-semibold text-white uppercase tracking-wider">New Book</div>
                <div className="text-base font-serif font-bold text-white mt-1 leading-tight">My Race Against Death</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
