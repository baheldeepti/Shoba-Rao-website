import { useEffect } from "react";
import { useParams } from "wouter";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!keynote) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center px-4 py-24">
            <h1 className="text-3xl font-bold text-secondary mb-4">Keynote not found</h1>
            <p className="text-gray-500 mb-8">The keynote you're looking for doesn't exist.</p>
            <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
              <a href={`${base}#keynotes`}>Back to all keynotes</a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const directYoutubeId =
    "youtubeId" in keynote.video ? keynote.video.youtubeId : undefined;
  const sampleVideo = keynote.video.slug
    ? videoTalks.find((v) => v.slug === keynote.video.slug)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 lg:px-8 max-w-6xl"
        >
          {/* Title block */}
          <div className="text-center max-w-4xl mx-auto pt-16 pb-8 md:pt-20">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary tracking-tight">
              {keynote.category}
            </h1>
            <p className="mt-4 text-lg md:text-xl font-bold text-secondary">
              {keynote.title}
            </p>
            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              {keynote.description}
            </p>
          </div>

          {/* Learning objectives */}
          <div className="pt-8 pb-14 text-center">
            <Users className="w-12 h-12 text-secondary mx-auto mb-8" strokeWidth={1.75} />
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-12">
              Learning Objectives
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-center">
              {keynote.objectives.map((obj) => (
                <div key={obj.title}>
                  <h3 className="text-base font-bold text-secondary leading-snug mb-3">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{obj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key takeaways / benefits */}
          {keynote.benefits.length > 0 && (
            <div className="max-w-4xl mx-auto pb-14">
              <div className="h-px bg-secondary/20 mb-12" />
              {keynote.benefitsHeading && (
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-12 text-center">
                  {keynote.benefitsHeading}
                </h2>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {keynote.benefits.map((benefit) => (
                  <div key={benefit.title}>
                    <h3 className="text-xl font-bold text-secondary mb-3">{benefit.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sample video */}
          {directYoutubeId ? (
            <div className="max-w-4xl mx-auto pb-20">
              <div className="h-px bg-secondary/20 mb-12" />
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${directYoutubeId}`}
                  title={keynote.video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="keynote-video-player"
                />
              </div>
            </div>
          ) : sampleVideo ? (
            <div className="max-w-4xl mx-auto pb-20">
              <div className="h-px bg-secondary/20 mb-12" />
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg">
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
            </div>
          ) : null}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
