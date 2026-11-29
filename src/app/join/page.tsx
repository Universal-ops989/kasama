import Image from "next/image";
import {
  CircleAlert,
  GraduationCap,
  HeartHandshake,
  Laptop,
  MessageCircle,
  ShieldCheck,
  Users,
  Wifi,
} from "lucide-react";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Join Our Team: Remote Virtual Assistant Collaboration",
  description:
    "Have a computer, stable internet and good communication skills? Apply to collaborate with a global team providing virtual assistant support to businesses in the USA and Canada.",
  path: "/join",
  keywords: ["remote virtual assistant opportunities", "work from home collaboration", "global virtual assistant team"],
});

const lookingFor = [
  { icon: Laptop, title: "A personal computer", body: "You own or have reliable access to a laptop or desktop." },
  { icon: Wifi, title: "Stable internet", body: "A dependable connection for calls, tools and timely work." },
  { icon: MessageCircle, title: "Clear communication", body: "You express yourself clearly in writing and conversation." },
  { icon: ShieldCheck, title: "Reliability & responsibility", body: "You do what you say, when you say, and speak up early." },
  { icon: GraduationCap, title: "Willingness to learn", body: "New tools and processes excite you rather than worry you." },
  { icon: HeartHandshake, title: "Respect for mutual trust", body: "You treat clients' information and time with care." },
  { icon: Users, title: "A collaborative spirit", body: "You enjoy helping others succeed, and accepting help too." },
];

const steps = [
  { title: "Apply", body: "Tell us about yourself, your setup and the kind of work you enjoy." },
  { title: "We review", body: "We read every application personally and note where your strengths fit." },
  { title: "Conversation", body: "If there's a potential fit, we arrange a short call to get to know each other." },
  { title: "Matching", body: "When a client need matches your strengths and availability, we reach out." },
  { title: "Clear start", body: "Responsibilities, communication and payment are agreed before work begins." },
];

export default function JoinPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Join Our Team", path: "/join" }])} />
      <PageHero
        eyebrow="Join our team"
        title={
          <>
            Your Strengths <span className="text-gold italic">Have a Place Here.</span>
          </>
        }
        intro="We're building a global community of capable, reliable people who believe in collaboration. If you have the tools, the motivation and a commitment to trust, we'd like to know you."
        image={images.remoteCollaborators}
      >
        <ButtonLink href="#apply" variant="gold">
          Apply to Collaborate
        </ButtonLink>
      </PageHero>

      {/* Philosophy */}
      <section aria-labelledby="global-heading" className="bg-white py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our global collaboration philosophy"
              title={<span id="global-heading">Talent is everywhere. Opportunity isn&apos;t, yet.</span>}
              intro={
                <>
                  <p>
                    Around the world, many people have the skills, the equipment and the drive to do excellent work, but
                    lack access to meaningful opportunities. Meanwhile, many businesses in the United States and Canada
                    need dependable help.
                  </p>
                  <p className="mt-4">
                    We connect the two. You don&apos;t have to fit a single mold. We want to understand your particular
                    shape, what you do well, and find work where it fits.
                  </p>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image
                src={images.teamTable.src}
                alt={images.teamTable.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Who we're looking for */}
      <section aria-labelledby="looking-heading" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Who we're looking for"
              title={<span id="looking-heading">What matters more than a perfect CV.</span>}
              intro="Formal experience helps, but character matters most. We're interested in people who…"
            />
          </Reveal>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {lookingFor.map((l, i) => (
              <Reveal as="li" key={l.title} delay={(i % 4) * 0.05} className="bg-white p-8">
                <l.icon aria-hidden className="size-7 text-gold-ink" strokeWidth={1.5} />
                <h3 className="mt-5 text-lg font-semibold text-navy">{l.title}</h3>
                <p className="mt-2 leading-relaxed text-navy/70">{l.body}</p>
              </Reveal>
            ))}
            <li className="flex flex-col justify-center bg-navy p-8 text-white">
              <p className="font-display text-2xl leading-snug">
                Everybody has something. <span className="text-gold italic">What&apos;s yours?</span>
              </p>
            </li>
          </ul>
        </Container>
      </section>

      {/* Honest expectations */}
      <section aria-labelledby="expectations-heading" className="bg-white py-24 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Honest expectations</Eyebrow>
            <h2 id="expectations-heading" className="font-display mt-5 text-4xl leading-tight text-navy sm:text-5xl">
              Trust starts with telling the truth.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-gold/40 bg-gold-soft/30 p-8 sm:p-10">
              <p className="flex items-start gap-3 text-lg font-semibold text-navy">
                <CircleAlert aria-hidden className="mt-1 size-5 shrink-0 text-gold-ink" />
                Available assignments depend on actual client demand and on how well your skills and availability suit
                each role.
              </p>
              <ul className="mt-6 space-y-3 pl-8 leading-relaxed text-navy/80">
                <li className="list-disc">We do not promise guaranteed work, guaranteed income or specific earnings.</li>
                <li className="list-disc">Joining our network doesn&apos;t mean an assignment will start right away.</li>
                <li className="list-disc">We never ask applicants to pay a fee to apply or to join.</li>
                <li className="list-disc">
                  When there is a suitable assignment, scope, hours and payment are agreed clearly before you begin.
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-28">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-50" />
        <Container>
          <Reveal>
            <SectionHeading tone="light" eyebrow="What happens next" title={<span id="process-heading">A simple, respectful process.</span>} />
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 md:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="bg-navy p-7">
                <span className="font-display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Application */}
      <section id="apply" aria-labelledby="apply-heading" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">Application</Eyebrow>
            <h2 id="apply-heading" className="font-display mt-6 text-4xl leading-tight text-navy sm:text-6xl">
              Introduce yourself.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/70">
              It takes about ten minutes. There are no trick questions, just an honest picture of who you are and how
              you work.
            </p>
          </Reveal>
          <div className="mx-auto mt-14 max-w-4xl">
            <InquiryForm formId="join" />
          </div>
        </Container>
      </section>
    </>
  );
}
