import { motion } from "framer-motion";
import { Link } from "wouter";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Keynotes() {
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
              <Link href={`/keynotes/${keynote.slug}`} className="relative aspect-video overflow-hidden block">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={keynote.image}
                  alt={keynote.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 z-20 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-secondary uppercase tracking-wider">
                  {keynote.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <Link href={`/keynotes/${keynote.slug}`}>
                  <h3 className="text-xl font-serif font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                    {keynote.title}
                  </h3>
                </Link>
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
                        style={{ borderColor: "rgba(116,184,185,0.45)", background: "rgba(116,184,185,0.08)" }}
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  <Button
                    asChild
                    className="w-full rounded-full bg-secondary text-white hover:bg-secondary/90 group/btn"
                    data-testid={`button-learn-more-${keynote.id}`}
                  >
                    <Link href={`/keynotes/${keynote.slug}`}>
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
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
    </section>
  );
}
