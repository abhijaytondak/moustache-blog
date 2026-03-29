import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://moustache-blog.vercel.app"),
  title: {
    default: "Moustache Escapes | Travel Stories & Guides",
    template: "%s | Moustache Escapes",
  },
  description:
    "Discover India's best hostels, travel guides, hidden gems, and backpacker tips from Moustache Escapes. Stories for backpackers, solo travellers, and digital nomads.",
  keywords: [
    "travel blog",
    "India hostels",
    "backpacking India",
    "travel guides",
    "budget travel",
    "solo travel India",
    "Moustache hostels",
    "hidden gems India",
  ],
  authors: [{ name: "Moustache Escapes" }],
  creator: "Moustache Escapes",
  publisher: "Moustache Escapes",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Moustache Escapes | Travel Stories & Guides",
    description:
      "Discover India's best hostels, travel guides, and hidden gems. Stories for backpackers and solo travellers.",
    siteName: "Moustache Escapes",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Moustache Escapes — Travel Stories & Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moustache Escapes | Travel Stories & Guides",
    description: "India's best hostels, travel guides, and hidden gems.",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Blog",
              name: "Moustache Escapes",
              description:
                "Travel stories, hostel reviews, and guides for exploring India.",
              url: "https://moustache-blog.vercel.app",
              publisher: {
                "@type": "Organization",
                name: "Moustache Escapes",
                logo: {
                  "@type": "ImageObject",
                  url: "https://moustache-blog.vercel.app/logo.png",
                },
              },
            }),
          }}
        />
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
