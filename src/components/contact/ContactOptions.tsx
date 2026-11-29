"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Briefcase, Handshake, Mail, Users, type LucideIcon } from "lucide-react";
import { activePhones, siteConfig, telHref } from "@/config/site";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { BookMeetingButton } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Topic = "business" | "collaborator" | "partnership";

const options: {
  topic: Topic;
  icon: LucideIcon;
  title: string;
  body: string;
  email: string;
  dedicated: { href: string; label: string };
}[] = [
  {
    topic: "business",
    icon: Briefcase,
    title: "Business owners",
    body: "Looking for reliable virtual assistant support for your business in the US or Canada.",
    email: siteConfig.email.business,
    dedicated: { href: "/for-businesses#request", label: "Use the detailed business request" },
  },
  {
    topic: "collaborator",
    icon: Users,
    title: "Potential collaborators",
    body: "Interested in contributing your strengths as part of our global team.",
    email: siteConfig.email.collaborators,
    dedicated: { href: "/join#apply", label: "Go to the full application" },
  },
  {
    topic: "partnership",
    icon: Handshake,
    title: "General partnerships",
    body: "Organizations and individuals exploring a partnership or a shared opportunity.",
    email: siteConfig.email.partnerships,
    dedicated: { href: "#contact-form", label: "Write to us below" },
  },
];

export function ContactOptions() {
  const [topic, setTopic] = useState<Topic | "general">("general");
  const formWrapRef = useRef<HTMLDivElement>(null);

  const choose = (t: Topic) => {
    setTopic(t);
    requestAnimationFrame(() => {
      formWrapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      formWrapRef.current?.querySelector<HTMLInputElement>('input[name="fullName"]')?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <ul className="grid gap-5 lg:grid-cols-3">
        {options.map((o) => (
          <li
            key={o.topic}
            className={cn(
              "flex flex-col rounded-[var(--radius-card)] border bg-white p-8 transition-all duration-300",
              topic === o.topic ? "border-navy shadow-[0_25px_60px_-30px_rgba(16,29,53,0.45)]" : "border-line",
            )}
          >
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy text-gold">
              <o.icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <h2 className="font-display mt-6 text-2xl text-navy">{o.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-navy/70">{o.body}</p>
            <a
              href={`mailto:${o.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium break-all text-navy underline-offset-4 hover:underline"
            >
              <Mail aria-hidden className="size-4 shrink-0 text-gold-ink" />
              {o.email}
            </a>
            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
              <button
                type="button"
                onClick={() => choose(o.topic)}
                aria-controls="contact-form"
                className="group inline-flex items-center justify-between rounded-full bg-mist px-5 py-3 text-left text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
              >
                Send a message
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              {o.topic !== "partnership" && (
                <Link href={o.dedicated.href} className="px-1 text-sm text-navy/65 underline underline-offset-4 hover:text-navy">
                  {o.dedicated.label}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div ref={formWrapRef} id="contact-form" className="mt-20 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl leading-tight text-navy">Send us a message</h2>
          <p className="mt-4 leading-relaxed text-navy/70">
            Choose who you are, tell us what&apos;s on your mind, and we&apos;ll reply by email. Every message is read
            by a person.
          </p>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="font-semibold tracking-[0.15em] text-navy/50 uppercase">General inquiries</dt>
              <dd className="mt-1">
                <a href={`mailto:${siteConfig.email.general}`} className="font-medium text-navy underline-offset-4 hover:underline">
                  {siteConfig.email.general}
                </a>
              </dd>
            </div>
            {activePhones.map((p) => (
              <div key={p.label}>
                <dt className="font-semibold tracking-[0.15em] text-navy/50 uppercase">Phone ({p.label})</dt>
                <dd className="mt-1">
                  <a href={telHref(p.number)} className="font-medium text-navy">
                    {p.number}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="font-semibold tracking-[0.15em] text-navy/50 uppercase">Where we work</dt>
              <dd className="mt-1 text-navy/75">{siteConfig.locationNote}</dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.15em] text-navy/50 uppercase">Company</dt>
              <dd className="mt-1 text-navy/75">
                <span className="block font-medium text-navy">{siteConfig.legalName}</span>
                {siteConfig.company.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.15em] text-navy/50 uppercase">Office hours</dt>
              <dd className="mt-1 text-navy/75">{siteConfig.company.hours}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <p className="text-sm text-navy/70">Prefer to talk it through?</p>
            <BookMeetingButton variant="navy" className="mt-3" />
          </div>
        </div>
        <div className="lg:col-span-8">
          {/* key forces a fresh form with the chosen topic preselected */}
          <InquiryForm key={topic} formId="contact" defaultValues={topic === "general" ? {} : { inquiryType: topic }} />
        </div>
      </div>
    </>
  );
}
