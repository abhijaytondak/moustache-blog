import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/data";

export default function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[16/9] md:aspect-[2/1] lg:aspect-[21/9]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.03]"
          sizes="100vw"
          priority
        />
        {/* Gradient — stronger on mobile for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent sm:from-black/75 sm:via-black/25" />

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 lg:p-12">
          <span className="inline-block bg-accent text-white text-[11px] font-semibold px-3.5 py-1 rounded-full mb-4 uppercase tracking-wide">
            {post.category}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-[1.15] mb-3 max-w-3xl tracking-tight">
            {post.title}
          </h2>
          <p className="text-white/65 text-sm md:text-base max-w-2xl leading-relaxed line-clamp-2 hidden sm:block font-light">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-4 md:mt-5">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={32}
              height={32}
              className="rounded-full ring-2 ring-white/20"
            />
            <div className="text-white/70 text-xs md:text-sm font-light">
              <span className="font-medium text-white">{post.author.name}</span>
              <span className="mx-2 text-white/30">/</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </time>
              <span className="mx-2 text-white/30">/</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
