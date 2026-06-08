import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { ArrowRight, X, Check, Play, ExternalLink } from "lucide-react";

type Keynote = (typeof content.keynotes.items)[number];

function KeynoteModal({ keynote, onClose }: { keynote: Keynote; onClose: () => void }) {
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const titleId = `keynote-title-${keynote.id}`;

  React.useEffect(() => {
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid="modal-keynote"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-3xl overflow-hidden w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl"
      >
        {/* Header image */}
        <div className="relative h-44 shrink-0 overflow-hidden">
          <img src={keynote.image} alt={keynote.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent" />
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-secondary hover:bg-white transition-colors"
            aria-label="Close"
            data-testid="button-close-keynote"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <span className="text-xs font-semibold text-white/80 uppercase tracking-widest block mb-1">{keynote.category}</span>
            <h3 id={titleId} className="text-2xl font-serif font-bold text-white leading-tight">{keynote.title}</h3>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="p-7 overflow-y-auto">
          <p className="text-gray-600 leading-relaxed mb-7 font-light">{keynote.description}</p>

          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Learning Objectives</p>
          <ul className="space-y-4 mb-8">
            {keynote.objectives.map((obj) => (
              <li key={obj.title} className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-secondary leading-snug">{obj.title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mt-0.5 font-light">{obj.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              asChild
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold flex-1"
            >
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book This Keynote
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            {keynote.video && (
              <Button
                asChild
                variant="outline"
                className="rounded-full border-gray-200 text-secondary hover:border-primary hover:text-primary flex-1"
              >
                <a href={keynote.video.url} target="_blank" rel="noopener noreferrer">
                  <Play className="w-4 h-4 mr-2" />
                  Watch a Sample
                  <ExternalLink className="w-3 h-3 ml-2" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Keynotes() {
  const [activeKeynote, setActiveKeynote] = useState<Keynote | null>(null);

  return (
    <section id="keynotes" className="py-24" style={{ background: "#F4F8FF" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-4 block">Speaking Topics</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            {content.keynotes.heading}
          </h2>
          <p className="text-xl text-gray-500 font-light">{content.keynotes.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.keynotes.items.map((keynote, idx) => (
            <motion.div
              key={keynote.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 border border-gray-100 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={keynote.image}
                  alt={keynote.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 z-20 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-secondary uppercase tracking-wider">
                  {keynote.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-xl font-serif font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {keynote.title}
                </h3>
                <p className="text-gray-500 mb-6 flex-1 text-sm leading-relaxed font-light">
                  {keynote.description}
                </p>

                {/* Audience pills */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Best For</p>
                  <div className="flex flex-wrap gap-2">
                    {keynote.audiences.map((audience) => (
                      <span
                        key={audience}
                        className="text-xs font-medium px-3 py-1 rounded-full border text-primary"
                        style={{ borderColor: "rgba(42,173,168,0.35)", background: "rgba(42,173,168,0.06)" }}
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  <Button
                    onClick={() => setActiveKeynote(keynote)}
                    className="w-full rounded-full bg-secondary text-white hover:bg-secondary/90 group/btn"
                    data-testid={`button-learn-more-${keynote.id}`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full rounded-full border-gray-200 text-secondary hover:border-primary hover:text-primary"
                  >
                    <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                      Book This Keynote
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeKeynote && <KeynoteModal keynote={activeKeynote} onClose={() => setActiveKeynote(null)} />}
      </AnimatePresence>
    </section>
  );
}
