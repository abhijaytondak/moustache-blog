"use client";

import { useState } from "react";
import { blogPosts, getPostsByCategory } from "@/lib/data";
import FeaturedPost from "@/components/FeaturedPost";
import BlogCard from "@/components/BlogCard";
import CategoryFilter from "@/components/CategoryFilter";

export default function BlogListingPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const featured = blogPosts.find((p) => p.featured)!;
  const filtered = getPostsByCategory(activeCategory);
  const showFeatured = activeCategory === "All";
  const posts = showFeatured
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  return (
    <div className="min-h-screen bg-sand">
      {/* Header */}
      <section className="bg-black py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <span className="text-accent text-[11px] font-semibold uppercase tracking-[0.25em] mb-3 block">
            The Blog
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-1 mb-4 tracking-tight">
            Stories & Guides
          </h1>
          <p className="text-white/45 text-sm md:text-base max-w-lg mx-auto font-light leading-relaxed">
            Travel tips, hostel reviews, hidden gems, and everything you need to
            explore India like a local.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 md:py-14">
        {/* Categories */}
        <div className="mb-10 md:mb-12">
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* Featured Hero */}
        {showFeatured && (
          <div className="mb-12 md:mb-14 animate-fade-up">
            <FeaturedPost post={featured} />
          </div>
        )}

        {/* Magazine grid: first post gets horizontal treatment */}
        {posts.length > 0 ? (
          <div>
            {/* First post — editorial highlight on larger screens */}
            {posts.length >= 1 && (
              <div className="mb-6 md:mb-7 animate-fade-up">
                <BlogCard post={posts[0]} variant="horizontal" />
              </div>
            )}

            {/* Remaining posts — standard grid */}
            {posts.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                {posts.slice(1).map((post, i) => (
                  <div
                    key={post.slug}
                    className="animate-fade-up"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <BlogCard post={post} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-warm flex items-center justify-center">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-accent">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <h3 className="font-heading text-xl font-bold text-black mb-2 tracking-tight">
              No stories here yet
            </h3>
            <p className="text-muted text-sm font-light">
              Check back soon — new adventures are always brewing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
