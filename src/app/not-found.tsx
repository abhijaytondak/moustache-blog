import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-5">
      <div className="text-center">
        <p className="text-accent text-7xl font-extrabold mb-4">404</p>
        <h1 className="font-heading text-2xl font-bold text-black mb-2 tracking-tight">
          Page not found
        </h1>
        <p className="text-muted text-sm mb-8 font-light">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 bg-black text-white font-medium px-6 py-3 rounded-full hover:bg-black/85 transition-colors active:scale-[0.97]"
        >
          Back to Blog
        </Link>
      </div>
    </div>
  );
}
