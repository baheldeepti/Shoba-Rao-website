import React, { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { content } from "../content";
import { Button } from "@/components/ui/button";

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Name */}
          <a href="#home" className="text-2xl font-serif font-bold text-secondary">
            {content.global.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              <Button asChild variant="outline" className="text-secondary border-secondary/20 hover:bg-secondary/5">
                <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba
                </a>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-background border-b border-border shadow-lg p-4 flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-lg font-medium text-foreground py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
            <Button asChild variant="outline" className="w-full justify-center">
              <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                Get the Book
              </a>
            </Button>
            <Button asChild className="w-full justify-center bg-accent text-accent-foreground">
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
