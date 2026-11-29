import Link from "next/link";
import { ArrowUpRight, Building2, CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { activePhones, activeSocials, footerNav, siteConfig, telHref } from "@/config/site";
import { BookMeetingButton, Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        {/* Booking calendar */}
        <section
          id="book-a-meeting"
          aria-labelledby="footer-booking-heading"
          className="grid scroll-mt-24 gap-10 border-b border-white/10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-current" />
              Book a meeting
            </p>
            <h2 id="footer-booking-heading" className="font-display mt-5 text-4xl leading-tight text-white sm:text-5xl">
              Schedule a Free <span className="text-gold italic">30-Minute</span> Consultation
            </h2>
            <p className="mt-5 leading-relaxed text-white/65">
              Pick a date and time that suits you. We&apos;ll talk through your business, the support you need, and
              how our team can help, with no obligation.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-white/75">
              {[
                "Choose a date directly in the calendar",
                "Instant confirmation by email",
                "Video call with a member of our team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CalendarCheck aria-hidden className="size-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] lg:col-span-8">
            <iframe
              src={`${siteConfig.bookingUrl}?hide_gdpr_banner=1&primary_color=101d35`}
              title={`Book a 30-minute meeting with ${siteConfig.name}`}
              loading="lazy"
              className="block h-[1050px] w-full border-0 sm:h-[760px]"
            />
          </div>
        </section>

        {/* Statement */}
        <div className="border-b border-white/10 py-16 sm:py-20">
          <p className="font-display max-w-4xl text-3xl leading-tight text-white sm:text-5xl">
            {siteConfig.footerStatement.split(". ").map((part, i, arr) => (
              <span key={part} className={i === 1 ? "text-gold" : undefined}>
                {part}
                {i < arr.length - 1 ? ". " : ""}
              </span>
            ))}
          </p>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm leading-relaxed text-white/65">{siteConfig.mission}</p>
            <a
              href={`mailto:${siteConfig.email.general}`}
              className="mt-6 inline-flex items-center gap-2 font-medium text-gold underline-offset-4 hover:underline"
            >
              <Mail aria-hidden className="size-4" />
              {siteConfig.email.general}
            </a>
            {activePhones.map((p) => (
              <a
                key={p.label}
                href={telHref(p.number)}
                className="mt-3 flex w-fit items-center gap-2 font-medium text-gold underline-offset-4 hover:underline"
              >
                <Phone aria-hidden className="size-4" />
                {p.number}
                <span className="text-sm font-normal text-white/50">{p.label}</span>
              </a>
            ))}
            <div className="mt-6">
              <BookMeetingButton className="min-h-11 px-6 text-sm" />
            </div>
            {activeSocials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-gold hover:text-gold"
                    >
                      {s.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/80 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Company information */}
        <address className="grid gap-8 border-t border-white/10 py-10 text-sm not-italic text-white/70 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-3">
            <Building2 aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-white">{siteConfig.legalName}</p>
              <p className="mt-1">Registered in the {siteConfig.company.country}</p>
              {siteConfig.company.registration && <p className="mt-1">{siteConfig.company.registration}</p>}
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
            <div>
              {siteConfig.company.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
            <div>
              <a href={`mailto:${siteConfig.email.general}`} className="hover:text-gold">
                {siteConfig.email.general}
              </a>
              {activePhones.map((p) => (
                <a key={p.label} href={telHref(p.number)} className="mt-1 block hover:text-gold">
                  {p.number} <span className="text-white/45">({p.label})</span>
                </a>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
            <p>{siteConfig.company.hours}</p>
          </div>
        </address>

        <div className="flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Proudly Filipino. Serving small businesses in the United States and Canada.</p>
        </div>
      </Container>
    </footer>
  );
}
