import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Keynotes } from "@/components/sections/Keynotes";
import { Book } from "@/components/sections/Book";
import { Resources } from "@/components/sections/Resources";
import { Vani } from "@/components/sections/Vani";
import { ShobasPodcast } from "@/components/sections/ShobasPodcast";
import { SpeakerSheet } from "@/components/sections/SpeakerSheet";
import { NewsEvents } from "@/components/sections/NewsEvents";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Keynotes />
        <Book />
        <Resources />
        <Vani />
        <ShobasPodcast />
        <SpeakerSheet />
        <NewsEvents />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
