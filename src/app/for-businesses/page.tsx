import Image from "next/image";
import {
  BadgeCheck,
  CalendarClock,
  Check,
  Clock,
  FileText,
  Layers,
  MessagesSquare,
  Repeat,
  Scale,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Hire a Virtual Assistant for Your Small Business",
  description:
    "Hire a reliable virtual assistant for your small business in the USA or Canada. Delegate admin, email, scheduling, research and customer communication, with clear matching and quality control.",
  path: "/for-businesses",
  keywords: ["hire a virtual assistant", "virtual assistant for small business", "small business virtual assistant USA", "virtual assistant Canada", "virtual assistant for startups"],
});

const why = [
  { icon: Clock, title: "Get hours back", body: "Hand over repetitive tasks and spend your time on clients, sales and strategy." },
  { icon: Layers, title: "Flexible support", body: "Scale help up or down with your workload, without the overhead of a full-time hire." },
  { icon: Repeat, title: "Consistency", body: "Routine work is done on schedule, during North American business hours, by someone who knows your preferences." },
  { icon: TrendingUp, title: "Room to grow", body: "With the everyday handled, you can focus on the work that actually grows the business." },
];

const delegate = [
  { group: "Inbox & communication", items: ["Inbox sorting and labelling", "Drafting and sending routine replies", "Customer follow-ups"] },
  { group: "Time & scheduling", items: ["Calendar management", "Appointment booking and reminders", "Meeting coordination across time zones"] },
  { group: "Data & research", items: ["Data entry and clean-up", "CRM updates", "Online research and summaries"] },
  { group: "Documents & admin", items: ["Document formatting and filing", "Trackers and checklists", "Preparing records for your bookkeeper"] },
];

const matching = [
  { title: "Understand", body: "We learn about your business, the tasks, the tools you use and the hours you need covered." },
  { title: "Match", body: "We consider skills, experience, communication style, availability and time-zone overlap to find a suitable assistant." },
  { title: "Introduce", body: "You're introduced, responsibilities are documented and access is set up for only what's needed." },
  { title: "Refine", body: "After the first few weeks we check in. If the fit isn't right, we talk openly about what to change." },
];

const quality = [
  { icon: MessagesSquare, title: "Agreed communication rhythm", body: "Daily or weekly updates, in the channel you prefer: email, chat or a shared task board." },
  { icon: BadgeCheck, title: "Work reviewed against the brief", body: "Tasks are checked against what was agreed, and feedback is turned into clearer instructions." },
  { icon: UserCheck, title: "A point of contact", body: "If something isn't working, you have someone to talk to beyond your assistant." },
  { icon: CalendarClock, title: "Regular check-ins", body: "We review how things are going so small issues never become big ones." },
];

const payment = [
  { icon: FileText, text: "Rates, scope and payment terms are agreed in writing before any work begins." },
  { icon: Scale, text: "Arrangements are clear: typically hourly or per project, based on what suits the work." },
  { icon: Wallet, text: "You're invoiced for the agreed arrangement with an itemized record of the work, and nothing hidden." },
  { icon: Check, text: "Collaborators are paid according to their agreement too. Fairness on both sides builds trust." },
];

export default function ForBusinessesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "For Businesses", path: "/for-businesses" }])} />
      <PageHero
        eyebrow="Virtual assistants for small businesses · USA & Canada"
        eyebrowInHeading
        title={
          <>
            Focus on Growing Your Business. <span className="text-gold italic">We&apos;ll Help With the Rest.</span>
          </>
        }
        intro="You started your business to do meaningful work, not to spend evenings in your inbox. We match you with a reliable virtual assistant so the everyday tasks are handled with care."
        image={images.conversation}
      >
        <ButtonLink href="#request" variant="gold">
          Request Virtual Assistant Support
        </ButtonLink>
      </PageHero>

      {/* Why */}
      <section aria-labelledby="why-va-heading" className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why a virtual assistant"
              title={<span id="why-va-heading">The value of the right support.</span>}
              intro="You don't need to do everything yourself. You need the right combination of strengths around you."
            />
          </Reveal>
          <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.06}>
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-ink">
                  <w.icon aria-hidden className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-navy/70">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* What to delegate */}
      <section aria-labelledby="delegate-heading" className="bg-mist py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="What you can delegate"
              title={<span id="delegate-heading">If it&apos;s done on a computer and follows a process, it can probably be delegated.</span>}
            />
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:block">
              <Image src={images.teamTable.src} alt={images.teamTable.alt} fill placeholder="blur" sizes="40vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {delegate.map((d, i) => (
              <Reveal key={d.group} delay={(i % 2) * 0.08} className="rounded-[var(--radius-card)] bg-white p-7">
                <h3 className="font-display text-2xl text-navy">{d.group}</h3>
                <ul className="mt-5 space-y-3">
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-3 text-navy/80">
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-ink" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Matching */}
      <section aria-labelledby="matching-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-50" />
        <Container>
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="How we match responsibilities"
              title={<span id="matching-heading">The right person for the right work.</span>}
              intro="Matching is where our philosophy becomes practical: understanding your needs and someone else's strengths, and connecting them thoughtfully."
            />
          </Reveal>
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {matching.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.08} className="relative rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-7">
                <span className="font-display text-5xl text-gold">{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{m.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Quality & payment */}
      <section aria-labelledby="quality-heading" className="bg-white py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow>Communication & quality control</Eyebrow>
              <h2 id="quality-heading" className="font-display mt-5 text-4xl leading-tight text-navy sm:text-5xl">
                Clear expectations. Honest feedback.
              </h2>
            </Reveal>
            <ul className="mt-10 space-y-8">
              {quality.map((q, i) => (
                <Reveal as="li" key={q.title} delay={i * 0.06} className="flex gap-5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold">
                    <q.icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{q.title}</h3>
                    <p className="mt-1 leading-relaxed text-navy/70">{q.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] bg-mist p-8 sm:p-12">
              <Eyebrow>Transparent payment arrangements</Eyebrow>
              <h2 className="font-display mt-5 text-4xl leading-tight text-navy sm:text-5xl">No surprises, on either side.</h2>
              <ul className="mt-10 space-y-6">
                {payment.map((p) => (
                  <li key={p.text} className="flex gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-gold-ink">
                      <p.icon aria-hidden className="size-5" />
                    </span>
                    <p className="pt-2 leading-relaxed text-navy/80">{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Request form */}
      <section id="request" aria-labelledby="request-heading" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">Business inquiry</Eyebrow>
            <h2 id="request-heading" className="font-display mt-6 text-4xl leading-tight text-navy sm:text-6xl">
              Let&apos;s talk about your support needs.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/70">
              Tell us about your business and the help you&apos;re looking for. We&apos;ll reply by email to arrange a
              short conversation.
            </p>
          </Reveal>
          <div className="mx-auto mt-14 max-w-4xl">
            <InquiryForm formId="business" />
          </div>
        </Container>
      </section>
    </>
  );
}
