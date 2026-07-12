import React, { useState } from "react";
import { motion } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Calendar } from "lucide-react";
import contactImage from "@assets/ContactShobaphoto_1783830658144.png";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n(Please add your message here.)`,
    );
    window.location.href = `mailto:${content.global.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Decorative illustration */}
          <div className="relative min-h-[260px] md:min-h-full">
            <img
              src={contactImage}
              alt="Shoba Rao speaking on stage"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>

          {/* Form panel */}
          <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3 text-center">Contact Shoba</h2>
            <p className="text-secondary font-medium text-center mb-2">
              Ready to inspire your audience to take control of their health, career, and future?
            </p>
            <p className="text-gray-500 italic text-center mb-4">
              Let's discuss your event.
            </p>
            <a
              href={`mailto:${content.global.email}`}
              className="inline-flex items-center justify-center gap-2 text-primary font-medium hover:underline mb-4"
            >
              <Mail className="w-4 h-4" />
              {content.global.email}
            </a>
            <a
              href={content.global.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-primary font-medium hover:underline mb-8"
            >
              <Calendar className="w-4 h-4" />
              Schedule a call
            </a>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                aria-label="Name"
                className="rounded-full h-12 px-5 border-gray-300 focus-visible:ring-primary"
              />
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email"
                className="rounded-full h-12 px-5 border-gray-300 focus-visible:ring-primary"
              />
              <Button
                type="submit"
                className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-11"
              >
                Send
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
