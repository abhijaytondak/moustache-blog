"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Destinations", href: "/blog" },
  { label: "About", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        mobileOpen
          ? "bg-white"
          : scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
            : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-6 h-16">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 relative">
          <Image
            src="/logo.png"
            alt="Moustache Escapes"
            width={160}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="relative text-sm font-medium text-black/60 px-4 py-2 rounded-lg hover:text-black hover:bg-black/[0.03] transition-all duration-200"
            >
              {label}
            </Link>
          ))}
          <div className="w-px h-5 bg-light-gray mx-2" />
          <Link
            href="/blog"
            className="bg-black text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-black/85 transition-all duration-200 active:scale-[0.97]"
          >
            Book a Stay
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-black hover:bg-black/[0.04] transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            className="transition-transform duration-200"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu — full screen overlay */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-white z-40 transition-all duration-300 ease-out ${
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="px-6 py-8 flex flex-col h-full">
          <div className="space-y-1">
            {NAV_LINKS.map(({ label, href }, i) => (
              <Link
                key={label}
                href={href}
                className="block text-xl font-medium text-black py-4 border-b border-black/5 hover:text-accent transition-colors"
                style={{ animationDelay: `${i * 0.05}s` }}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/blog"
              className="block w-full text-center bg-black text-white font-medium px-5 py-4 rounded-2xl active:scale-[0.98] transition-transform text-base"
              onClick={() => setMobileOpen(false)}
            >
              Book a Stay
            </Link>
          </div>
          <div className="mt-auto pb-8 pt-8">
            <p className="text-xs text-muted text-center">
              India&apos;s favourite community of travellers
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}
