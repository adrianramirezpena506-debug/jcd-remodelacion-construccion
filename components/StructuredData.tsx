import { business, confirmedServices } from "@/lib/content";

export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    url: siteUrl,
    logo: `${siteUrl}/images/logo/jcd-logo-transparent.png`,
    image: `${siteUrl}/images/jcd-og.webp`,
    telephone: business.phoneDisplay,
    address: { "@type": "PostalAddress", addressLocality: "Mercedes Norte", addressRegion: "Heredia", addressCountry: "CR" },
    sameAs: [business.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de remodelación y construcción",
      itemListElement: confirmedServices.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }} />;
}
