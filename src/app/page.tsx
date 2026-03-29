import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data";
import FeaturedPost from "@/components/FeaturedPost";
import BlogCard from "@/components/BlogCard";

export default function HomePage() {
  const featured = blogPosts.find((p) => p.featured)!;
  const recent = blogPosts.filter((p) => p.slug !== featured.slug).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-[0.15]">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=60"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24 md:py-32 lg:py-36 text-center">
          <span className="animate-fade-up inline-block text-accent text-[11px] font-semibold uppercase tracking-[0.25em] mb-5">
            Stories from the Road
          </span>
          <h1 className="animate-fade-up delay-100 font-heading text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] mb-5 tracking-tight">
            Travel. Stay. <br className="hidden sm:block" />
            <span className="text-white/40">Tell the Story.</span>
          </h1>
          <p className="animate-fade-up delay-200 text-white/45 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed font-light">
            Backpacker guides, hostel reviews, hidden gems, and everything
            you need to explore India on your own terms.
          </p>
          <div className="animate-fade-up delay-300">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 bg-accent text-white font-medium px-8 py-3.5 rounded-full hover:bg-accent-hover transition-all duration-200 active:scale-[0.97] shadow-[0_4px_20px_rgba(232,99,58,0.35)]"
            >
              Read the Blog
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 -mt-8 relative z-10 mb-20 md:mb-24">
        <FeaturedPost post={featured} />
      </section>

      {/* Recent Posts */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-24 md:pb-32">
        <div className="flex items-end justify-between mb-10 md:mb-12">
          <div>
            <span className="text-accent text-[11px] font-semibold uppercase tracking-[0.2em] mb-2 block">
              Latest
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-black tracking-tight">
              Recent Stories
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-black hover:text-accent transition-colors duration-200 hidden sm:flex items-center gap-1"
          >
            View All
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {recent.map((post, i) => (
            <div
              key={post.slug}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <BlogCard post={post} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent"
          >
            View all stories
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-black">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16 md:py-20 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
            Never Miss a Story
          </h2>
          <p className="text-white/40 text-sm md:text-base max-w-md mx-auto mb-8 font-light leading-relaxed">
            Join 10,000+ travellers getting weekly guides, hostel deals,
            and hidden gems from across India.
          </p>
          <div className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/10 transition-all duration-200"
            />
            <button className="bg-accent hover:bg-accent-hover text-white text-sm font-medium px-6 py-3 rounded-xl transition-colors duration-200 whitespace-nowrap active:scale-[0.97]">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
