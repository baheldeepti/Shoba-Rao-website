import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { content } from "../../content";
import { Play, Mic, Calendar, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Tab = "videos" | "posts" | "podcasts" | "events";

const tabConfig: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "videos", label: "Videos", icon: <Play className="w-4 h-4" /> },
  { id: "posts", label: "Posts", icon: <FileText className="w-4 h-4" /> },
  { id: "podcasts", label: "Podcasts", icon: <Mic className="w-4 h-4" /> },
  { id: "events", label: "Events", icon: <Calendar className="w-4 h-4" /> },
];

export function NewsEvents() {
  const [activeTab, setActiveTab] = useState<Tab>("videos");

  return (
    <section id="news-events" className="py-24 bg-[#F1F1F1]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            News &amp; Events
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            {content.newsEvents.description}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Tabs */}
          <div className="lg:w-52 shrink-0">
            <div className="flex lg:flex-col gap-1 overflow-x-auto">
              {tabConfig.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  data-testid={`tab-${tab.id}`}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap text-left rounded-lg lg:rounded-none lg:border-l-2 transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-white text-secondary shadow-sm lg:shadow-none lg:border-primary"
                      : "text-gray-500 hover:text-secondary lg:border-transparent"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-0">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {content.newsEvents.videos.map((video, i) => (
                  <motion.div
                    key={video.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      href={`/videos/${video.slug}`}
                      className="group block cursor-pointer"
                      data-testid={`card-video-${i}`}
                    >
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary/10 mb-3 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Play className="w-5 h-5 text-secondary fill-secondary ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-secondary leading-snug group-hover:text-primary transition-colors duration-200">
                        {video.title}
                      </p>
                    </Link>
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
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      href={`/posts/${post.slug}`}
                      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-secondary/5"
                      data-testid={`card-post-${i}`}
                    >
                      <div className="aspect-video overflow-hidden">
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-primary">
                            <FileText className="w-10 h-10 text-white/70" />
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <span className="text-xs font-medium text-gray-400 mb-2">{post.date}</span>
                        <h3 className="text-base font-semibold text-secondary leading-snug group-hover:text-primary transition-colors duration-200 mb-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                          {post.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                          Read more <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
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
                  <motion.div
                    key={pod.slug}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <Link
                      href={`/podcasts/${pod.slug}`}
                      className="group flex items-center gap-5 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md border border-secondary/5 transition-shadow duration-300"
                      data-testid={`card-podcast-${i}`}
                    >
                      <div className="shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-primary/10">
                        {pod.thumbnail ? (
                          <img src={pod.thumbnail} alt={pod.show} className="w-full h-full object-cover" loading="lazy" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Mic className="w-6 h-6 text-primary" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">{pod.show}</p>
                        <h3 className="text-sm font-semibold text-secondary leading-snug group-hover:text-primary transition-colors duration-200">
                          {pod.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 shrink-0 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  </motion.div>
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
              {content.newsEvents.events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                  {content.newsEvents.events.map((event, i) => (
                    <motion.div
                      key={event.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/5"
                      data-testid={`card-event-${i}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 w-14 h-14 rounded-xl bg-secondary flex flex-col items-center justify-center text-white">
                          <span className="text-xs font-semibold uppercase leading-none">{event.month}</span>
                          <span className="text-xl font-bold leading-none mt-0.5">{event.day}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-secondary leading-snug mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-500">{event.location}</p>
                          {event.description && (
                            <p className="text-sm text-gray-500 mt-2">{event.description}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="max-w-2xl mx-auto text-center bg-white rounded-3xl border border-secondary/5 shadow-sm px-8 py-16">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Calendar className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">
                    No upcoming events scheduled
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    Shoba speaks at healthcare conferences, corporate events, women's leadership summits,
                    and patient advocacy groups worldwide. Want her at yours?
                  </p>
                  <Button
                    asChild
                    className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 px-7 h-12"
                  >
                    <a href={content.global.calendlyUrl} target="_blank" rel="noopener noreferrer">
                      Book Shoba to Speak
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              )}
            </motion.div>
          )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
