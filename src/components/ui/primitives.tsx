import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

/* ── Container ─────────────────────────────────────────────────────────────── */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/* ── Eyebrow ───────────────────────────────────────────────────────────────── */
export function Eyebrow({
  children,
  tone = "dark",
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  /** Use "span" to place the eyebrow inside a heading (it then renders on its own line). */
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cn(
        "items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase",
        Tag === "span" ? "flex w-fit font-sans leading-normal" : "inline-flex",
        tone === "dark" ? "text-gold-ink" : "text-gold",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </Tag>
  );
}

/* ── Section heading ───────────────────────────────────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={tone} className={align === "center" ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        className={cn(
          "font-display mt-5 text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-[3.5rem]",
          tone === "dark" ? "text-navy" : "text-white",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <div
          className={cn(
            "mt-6 text-lg leading-relaxed",
            tone === "dark" ? "text-navy/70" : "text-white/75",
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}

/* ── Buttons ───────────────────────────────────────────────────────────────── */
type Variant = "gold" | "navy" | "outline-light" | "outline-dark" | "ghost-light";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-[#f8c76b] shadow-[0_10px_30px_-12px_rgba(245,185,76,0.7)]",
  navy: "bg-navy text-white hover:bg-midnight",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/5",
  "outline-dark": "border border-navy/20 text-navy hover:border-navy hover:bg-navy/[0.03]",
  "ghost-light": "text-white hover:text-gold",
};

export function buttonClasses(variant: Variant = "gold", className?: string) {
  return cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-[0.95rem] font-semibold transition-all duration-300 ease-out-soft",
    "focus-visible:outline-offset-4",
    variants[variant],
    className,
  );
}

export function ButtonLink({
  href,
  variant = "gold",
  arrow = true,
  className,
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link href={href} className={buttonClasses(variant, className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}

/* ── Text link with arrow ──────────────────────────────────────────────────── */
export function ArrowLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline",
        tone === "dark" ? "text-navy" : "text-white",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className={cn(
          "size-4 transition-transform duration-300 group-hover:translate-x-1",
          tone === "dark" ? "text-gold-ink" : "text-gold",
        )}
      />
    </Link>
  );
}

/* ── Book a meeting (Calendly) ─────────────────────────────────────────────── */
export function BookMeetingButton({
  variant = "gold",
  className,
  label = "Book a Meeting",
}: {
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={siteConfig.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, className)}
    >
      <CalendarDays aria-hidden className="size-4" />
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
