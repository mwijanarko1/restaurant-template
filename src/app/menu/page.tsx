import type { Metadata } from "next";
import { headers } from "next/headers";
import { MenuPageBody } from "@/components/cafe/MenuPageBody";
import { SiteHeader } from "@/components/cafe/SiteHeader";
import { SiteFooter } from "@/components/cafe/SiteFooter";
import { getCanonicalSiteUrl, SITE } from "@/lib/site";

const description = SITE.seo.menuDescription;

export const metadata: Metadata = {
  title: "Menu",
  description,
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: `Menu · ${SITE.name}`,
    description,
    url: "/menu",
  },
  twitter: {
    title: `Menu · ${SITE.name}`,
    description,
  },
};

export default async function MenuPage() {
  const nonce = (await headers()).get("x-nonce") ?? "";
  const siteUrl = getCanonicalSiteUrl();
  const base = siteUrl.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Menu — ${SITE.name}`,
    description,
    url: `${base}/menu`,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: base },
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        // eslint-disable-next-line react/no-danger -- JSON-LD for menu page
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main-content" className="min-h-[50vh] bg-[#fcf4e8]">
        <MenuPageBody />
      </main>
      <SiteFooter />
    </>
  );
}
