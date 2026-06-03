import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { ExternalLink, Stethoscope, Compass } from "lucide-react";

export function Resources() {
  const icons = [Stethoscope, Compass];

  return (
    <section id="resources" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            {content.resources.heading}
          </h2>
          <p className="text-xl text-muted-foreground">
            {content.resources.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {content.resources.items.map((item, idx) => {
            const Icon = icons[idx] || Stethoscope;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              >
                <Card className="h-full flex flex-col bg-card border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-serif text-secondary mb-2">{item.title}</CardTitle>
                    <CardDescription className="text-sm font-semibold uppercase tracking-wider text-primary">
                      {item.subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full group" variant="outline">
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.cta}
                        <ExternalLink className="w-4 h-4 ml-2 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
