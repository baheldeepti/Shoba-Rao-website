import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { content } from "../content";
import { Button } from "@/components/ui/button";

const base = import.meta.env.BASE_URL;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Keynotes", href: "#keynotes" },
    { name: "Book", href: "#book" },
    { name: "Resources", href: "#resources" },
    { name: "Vani App", href: "#vani" },
    { name: "Speaker Sheet", href: "#speaker-sheet" },
    { name: "News & Events", href: "#news-events" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href={`${base}#home`} className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-sm group-hover:bg-primary/90 transition-colors">
              <span className="text-white font-serif text-xl font-bold leading-none">S</span>
            </div>
            <span className="text-xl font-serif font-bold text-secondary">Shoba Rao</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.filter(l => l.name !== "Home").map((link) => (
              <a
                key={link.name}
                href={`${base}${link.href}`}
                className="text-sm font-medium text-gray-500 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild variant="outline" size="sm" className="rounded-full border-gray-200 text-gray-600 hover:border-primary hover:text-primary">
              <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                Get the Book
              </a>
            </Button>
            <Button asChild size="sm" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm font-semibold px-5">
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Shoba
              </a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-6 shadow-lg">
          <ul className="space-y-1 mb-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`${base}${link.href}`}
                  className="block px-4 py-2.5 rounded-lg text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
            <Button asChild variant="outline" className="w-full justify-center rounded-full border-gray-200">
              <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                Get the Book
              </a>
            </Button>
            <Button asChild className="w-full justify-center rounded-full bg-accent text-accent-foreground font-semibold">
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Shoba
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
