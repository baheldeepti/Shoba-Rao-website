import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, Facebook, Twitter, Linkedin } from "lucide-react";
import { content } from "../content";
import { Button } from "@/components/ui/button";

const base = import.meta.env.BASE_URL;

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Shoba", href: "#about" },
  { name: "Keynotes", href: "#keynotes" },
  { name: "Shoba's Book", href: "#book" },
  { name: "Resources", href: "#resources" },
  { name: "Vaani App", href: "#vani" },
  { name: "Posts & Events", href: "#news-events" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  { href: content.global.socialLinks.facebook, Icon: Facebook, label: "Facebook" },
  { href: content.global.socialLinks.twitter, Icon: Twitter, label: "Twitter" },
  { href: content.global.socialLinks.linkedin, Icon: Linkedin, label: "LinkedIn" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent only over the dark homepage hero; solid navy elsewhere.
  const transparent = location === "/" && !scrolled;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top social bar */}
      <div className="bg-black text-white/75">
        <div className="container mx-auto px-4 lg:px-8 flex justify-end items-center h-9 gap-5">
          {socials.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:text-white transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`transition-colors duration-300 ${
          transparent ? "bg-secondary/25 backdrop-blur-sm" : "bg-secondary shadow-lg"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href={`${base}#home`} className="flex items-center">
              <img src={content.global.logoWhite} alt="Shoba Rao" className="h-10 w-auto" />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`${base}${link.href}`}
                  className="text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <Button
                asChild
                size="sm"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-5"
              >
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba
                </a>
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-secondary border-t border-white/10 px-4 py-6 shadow-lg">
            <ul className="space-y-1 mb-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={`${base}${link.href}`}
                    className="block px-4 py-2.5 rounded-lg text-white/85 hover:bg-white/10 hover:text-white transition-colors font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <Button
                asChild
                className="w-full justify-center rounded-full bg-primary text-primary-foreground font-semibold"
              >
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full justify-center rounded-full border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
