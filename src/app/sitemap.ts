import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Date the page content last changed. Update it when you change a page's copy,
 * so search engines get an honest "last modified" date instead of a new one on
 * every build (which they learn to ignore).
 */
const CONTENT_UPDATED = "2026-11-29";
/** The legal pages follow the date shown on the pages themselves. */
const LEGAL_UPDATED = toIsoDate(siteConfig.legalLastUpdated);

/** "November 28, 2026" → "2026-11-28" (local date parts, so no time-zone shift). */
function toIsoDate(text: string) {
  const d = new Date(text);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly"; lastModified: string }[] = [
  { path: "", priority: 1, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/services", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/for-businesses", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/philosophy", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/join", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/about", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly", lastModified: CONTENT_UPDATED },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly", lastModified: LEGAL_UPDATED },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly", lastModified: LEGAL_UPDATED },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
