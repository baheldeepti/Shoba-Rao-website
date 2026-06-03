import React from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export function Book() {
  return (
    <section id="book" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Decorative abstract elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative mx-auto max-w-md lg:max-w-full">
              {/* Image resembling a book cover */}
              <div className="aspect-[2/3] rounded-sm shadow-2xl overflow-hidden border-4 border-white/10 relative group">
                <img 
                  src={content.book.image} 
                  alt={content.book.heading} 
                  className="w-full h-full object-cover"
                />
                {/* Book spine effect */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Badge */}
              <div className="absolute -top-6 -right-6 bg-accent text-accent-foreground w-24 h-24 rounded-full flex items-center justify-center font-bold text-center p-2 shadow-lg transform rotate-12">
                Available Now
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 order-1 lg:order-2 lg:pl-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-foreground mb-8 text-sm font-medium tracking-wide uppercase">
              <BookOpen className="w-4 h-4 text-primary" />
              Latest Book
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              {content.book.heading}
            </h2>
            
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              {content.book.description}
            </p>
            
            <blockquote className="border-l-4 border-accent pl-6 py-2 mb-10 text-white/90 italic text-lg font-serif">
              {content.book.testimonial}
            </blockquote>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-full" asChild>
                <a href={content.global.amazonBookUrl} target="_blank" rel="noopener noreferrer">
                  Buy on Amazon
                </a>
              </Button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
