import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Play } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { content } from "../content";
import { videoTalks } from "../videosData";

const base = import.meta.env.BASE_URL;

export default function Keynote() {
  const params = useParams();
  const slug = params.slug;
  const items = content.keynotes.items;
  const keynote = items.find((k) => k.slug === slug);
  const index = items.findIndex((k) => k.slug === slug);
  const prev = index > 0 ? items[index - 1] : null;
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!keynote) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center px-4 py-24">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-4">Keynote not found</h1>
            <p className="text-gray-500 mb-8">The keynote you're looking for doesn't exist.</p>
            <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={`${base}#keynotes`}>Back to all keynotes</a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const sampleVideo = videoTalks.find((v) => v.slug === keynote.video.slug);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Hero */}
        <div className="relative overflow-hidden" style={{ background: "#F4F8FF" }}>
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl py-12">
            <a
              href={`${base}#keynotes`}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors mb-8"
              data-testid="link-back-keynotes"
            >
              <ArrowLeft className="w-4 h-4" />
              All keynotes
            </a>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-4 block">
              {keynote.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-secondary leading-tight mb-6">
              {keynote.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-3xl">
              {keynote.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-8">
              {keynote.audiences.map((audience) => (
                <span
                  key={audience}
                  className="text-xs font-medium px-3 py-1 rounded-full border text-primary"
                  style={{ borderColor: "rgba(42,173,168,0.35)", background: "rgba(42,173,168,0.06)" }}
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 max-w-4xl py-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Sample video */}
            {sampleVideo && (
              <div className="mb-14">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Watch a Sample</p>
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg">
                  {sampleVideo.youtubeId ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${sampleVideo.youtubeId}`}
                      title={sampleVideo.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      data-testid="keynote-video-player"
                    />
                  ) : sampleVideo.mp4Url ? (
                    <video
                      className="w-full h-full"
                      src={sampleVideo.mp4Url}
                      poster={sampleVideo.thumbnail}
                      controls
                      playsInline
                      data-testid="keynote-video-player"
                    />
                  ) : (
                    <img src={sampleVideo.thumbnail} alt={sampleVideo.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <Link
                  href={`/videos/${sampleVideo.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mt-3"
                  data-testid="link-full-video"
                >
                  <Play className="w-3.5 h-3.5" />
                  Watch the full video
                </Link>
              </div>
            )}

            {/* Learning objectives */}
            <div className="mb-14">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-8">Learning Objectives</h2>
              <ul className="space-y-5">
                {keynote.objectives.map((obj) => (
                  <li key={obj.title} className="flex gap-4">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-base font-semibold text-secondary leading-snug">{obj.title}</p>
                      <p className="text-sm text-gray-500 leading-relaxed mt-1 font-light">{obj.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why it matters */}
            {keynote.benefits.length > 0 && (
              <div className="mb-4">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-8">
                  {keynote.benefitsHeading}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {keynote.benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-secondary/10 bg-white p-6 shadow-sm"
                    >
                      <h3 className="text-lg font-serif font-bold text-secondary mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed font-light">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Prev / Next */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-14">
            {prev ? (
              <Link
                href={`/keynotes/${prev.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow"
                data-testid="link-prev-keynote"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                  <ArrowLeft className="w-3 h-3" /> Previous keynote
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
                href={`/keynotes/${next.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow sm:text-right"
                data-testid="link-next-keynote"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 sm:justify-end">
                  Next keynote <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {next.title}
                </span>
              </Link>
            )}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center bg-secondary rounded-3xl px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">Book Shoba</h2>
            <p className="text-white/70 font-light mb-8 max-w-md mx-auto">
              Book Shoba for an inspiring and empowering speaking engagement today!
            </p>
            <Button
              asChild
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 px-7 h-12"
            >
              <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book This Keynote <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
