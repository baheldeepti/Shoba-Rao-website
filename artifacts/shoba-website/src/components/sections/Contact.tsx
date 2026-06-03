import React, { useState } from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Mail, MessageSquare, Calendar } from "lucide-react";
import { CopyEmail } from "../CopyEmail";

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
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-4 block">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">Let's Connect</h2>
          <p className="text-xl text-gray-500 font-light">Have a question or want to discuss a speaking engagement?</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="bg-secondary px-8 py-7 text-white">
              <h3 className="text-2xl font-serif font-bold mb-1">Send a Message</h3>
              <p className="text-white/70 text-sm">We'll get back to you within 1–2 business days.</p>
            </div>
            <div className="p-8">
              {contactStatus === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="w-14 h-14 text-primary mb-4" />
                  <h4 className="text-2xl font-serif font-bold text-secondary mb-2">Message Sent!</h4>
                  <p className="text-gray-500 mb-8">Thank you for reaching out. We'll be in touch soon.</p>
                  <Button onClick={() => setContactStatus("idle")} variant="outline" className="rounded-full">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-gray-600">Name</label>
                    <Input id="name" required placeholder="Your name" className="rounded-xl border-gray-200 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-medium text-gray-600">Email</label>
                    <Input id="email" type="email" required placeholder="your@email.com" className="rounded-xl border-gray-200 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-sm font-medium text-gray-600">Message</label>
                    <Textarea id="message" required placeholder="How can we help?" rows={5} className="rounded-xl border-gray-200 focus-visible:ring-primary resize-none" />
                  </div>
                  <Button type="submit" className="w-full rounded-full bg-secondary hover:bg-secondary/90" disabled={contactStatus === "submitting"}>
                    {contactStatus === "submitting" ? "Sending..." : "Send Message"}
                    <MessageSquare className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Direct contact */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <h3 className="text-xl font-serif font-bold text-secondary mb-6">Connect Directly</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email</p>
                    <CopyEmail variant="link" />
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Booking</p>
                    <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm px-5 py-2 h-auto font-semibold">
                      <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                        Schedule on Calendly
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-secondary rounded-3xl p-8 text-white">
              <h3 className="text-xl font-serif font-bold text-white mb-2">Join the Community</h3>
              <p className="text-white/70 text-sm mb-6 font-light">Get insights on self-advocacy, resilience, and navigating healthcare.</p>

              {newsletterStatus === "success" ? (
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                  <p className="text-white font-medium">You're subscribed!</p>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                  <Input required placeholder="First Name" className="rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white" />
                  <Input type="email" required placeholder="Email Address" className="rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white" />
                  <Button type="submit" className="w-full rounded-full bg-primary text-white hover:bg-primary/90 mt-1 font-semibold" disabled={newsletterStatus === "submitting"}>
                    {newsletterStatus === "submitting" ? "Subscribing..." : "Subscribe"}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
