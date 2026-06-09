import React, { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { content } from "../content";
import { blogPosts } from "../postsData";

const base = import.meta.env.BASE_URL;

export default function Post() {
  const params = useParams();
  const slug = params.slug;
  const post = blogPosts.find((p) => p.slug === slug);
  const index = blogPosts.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? blogPosts[index - 1] : null;
  const next = index >= 0 && index < blogPosts.length - 1 ? blogPosts[index + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center px-4 py-24">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-4">Post not found</h1>
            <p className="text-gray-500 mb-8">The article you're looking for doesn't exist.</p>
            <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={`${base}#news-events`}>Back to all posts</a>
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
              data-testid="link-back-posts"
            >
              <ArrowLeft className="w-4 h-4" />
              All posts
            </a>
            <div className="flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest mb-4">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-secondary leading-tight">
              {post.title}
            </h1>
          </div>
        </div>

        {/* Featured image */}
        {post.image && (
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl -mt-0 pt-12">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-secondary/5">
              <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
            </div>
          </div>
        )}

        {/* Article body */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 lg:px-8 max-w-3xl py-12"
        >
          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-secondary prose-p:text-gray-600 prose-p:font-light prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-secondary prose-blockquote:border-l-primary prose-blockquote:bg-primary/5 prose-blockquote:rounded-r-lg prose-blockquote:py-1 prose-blockquote:not-italic prose-img:rounded-xl prose-figure:my-8 prose-figcaption:text-center prose-figcaption:text-gray-400 [&_video]:w-full [&_video]:h-auto [&_video]:rounded-xl [&_.wp-video]:!w-full [&_img]:mx-auto"
            dangerouslySetInnerHTML={{ __html: post.html }}
            data-testid="post-content"
          />

          <div className="mt-10 pt-6 border-t border-secondary/10 text-sm text-gray-400">
            Originally published on{" "}
            <a
              href={post.sourceUrl}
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
                href={`/posts/${prev.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow"
                data-testid="link-prev-post"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                  <ArrowLeft className="w-3 h-3" /> Newer post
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
                href={`/posts/${next.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-secondary/10 bg-white p-5 hover:shadow-md transition-shadow sm:text-right"
                data-testid="link-next-post"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 sm:justify-end">
                  Older post <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {next.title}
                </span>
              </Link>
            )}
          </div>

          <div className="mt-12 text-center bg-secondary rounded-3xl px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
              Want Shoba to speak at your event?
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
