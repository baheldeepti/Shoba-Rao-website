import React from "react";
import { content } from "../content";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const base = import.meta.env.BASE_URL;

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-serif text-xl font-bold leading-none">S</span>
              </div>
              <span className="text-xl font-serif font-bold text-white">Shoba Rao</span>
            </div>
            <p className="text-secondary-foreground/70 max-w-sm mb-8 text-sm font-light leading-relaxed">
              {content.hero.tagline}
            </p>
            <div className="flex gap-3">
              {[
                { href: content.global.socialLinks.facebook, Icon: Facebook },
                { href: content.global.socialLinks.twitter, Icon: Twitter },
                { href: content.global.socialLinks.linkedin, Icon: Linkedin },
              ].map(({ href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Keynotes", href: "#keynotes" },
                { label: "Book", href: "#book" },
                { label: "Resources", href: "#resources" },
                { label: "Vani App", href: "#vani" },
                { label: "News & Events", href: "#news-events" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={`${base}${link.href}`}
                    className="text-sm text-secondary-foreground/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Take Action */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-6">Take Action</h3>
            <div className="flex flex-col gap-3">
              <Button asChild className="w-full justify-center rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-center rounded-full border-white/20 text-white hover:bg-white/10">
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-foreground/40">
          <p>&copy; {new Date().getFullYear()} {content.global.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
