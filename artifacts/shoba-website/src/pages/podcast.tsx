import React, { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Mic, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { content } from "../content";
import { podcastEpisodes } from "../podcastsData";

const base = import.meta.env.BASE_URL;

export default function Podcast() {
  const params = useParams();
  const slug = params.slug;
  const episode = podcastEpisodes.find((p) => p.slug === slug);
  const index = podcastEpisodes.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? podcastEpisodes[index - 1] : null;
  const next = index >= 0 && index < podcastEpisodes.length - 1 ? podcastEpisodes[index + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!episode) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center px-4 py-24">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-4">Episode not found</h1>
            <p className="text-gray-500 mb-8">The podcast you're looking for doesn't exist.</p>
            <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={`${base}#news-events`}>Back to all podcasts</a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Hero header */}
        <div className="bg-[#faf9f7] border-b border-secondary/5">
          <div className="container mx-auto px-4 lg:px-8 py-12 max-w-3xl">
            <a
              href={`${base}#news-events`}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors mb-8"
              data-testid="link-back-podcasts"
            >
              <ArrowLeft className="w-4 h-4" />
              All podcasts
            </a>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="shrink-0 w-28 h-28 rounded-2xl overflow-hidden bg-primary/10 shadow-sm">
                {episode.thumbnail ? (
                  <img src={episode.thumbnail} alt={episode.show} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-widest mb-2">
                  <Mic className="w-3.5 h-3.5" />
                  {episode.show}
                </div>
                <h1 className="text-2xl md:text-4xl font-serif font-bold text-secondary leading-tight mb-3">
                  {episode.title}
                </h1>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {episode.date}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Episode body */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 lg:px-8 max-w-3xl py-12"
        >
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">About this episode</h2>
          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-secondary prose-p:text-gray-600 prose-p:font-light prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-secondary prose-li:text-gray-600 prose-li:font-light prose-img:rounded-xl [&_img]:mx-auto"
            dangerouslySetInnerHTML={{ __html: episode.html }}
            data-testid="podcast-content"
          />

          <div className="mt-10 pt-6 border-t border-secondary/10 text-sm text-gray-400">
            Originally published on{" "}
            <a
              href={episode.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              shobarao.com
            </a>
          </div>
        </motion.article>

        {/* Prev / Next */}
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                href={`/podcasts/${prev.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow"
                data-testid="link-prev-podcast"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                  <ArrowLeft className="w-3 h-3" /> Previous episode
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {prev.show} — {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={`/podcasts/${next.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow sm:text-right"
                data-testid="link-next-podcast"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 sm:justify-end">
                  Next episode <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {next.show} — {next.title}
                </span>
              </Link>
            )}
          </div>

          <div className="mt-12 text-center bg-secondary rounded-3xl px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
              Invite Shoba on your show
            </h2>
            <p className="text-white/70 font-light mb-8 max-w-md mx-auto">
              Book a conversation to bring her story of self-advocacy and resilience to your audience.
            </p>
            <Button
              asChild
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 px-7 h-12"
            >
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Shoba <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
