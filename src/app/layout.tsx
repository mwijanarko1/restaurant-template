import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope, Sora } from "next/font/google";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { RestaurantJsonLd } from "@/components/seo/RestaurantJsonLd";
import { getCanonicalSiteUrl, SITE } from "@/lib/site";
import "./globals.css";

const bodySans = Manrope({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bodyMono = IBM_Plex_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const accentSans = Sora({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const editorialSerif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#1f332a",
};

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalSiteUrl()),
  title: {
    default: SITE.seo.defaultTitle,
    template: SITE.seo.titleTemplate,
  },
  description: SITE.seo.description,
  keywords: [...SITE.seo.keywords],
  authors: [{ name: SITE.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.seo.openGraphTitle,
    description: SITE.seo.openGraphDescription,
    url: "/",
    siteName: SITE.seo.siteName,
    images: [
      {
        url: "/share-card.svg",
        width: 1200,
        height: 630,
        alt: "Restaurant Template placeholder social card",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seo.twitterTitle,
    description: SITE.seo.twitterDescription,
    images: ["/share-card.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? "";

  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body
        className={`${bodySans.variable} ${bodyMono.variable} ${accentSans.variable} ${editorialSerif.variable} min-h-screen bg-brand-cream-page antialiased`}
      >
        {/* Outside ConvexClientProvider so JSON-LD is not under a client boundary (avoids nonce hydration mismatches in dev). */}
        <RestaurantJsonLd nonce={nonce} />
        <ConvexClientProvider>
          <a
            href="#main-content"
            className="absolute -top-12 left-4 z-[100] rounded-md bg-brand-maroon px-4 py-2 text-sm font-medium text-brand-address transition-[top] duration-200 focus:top-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-maroon"
          >
            Skip to main content
          </a>
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  );
}
