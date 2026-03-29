import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Travel Stories, Guides & Hostel Reviews",
  description:
    "Read travel stories, hostel reviews, hidden gems, budget tips, and adventure guides for exploring India. Written by travellers, for travellers.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog — Travel Stories & Guides | Moustache Escapes",
    description:
      "Read travel stories, hostel reviews, and guides for exploring India.",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
