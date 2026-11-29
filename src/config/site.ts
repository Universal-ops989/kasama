/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BRAND & BUSINESS SETTINGS
 *  Everything that identifies the business lives here. Change a value once and
 *  it updates across every page, the metadata, structured data and the footer.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Public brand name shown in the header, footer, page titles and metadata. */
  name: "Kasama VA",

  /** Short form of the name, used in the logo wordmark. */
  shortName: "Kasama",

  /** Registered legal entity name used in the Privacy Policy and Terms. */
  legalName: "Kasama VA Inc.",

  /** Short positioning line used next to the logo in the footer. */
  mission:
    "We connect businesses that need dependable support with capable people who are ready to contribute, built on trust, clear communication and shared growth.",

  /** The founding belief. Used on the homepage, philosophy page and metadata. */
  philosophy:
    "Nobody has everything. Everybody has something. Together, we can build something greater.",

  /** Footer statement. */
  footerStatement: "Different Strengths. Shared Opportunities. Mutual Trust.",

  /** Default meta description. */
  description:
    "Virtual assistant services for small businesses in the United States and Canada, delivered by a global team built on trust, collaboration and complementary strengths.",

  /** Production URL (no trailing slash). Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kasamava.com").replace(/\/$/, ""),

  /** Contact addresses. Use the same address for all of them if you only have one. */
  email: {
    general: "hello@kasamava.com",
    business: "hello@kasamava.com",
    collaborators: "hello@kasamava.com",
    partnerships: "hello@kasamava.com",
    privacy: "hello@kasamava.com",
  },

  /** Book-a-meeting link (Calendly). */
  bookingUrl: "https://calendly.com/phongcao-main/30min",

  /** Registered company details, shown in the footer and contact page. */
  company: {
    country: "Philippines",
    addressLines: ["Makati City, Metro Manila", "Philippines 1226"],
    /** e.g. "SEC Reg. No. 2026XXXXXXX". Leave empty to hide. */
    registration: "" as string,
    hours: "Monday to Friday, 9:00 AM to 6:00 PM Eastern (6:00 AM to 3:00 PM Pacific)",
  },

  /**
   * Phone numbers, shown in this order. Any entry left empty is hidden everywhere.
   * Put a US or Canadian number (toll-free or a VoIP line such as RingCentral or
   * Google Voice) in the first slot: North American visitors and Google both
   * trust a local number more.
   */
  phones: [
    { label: "US & Canada", number: "" as string },
    { label: "Philippines", number: "+63 2 8856 4120" as string },
  ],

  /** Where the business serves clients. */
  markets: ["United States", "Canada"],

  /** Displayed under contact details. */
  locationNote: "A Philippine-based, remote-first team serving clients in the United States and Canada.",

  /**
   * Social profiles. Only entries with an `href` are displayed, so the site
   * never shows a link that goes nowhere. Paste your real profile URLs here.
   */
  socials: [
    { label: "LinkedIn", href: "" as string },
    { label: "Facebook", href: "" as string },
    { label: "Instagram", href: "" as string },
    { label: "X", href: "" as string },
  ],

  /** Date shown on the legal pages. */
  legalLastUpdated: "November 28, 2026",

  /** Locale for Open Graph. */
  locale: "en_US",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Philosophy", href: "/philosophy" },
  { label: "Services", href: "/services" },
  { label: "For Businesses", href: "/for-businesses" },
  { label: "Join Our Team", href: "/join" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Philosophy", href: "/philosophy" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work With Us",
    links: [
      { label: "Services", href: "/services" },
      { label: "For Businesses", href: "/for-businesses" },
      { label: "Join Our Team", href: "/join" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

export const activePhones = siteConfig.phones.filter((p) => p.number.trim().length > 0);

/** `tel:` link for a phone number (keeps only digits and a leading +). */
export const telHref = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;

export const activeSocials = siteConfig.socials.filter((s) => s.href.trim().length > 0);
