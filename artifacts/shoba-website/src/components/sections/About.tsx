import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={content.about.image} 
                alt="Shoba Rao portrait" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-accent/20 rounded-full blur-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-8">
              {content.about.heading}
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p className="text-xl text-foreground font-medium border-l-4 border-primary pl-6 py-2">
                Shoba Rao empowers people to advocate for themselves — in healthcare, at work, and in life.
              </p>
              
              <p>
                {content.about.bio}
              </p>
              
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <a href={`mailto:${content.global.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Email Shoba
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
