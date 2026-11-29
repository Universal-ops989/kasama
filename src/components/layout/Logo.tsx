import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Kasama VA brand mark: a "K" built from two different pieces — a solid
 * upright and a gold chevron — that only form the letter when they meet.
 * Complementary differences, completing each other.
 */
export function LogoMark({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const base = tone === "light" ? "#FFFFFF" : "#101D35";
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-9 shrink-0", className)}>
      <rect x="6" y="5" width="7.5" height="30" rx="3.75" fill={base} />
      <path
        d="M31 8.5 L19.5 20 L31 31.5"
        fill="none"
        stroke="#F5B94C"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="20" r="1.6" fill={base} />
    </svg>
  );
}

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const rest = siteConfig.name.replace(siteConfig.shortName, "").trim();
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 rounded-md", className)}
      aria-label={`${siteConfig.name}, home`}
    >
      <LogoMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-tight whitespace-nowrap sm:text-[1.4rem]",
            tone === "light" ? "text-white" : "text-navy",
          )}
        >
          {siteConfig.shortName}
        </span>
        {rest && (
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-semibold tracking-[0.32em] uppercase",
              tone === "light" ? "text-gold" : "text-gold-ink",
            )}
          >
            {rest}
          </span>
        )}
      </span>
    </Link>
  );
}
