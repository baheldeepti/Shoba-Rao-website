import React from "react";
import { content } from "../content";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <img src={content.global.logoWhite} alt={content.global.name} className="h-12 mb-6 object-contain" />
            <p className="text-secondary-foreground/80 max-w-md mb-8">
              {content.hero.tagline}
            </p>
            <div className="flex gap-4">
              <a href={content.global.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={content.global.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href={content.global.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`mailto:${content.global.email}`} className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-secondary-foreground/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-secondary-foreground/80 hover:text-white transition-colors">About</a></li>
              <li><a href="#keynotes" className="text-secondary-foreground/80 hover:text-white transition-colors">Keynotes</a></li>
              <li><a href="#book" className="text-secondary-foreground/80 hover:text-white transition-colors">Book</a></li>
              <li><a href="#resources" className="text-secondary-foreground/80 hover:text-white transition-colors">Resources</a></li>
              <li><a href="#contact" className="text-secondary-foreground/80 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Take Action</h3>
            <div className="space-y-4 flex flex-col items-start">
              <Button asChild className="w-full justify-center bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book Shoba
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-center border-secondary-foreground/20 text-white hover:bg-white/10">
                <a href={content.global.amazonBookUrl} target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-secondary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} {content.global.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
