import React, { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { content } from "../content";
import { videoTalks } from "../videosData";

const base = import.meta.env.BASE_URL;

export default function Video() {
  const params = useParams();
  const slug = params.slug;
  const video = videoTalks.find((v) => v.slug === slug);
  const index = videoTalks.findIndex((v) => v.slug === slug);
  const prev = index > 0 ? videoTalks[index - 1] : null;
  const next = index >= 0 && index < videoTalks.length - 1 ? videoTalks[index + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!video) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center px-4 py-24">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-4">Video not found</h1>
            <p className="text-gray-500 mb-8">The video you're looking for doesn't exist.</p>
            <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={`${base}#news-events`}>Back to all videos</a>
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
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl py-10">
          <a
            href={`${base}#news-events`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors mb-6"
            data-testid="link-back-videos"
          >
            <ArrowLeft className="w-4 h-4" />
            All videos
          </a>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Player */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg">
              {video.youtubeId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="video-player"
                />
              ) : video.mp4Url ? (
                <video
                  className="w-full h-full"
                  src={video.mp4Url}
                  poster={video.thumbnail}
                  controls
                  playsInline
                  data-testid="video-player"
                />
              ) : (
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
              )}
            </div>

            {/* Meta */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                <Calendar className="w-3.5 h-3.5" />
                {video.date}
              </div>
              <h1 className="text-2xl md:text-4xl font-serif font-bold text-secondary leading-tight">
                {video.title}
              </h1>
            </div>

            {/* Description */}
            {video.html && video.html.replace(/<[^>]+>/g, "").trim() && (
              <div
                className="prose prose-lg max-w-none mt-6 prose-headings:font-serif prose-headings:text-secondary prose-p:text-gray-600 prose-p:font-light prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-secondary prose-li:text-gray-600 prose-li:font-light"
                dangerouslySetInnerHTML={{ __html: video.html }}
                data-testid="video-content"
              />
            )}

            <div className="mt-8 pt-6 border-t border-secondary/10 text-sm text-gray-400">
              Originally published on{" "}
              <a
                href={video.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                shobarao.com
              </a>
            </div>
          </motion.div>

          {/* Prev / Next */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            {prev ? (
              <Link
                href={`/videos/${prev.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow"
                data-testid="link-prev-video"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                  <ArrowLeft className="w-3 h-3" /> Previous video
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={`/videos/${next.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow sm:text-right"
                data-testid="link-next-video"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 sm:justify-end">
                  Next video <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {next.title}
                </span>
              </Link>
            )}
          </div>

          <div className="mt-12 text-center bg-secondary rounded-3xl px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
              Bring Shoba to your stage
            </h2>
            <p className="text-white/70 font-light mb-8 max-w-md mx-auto">
              Book a keynote or workshop to share her story of self-advocacy and resilience with your audience.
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
