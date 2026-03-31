/**
 * Canonical public site URL for metadata, sitemap, and structured data.
 * On Vercel, `VERCEL_URL` is used when unset. Set `NEXT_PUBLIC_APP_URL` for a
 * stable canonical (for example, https://restaurant-template.vercel.app).
 */
export function getCanonicalSiteUrl(requestOrigin?: string): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;

  if (requestOrigin) return requestOrigin.replace(/\/$/, "");

  return "http://localhost:3000";
}

export const SITE = {
  name: "Restaurant Template",
  tagline: "Reusable website starter for independent restaurants in the UK",
  cuisineLabel: "Seasonal neighbourhood dining",
  streetAddress: "123 Market Street",
  addressLocality: "Manchester",
  postalCode: "M1 1AA",
  addressRegion: "Greater Manchester",
  addressCountry: "GB",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=123+Market+Street+Manchester+M1+1AA",
  mapsEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(
    "123 Market Street, Manchester M1 1AA, United Kingdom",
  )}&hl=en&z=16&output=embed`,
  socialLinks: [
    {
      href: "https://www.instagram.com/yourrestaurantuk",
      label: "Restaurant Template on Instagram",
      platform: "instagram",
    },
    {
      href: "https://www.facebook.com/yourrestaurantuk",
      label: "Restaurant Template on Facebook",
      platform: "facebook",
    },
  ],
  hero: {
    heading: "A polished restaurant site, ready to reuse",
    body:
      "Swap in a venue name, menu, photos, and reviews. This starter is built for independent restaurants that need something fast, clear, and easy to tailor.",
    primaryCtaLabel: "Explore menu",
    secondaryCtaLabel: "Our story",
  },
  about: {
    eyebrow: "Template story",
    heading: "Built for restaurants with a local point of view",
    body:
      "Use this section for the chef story, sourcing notes, house style, or the feeling of the dining room. The copy here is intentionally generic so you can replace it for each client.",
    supporting:
      "Change the imagery, badges, and address details before launch so the site feels specific to the venue rather than to the template.",
    quote:
      "Seasonal plates, calm service, and a room that feels considered from the first glance.",
    quoteSource: "Sample placeholder",
    stats: [
      {
        title: "Flexible content",
        description: "Swap copy, menu sections, and social proof quickly",
      },
      {
        title: "Made for UK venues",
        description: "Placeholder location details fit a local restaurant launch",
      },
    ],
  },
  menu: {
    heading: "Popular picks",
    subheading:
      "A few sample dishes to show how menu highlights, pricing, and imagery can sit together.",
    featuredBadge: "Template favourite",
    fullMenuLabel: "View full menu",
    ctaHeading: "Discover more",
    ctaLabel: "Full menu →",
    pageHeading: "The menu",
    pageDescription:
      "Sample dishes, drinks, and pricing blocks. Replace these with a live menu or connect Convex when the real site is ready.",
  },
  reviews: {
    homeHeading: "Sample guest notes",
    homeDescription:
      "Use this section for Google reviews, press quotes, or hand-picked testimonials once the restaurant is live.",
    pageEyebrow: "Placeholder content",
    pageHeading: "Guest reviews",
    pageDescription:
      "These quotes are sample text. Replace them with real feedback before the site goes live.",
    mapsPrompt:
      "Add the venue's Google profile or map listing here so future guests can leave a review and find the front door quickly.",
    mapsButtonLabel: "Open map",
  },
  visit: {
    heading: "Plan your visit",
    description:
      "Replace this copy with local directions, parking details, booking notes, or walk-in policy. The address, map, and hours below are sample content only.",
    buttonLabel: "Open map",
  },
  footer: {
    summary:
      "Starter website for independent restaurants, cafes, and bistros across the UK.",
    badgeLabel: "Before launch",
    badgeText:
      "Replace the brand, menu, imagery, and contact details in this template.",
    copyrightNote: "Replace with your studio or restaurant name.",
  },
  seo: {
    defaultTitle: "Restaurant Website Template | Next.js Starter for UK Restaurants",
    titleTemplate: "%s · Restaurant Template",
    description:
      "Reusable restaurant website template built with Next.js, Tailwind CSS, and Convex. Replace the sample brand, menu, reviews, and imagery for your next venue launch.",
    keywords: [
      "restaurant website template",
      "restaurant website starter",
      "uk restaurant website",
      "next.js restaurant template",
      "restaurant menu website",
      "cafe website starter",
      "independent restaurant web design",
    ],
    openGraphTitle: "Restaurant website template for independent venues",
    openGraphDescription:
      "A reusable restaurant starter with placeholder branding, sample menu data, review sections, and location blocks ready to customise.",
    twitterTitle: "Restaurant Website Template",
    twitterDescription:
      "Reusable starter for restaurants, bistros, and cafes. Replace the sample content and launch quickly.",
    menuDescription:
      "Browse the sample menu layout for this restaurant website template. Replace the dishes, pricing, and links with your venue's real offer.",
    reviewsDescription:
      "Sample guest reviews for the restaurant website template. Replace these placeholders with real testimonials before launch.",
    schemaDescription:
      "Sample restaurant website template with placeholder branding, configurable menu sections, location details, and guest reviews.",
    siteName: "Restaurant Template",
    servesCuisine: ["Seasonal", "European"],
    priceRange: "$$",
  },
} as const;

/** Weekly hours shown on the site. */
export const OPENING_HOURS: readonly { day: string; time: string }[] = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "12 pm–9 pm" },
  { day: "Wednesday", time: "12 pm–9 pm" },
  { day: "Thursday", time: "12 pm–10 pm" },
  { day: "Friday", time: "12 pm–10:30 pm" },
  { day: "Saturday", time: "10 am–10:30 pm" },
  { day: "Sunday", time: "10 am–6 pm" },
] as const;

export const OPENING_HOURS_FOOTNOTE =
  "Sample hours only — replace these with the venue's live trading times.";

export function buildRestaurantJsonLd(siteUrl: string) {
  const base = siteUrl.replace(/\/$/, "");
  const restaurantId = `${base}/#restaurant`;
  const websiteId = `${base}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": restaurantId,
        name: SITE.name,
        description: SITE.seo.schemaDescription,
        image: [`${base}/share-card.svg`, `${base}/brand-mark.svg`],
        url: `${base}/`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.streetAddress,
          addressLocality: SITE.addressLocality,
          postalCode: SITE.postalCode,
          addressRegion: SITE.addressRegion,
          addressCountry: SITE.addressCountry,
        },
        servesCuisine: SITE.seo.servesCuisine,
        priceRange: SITE.seo.priceRange,
        sameAs: [SITE.mapsUrl, ...SITE.socialLinks.map((link) => link.href)],
        hasMap: SITE.mapsUrl,
        areaServed: [
          { "@type": "City", name: SITE.addressLocality },
          { "@type": "AdministrativeArea", name: SITE.addressRegion },
          { "@type": "Country", name: "United Kingdom" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday"],
            opens: "12:00",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Thursday"],
            opens: "12:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday"],
            opens: "12:00",
            closes: "22:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "10:00",
            closes: "22:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "10:00",
            closes: "18:00",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${base}/`,
        name: SITE.seo.siteName,
        inLanguage: "en-GB",
        publisher: { "@id": restaurantId },
      },
    ],
  };
}
