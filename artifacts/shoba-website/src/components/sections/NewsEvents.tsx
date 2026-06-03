import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "../../content";
import { Play, ExternalLink, Mic, Calendar, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";

function VideoModal({ video, onClose }: { video: (typeof content.newsEvents.videos)[0]; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      data-testid="modal-video"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="bg-black rounded-2xl overflow-hidden w-full max-w-3xl shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3 bg-[#1a1a1a]">
          <p className="text-white/80 text-sm font-medium truncate pr-4">{video.title}</p>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors shrink-0" aria-label="Close" data-testid="button-close-video">
            <X className="w-5 h-5" />
          </button>
        </div>
        {video.youtubeId ? (
          <div className="aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        ) : (
          <div className="aspect-video bg-[#111] flex flex-col items-center justify-center gap-4">
            <Play className="w-16 h-16 text-white/30" />
            <p className="text-white/50 text-sm">Video coming soon</p>
            <Button asChild size="sm" className="bg-[#74B8B9] text-white hover:bg-[#74B8B9]/90">
              <a href={video.searchUrl} target="_blank" rel="noopener noreferrer">
                Watch on YouTube <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

type Tab = "videos" | "posts" | "podcasts" | "events";

const tabConfig: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "videos", label: "Videos", icon: <Play className="w-4 h-4" /> },
  { id: "posts", label: "Posts", icon: <FileText className="w-4 h-4" /> },
  { id: "podcasts", label: "Podcasts", icon: <Mic className="w-4 h-4" /> },
  { id: "events", label: "Events", icon: <Calendar className="w-4 h-4" /> },
];

export function NewsEvents() {
  const [activeTab, setActiveTab] = useState<Tab>("videos");
  const [activeVideo, setActiveVideo] = useState<(typeof content.newsEvents.videos)[0] | null>(null);

  return (
    <>
      <section id="news-events" className="py-24 bg-[#faf9f7]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#74B8B9]/15 text-[#234C74] mb-6 text-sm font-medium tracking-wide uppercase">
              <Play className="w-4 h-4 text-[#74B8B9]" />
              News &amp; Events
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#234C74] mb-4">
              Stay in the Loop
            </h2>
            <p className="text-lg text-[#69727D] max-w-2xl">
              {content.newsEvents.description}
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-10 border-b border-[#234C74]/10 overflow-x-auto pb-px">
            {tabConfig.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`tab-${tab.id}`}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? "border-[#74B8B9] text-[#234C74]"
                    : "border-transparent text-[#69727D] hover:text-[#234C74]"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* VIDEOS */}
            {activeTab === "videos" && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {content.newsEvents.videos.map((video, i) => (
                    <motion.div
                      key={video.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className="group cursor-pointer"
                      onClick={() => setActiveVideo(video)}
                      data-testid={`card-video-${i}`}
                    >
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-[#234C74]/10 mb-3 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Play className="w-5 h-5 text-[#234C74] fill-[#234C74] ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-[#234C74] leading-snug group-hover:text-[#74B8B9] transition-colors duration-200">
                        {video.title}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* POSTS */}
            {activeTab === "posts" && (
              <motion.div
                key="posts"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {content.newsEvents.posts.map((post, i) => (
                    <motion.a
                      key={post.title}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#234C74]/5"
                      data-testid={`card-post-${i}`}
                    >
                      {post.image && (
                        <div className="aspect-video overflow-hidden">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        </div>
                      )}
                      <div className="p-6">
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#74B8B9] mb-2 block">{post.date}</span>
                        <h3 className="text-base font-semibold text-[#234C74] leading-snug group-hover:text-[#74B8B9] transition-colors duration-200 mb-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[#69727D] line-clamp-3">{post.excerpt}</p>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#74B8B9] mt-4">
                          Read more <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PODCASTS */}
            {activeTab === "podcasts" && (
              <motion.div
                key="podcasts"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col gap-4 max-w-3xl">
                  {content.newsEvents.podcasts.map((pod, i) => (
                    <motion.a
                      key={pod.title}
                      href={pod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="group flex items-center gap-5 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md border border-[#234C74]/5 transition-shadow duration-300"
                      data-testid={`card-podcast-${i}`}
                    >
                      <div className="shrink-0 w-14 h-14 rounded-xl bg-[#74B8B9]/15 flex items-center justify-center">
                        <Mic className="w-6 h-6 text-[#74B8B9]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#74B8B9] mb-1">{pod.show}</p>
                        <h3 className="text-sm font-semibold text-[#234C74] leading-snug group-hover:text-[#74B8B9] transition-colors duration-200 truncate">
                          {pod.title}
                        </h3>
                        <p className="text-xs text-[#69727D] mt-1">{pod.date}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#69727D] shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}

            {/* EVENTS */}
            {activeTab === "events" && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                  {content.newsEvents.events.map((event, i) => (
                    <motion.div
                      key={event.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-[#234C74]/5"
                      data-testid={`card-event-${i}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 w-14 h-14 rounded-xl bg-[#234C74] flex flex-col items-center justify-center text-white">
                          <span className="text-xs font-semibold uppercase leading-none">{event.month}</span>
                          <span className="text-xl font-bold leading-none mt-0.5">{event.day}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className={`inline-block text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2 ${
                            event.type === "upcoming" ? "bg-[#74B8B9]/15 text-[#234C74]" : "bg-gray-100 text-gray-500"
                          }`}>
                            {event.type === "upcoming" ? "Upcoming" : "Past"}
                          </span>
                          <h3 className="text-base font-semibold text-[#234C74] leading-snug mb-1">{event.title}</h3>
                          <p className="text-sm text-[#69727D]">{event.location}</p>
                          {event.description && (
                            <p className="text-sm text-[#69727D] mt-2">{event.description}</p>
                          )}
                          {event.url && (
                            <a href={event.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#74B8B9] mt-3">
                              Learn more <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
      </AnimatePresence>
    </>
  );
}
