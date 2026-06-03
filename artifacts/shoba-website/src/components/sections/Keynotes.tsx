import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, ArrowRight } from "lucide-react";

export function Keynotes() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="keynotes" className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            {content.keynotes.heading}
          </h2>
          <p className="text-xl text-muted-foreground">
            {content.keynotes.description}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {content.keynotes.items.map((keynote) => (
            <motion.div key={keynote.id} variants={itemVariants}>
              <Card className="h-full flex flex-col overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
                  <img 
                    src={keynote.image} 
                    alt={keynote.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                
                <CardContent className="flex-1 flex flex-col p-8">
                  <h3 className="text-2xl font-serif font-bold text-secondary mb-4 group-hover:text-primary transition-colors">
                    {keynote.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-8 flex-1">
                    {keynote.description}
                  </p>
                  
                  <div className="mb-8">
                    <div className="flex items-center gap-2 mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
                      <Users className="w-4 h-4 text-primary" />
                      Best For
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {keynote.audiences.map((audience, idx) => (
                        <span key={idx} className="text-xs font-medium bg-background px-3 py-1 rounded-full text-muted-foreground border border-border">
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button asChild className="w-full mt-auto bg-secondary text-secondary-foreground hover:bg-secondary/90 group" variant="default">
                    <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                      Book This Keynote
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
