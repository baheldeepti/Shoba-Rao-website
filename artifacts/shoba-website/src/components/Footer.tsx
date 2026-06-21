import React from "react";
import { content } from "../content";
import { Facebook, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 lg:px-8 py-10">
        {/* Brand row */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <span className="text-lg font-bold tracking-tight whitespace-nowrap">{content.global.name}</span>
          <div className="hidden md:block flex-1 h-px bg-white/20" />
          <div className="flex items-center gap-4">
            {[
              { href: content.global.socialLinks.facebook, Icon: Facebook, label: "Facebook" },
              { href: content.global.socialLinks.twitter, Icon: Twitter, label: "Twitter" },
              { href: content.global.socialLinks.linkedin, Icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/80 hover:text-white transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <p>&copy; {new Date().getFullYear()} {content.global.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
