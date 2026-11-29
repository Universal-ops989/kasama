import { activePhones, siteConfig } from "@/config/site";

type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

/** Renders schema.org structured data. Server component. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid closing the tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  // Google needs a raster logo of at least 112×112px (public/logo.png is 512×512).
  logo: `${siteConfig.url}/logo.png`,
  ...(activePhones.length > 0
    ? {
        telephone: activePhones[0].number,
        contactPoint: activePhones.map((p) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: p.number,
          email: siteConfig.email.general,
          areaServed: p.label === "Philippines" ? "PH" : ["US", "CA"],
          availableLanguage: "English",
        })),
      }
    : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Makati City",
    addressRegion: "Metro Manila",
    postalCode: "1226",
    addressCountry: "PH",
  },
  email: siteConfig.email.general,
  description: siteConfig.description,
  slogan: siteConfig.footerStatement,
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
  ],
  ...(siteConfig.socials.some((s) => s.href)
    ? { sameAs: siteConfig.socials.filter((s) => s.href).map((s) => s.href) }
    : {}),
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  publisher: { "@id": `${siteConfig.url}/#organization` },
  inLanguage: "en",
};

export function serviceSchema(services: { name: string; description: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Virtual Assistant Services",
    name: `Virtual Assistant Services | ${siteConfig.name}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
    ],
    audience: { "@type": "BusinessAudience", name: "Small businesses, startups and entrepreneurs" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Virtual assistant support",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
