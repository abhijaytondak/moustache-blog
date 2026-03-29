import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/lib/data";
import BlogCard from "@/components/BlogCard";
import ReadingProgress from "@/components/ReadingProgress";
import type { Metadata } from "next";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Moustache Escapes",
      logo: {
        "@type": "ImageObject",
        url: "https://moustache-blog.vercel.app/logo.png",
      },
    },
    keywords: post.tags.join(", "),
  };

  return (
    <div className="min-h-screen bg-sand">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />

      {/* Hero Image */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] max-h-[520px]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        {/* Back button */}
        <Link
          href="/blog"
          className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white transition-all duration-200 shadow-sm"
        >
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      {/* Content Container */}
      <div className="max-w-3xl mx-auto px-5 sm:px-6 -mt-20 relative z-10">
        {/* Article Card */}
        <article className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 md:p-10 pb-0 sm:pb-0 md:pb-0">
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="bg-accent/10 text-accent text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                {post.category}
              </span>
              <span className="text-[11px] text-muted font-light">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="text-muted/40">&middot;</span>
              <span className="text-[11px] text-muted font-light">{post.readTime}</span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-2xl sm:text-3xl md:text-[2.25rem] font-extrabold text-black leading-[1.15] mb-6 tracking-tight">
              {post.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3.5 pb-7 border-b border-black/5">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={44}
                height={44}
                className="rounded-full ring-2 ring-sand"
              />
              <div>
                <p className="text-sm font-semibold text-black">{post.author.name}</p>
                <p className="text-xs text-muted font-light">Travel Writer</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div
            className="prose px-6 sm:px-8 md:px-10 py-8 md:py-10"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="px-6 sm:px-8 md:px-10 pb-8 md:pb-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-black/[0.03] text-black/50 text-xs font-medium px-3.5 py-1.5 rounded-full border border-black/5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* Share bar */}
        <div className="flex items-center justify-center gap-4 py-10">
          <span className="text-xs text-muted uppercase tracking-wider font-medium">Share</span>
          <div className="w-8 h-px bg-light-gray" />
          <div className="flex gap-2.5">
            {[
              { label: "Twitter", path: "M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.43.36a9.72 9.72 0 01-3.07 1.17A4.52 4.52 0 0016.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.73 5.35 4.1 3.56 1.67.83A4.5 4.5 0 001.05 3.1c0 1.57.8 2.95 2.01 3.76a4.48 4.48 0 01-2.04-.57v.06c0 2.19 1.56 4.01 3.63 4.42a4.52 4.52 0 01-2.04.08c.57 1.8 2.24 3.1 4.22 3.14A9.07 9.07 0 010 19.54 12.8 12.8 0 006.92 21c8.3 0 12.84-6.88 12.84-12.84 0-.2 0-.39-.01-.58A9.17 9.17 0 0023 3z" },
              { label: "Facebook", path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07z" },
              { label: "Copy Link", path: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" },
            ].map(({ label, path }) => (
              <button
                key={label}
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-black/8 text-black/30 hover:text-accent hover:border-accent/30 hover:shadow-sm transition-all duration-200"
              >
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d={path} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="pb-20 md:pb-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-accent/40" />
              <h3 className="font-heading text-lg font-bold text-black tracking-tight">
                More in {post.category}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
              {related.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
