import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/data";

interface BlogCardProps {
  post: BlogPost;
  /** horizontal layout — used for editorial emphasis on first card */
  variant?: "default" | "horizontal";
}

export default function BlogCard({ post, variant = "default" }: BlogCardProps) {
  if (variant === "horizontal") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block card-hover">
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-light-gray/20 grid grid-cols-1 sm:grid-cols-2">
          {/* Image */}
          <div className="img-hover-zoom aspect-[16/10] sm:aspect-auto relative">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
              <span className="bg-white/90 backdrop-blur-sm text-black text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                {post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs text-muted mb-3">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span className="w-0.5 h-0.5 bg-muted/60 rounded-full" />
              <span>{post.readTime}</span>
            </div>

            <h3 className="font-heading text-lg sm:text-xl font-bold text-black leading-snug mb-3 group-hover:text-accent transition-colors duration-200 line-clamp-2 tracking-tight">
              {post.title}
            </h3>

            <p className="text-sm text-black/50 leading-relaxed line-clamp-2 mb-4 font-light">
              {post.excerpt}
            </p>

            {/* Author */}
            <div className="flex items-center gap-2.5 mt-auto pt-4 border-t border-black/5">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={28}
                height={28}
                className="rounded-full"
              />
              <span className="text-xs font-medium text-black/60">{post.author.name}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block card-hover">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/[0.06] h-full flex flex-col">
        {/* Image */}
        <div className="img-hover-zoom aspect-[16/10] relative">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-black text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
              {post.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 flex flex-col flex-1">
          <div className="flex items-center gap-3 text-xs text-muted mb-3">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span className="w-0.5 h-0.5 bg-muted/60 rounded-full" />
            <span>{post.readTime}</span>
          </div>

          <h3 className="font-heading text-lg font-bold text-black leading-snug mb-2.5 group-hover:text-accent transition-colors duration-200 line-clamp-2 tracking-tight">
            {post.title}
          </h3>

          <p className="text-sm text-black/50 leading-relaxed line-clamp-2 font-light">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-2.5 mt-auto pt-5 border-t border-black/5">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={28}
              height={28}
              className="rounded-full"
            />
            <span className="text-xs font-medium text-black/60">{post.author.name}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
