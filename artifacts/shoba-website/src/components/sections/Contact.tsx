import React, { useState } from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Mail, MessageSquare } from "lucide-react";

export function Contact() {
  const [contactStatus, setContactStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("submitting");
    setTimeout(() => setContactStatus("success"), 1000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus("submitting");
    setTimeout(() => setNewsletterStatus("success"), 1000);
  };

  return (
    <section id="contact" className="py-24 bg-card relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-background z-0" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full border-border/50 shadow-xl overflow-hidden">
              <div className="bg-secondary p-8 text-white">
                <h2 className="text-3xl font-serif font-bold mb-2">Get in Touch</h2>
                <p className="text-white/80">Have a question or want to discuss a speaking engagement?</p>
              </div>
              <CardContent className="p-8">
                {contactStatus === "success" ? (
                  <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                    <h3 className="text-2xl font-serif font-bold text-secondary mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-8">Thank you for reaching out. We'll be in touch soon.</p>
                    <Button onClick={() => setContactStatus("idle")} variant="outline">
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                      <Input id="name" required placeholder="Your name" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                      <Input id="email" type="email" required placeholder="your@email.com" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                      <Textarea id="message" required placeholder="How can we help?" rows={5} className="bg-background resize-none" />
                    </div>
                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={contactStatus === "submitting"}>
                      {contactStatus === "submitting" ? "Sending..." : "Send Message"}
                      <MessageSquare className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Connect & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {/* Direct Contact Card */}
            <Card className="border-border/50 shadow-md">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-secondary mb-6">Connect Directly</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                      <a href={`mailto:${content.global.email}`} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                        {content.global.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-border">
                    <p className="text-muted-foreground mb-4">Ready to book Shoba for your next event?</p>
                    <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                        Schedule on Calendly
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Card */}
            <Card className="border-border/50 shadow-md bg-secondary text-secondary-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Join the Community</h3>
                <p className="text-secondary-foreground/80 mb-6">Get insights on self-advocacy, resilience, and navigating healthcare.</p>
                
                {newsletterStatus === "success" ? (
                  <div className="flex items-center gap-3 bg-white/10 p-4 rounded-md">
                    <CheckCircle2 className="w-6 h-6 text-accent" />
                    <p className="text-white font-medium">You're subscribed!</p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                    <Input required placeholder="First Name" className="bg-background/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-white" />
                    <Input type="email" required placeholder="Email Address" className="bg-background/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-white" />
                    <Button type="submit" variant="secondary" className="w-full mt-2" disabled={newsletterStatus === "submitting"}>
                      {newsletterStatus === "submitting" ? "Subscribing..." : "Subscribe"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
