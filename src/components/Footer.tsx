import Link from "next/link";
import Image from "next/image";

const EXPLORE_LINKS = [
  "Travel Guides",
  "Hostel Reviews",
  "Hidden Gems",
  "Budget Tips",
  "Adventure",
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Main grid */}
        <div className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand — takes more space */}
          <div className="md:col-span-5">
            <div className="mb-5">
              <Image
                src="/logo.png"
                alt="Moustache Escapes"
                width={140}
                height={42}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm leading-relaxed text-white/50 max-w-xs mb-6">
              India&apos;s favourite community of travellers. Luxurious hostels,
              curated experiences, and stories worth sharing.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-xs font-medium text-white/40 hover:text-white transition-colors duration-200 uppercase tracking-wider"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-[11px] font-semibold text-white/30 mb-5 uppercase tracking-[0.15em]">
              Explore
            </h4>
            <div className="space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item}
                  href="/blog"
                  className="block text-sm text-white/55 hover:text-white transition-colors duration-200"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold text-white/30 mb-5 uppercase tracking-[0.15em]">
              Stay in the Loop
            </h4>
            <p className="text-sm text-white/50 mb-5 leading-relaxed">
              Travel tips and hostel deals, straight to your inbox. No spam, ever.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 min-w-0 bg-white/[0.07] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/60 focus:bg-white/[0.1] transition-all duration-200"
              />
              <button className="bg-accent hover:bg-accent-hover text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors duration-200 whitespace-nowrap active:scale-[0.97]">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Moustache Escapes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
