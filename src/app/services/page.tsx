import Image from "next/image";
import { Check, CircleAlert, MessagesSquare, ShieldCheck, Target } from "lucide-react";
import { serviceCategories } from "@/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Virtual Assistant Services USA & Canada",
  description:
    "Virtual assistant services for small businesses in the USA and Canada: remote administrative support, email and calendar management, data entry, research, CRM and customer support, during North American business hours.",
  path: "/services",
  keywords: ["virtual assistant services USA", "virtual assistant services Canada", "virtual assistant services", "remote administrative support", "email management", "data entry services"],
});

const principles = [
  {
    icon: Target,
    title: "Clear scope",
    body: "We agree on tasks, tools, hours and expectations before work begins, in writing.",
  },
  {
    icon: MessagesSquare,
    title: "Regular communication",
    body: "Updates on a rhythm that suits you, and a responsive point of contact when you need one.",
  },
  {
    icon: ShieldCheck,
    title: "Care with your information",
    body: "Access is limited to what the work requires, and handled with discretion.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(serviceCategories.map((c) => ({ name: c.title, description: c.summary }))),
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
        ]}
      />
      <PageHero
        eyebrow="Virtual assistant services · USA & Canada"
        eyebrowInHeading
        title={
          <>
            Reliable Support. <span className="text-gold italic">More Time to Grow.</span>
          </>
        }
        intro="Practical, dependable virtual assistance for small businesses, startups and entrepreneurs in the United States and Canada, so the everyday work gets done and you can focus on what moves your business forward."
        image={images.workspaceDesk}
      >
        <ButtonLink href="#inquiry" variant="gold">
          Tell Us What Support You Need
        </ButtonLink>
        <ButtonLink href="#categories" variant="outline-light" arrow={false}>
          Browse services
        </ButtonLink>
      </PageHero>

      {/* Intro */}
      <section aria-labelledby="intro-heading" className="bg-white py-24 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="What a virtual assistant does"
              title={<span id="intro-heading">An extra pair of capable hands, wherever you are.</span>}
              intro={
                <>
                  <p>
                    A virtual assistant works remotely on the computer-based and administrative tasks that keep your
                    business running: inbox, calendar, documents, data, research and customer messages.
                  </p>
                  <p className="mt-4">
                    You decide what to delegate. We help you define it clearly, match it with the right person, and keep
                    communication simple, so support feels like part of your team.
                  </p>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image
                src={images.planningNotebook.src}
                alt={images.planningNotebook.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Categories */}
      <section id="categories" aria-labelledby="categories-heading" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Service categories"
              title={<span id="categories-heading">Six ways we can support you.</span>}
              intro="Each category describes real tasks an assistant can take on. Most clients combine several."
            />
          </Reveal>

          <div className="mt-16 divide-y divide-navy/10 border-y border-navy/10">
            {serviceCategories.map((cat, i) => (
              <Reveal key={cat.id}>
                <article id={cat.id} aria-labelledby={`${cat.id}-title`} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-navy text-gold">
                        <cat.icon aria-hidden className="size-6" strokeWidth={1.75} />
                      </span>
                      <span className="font-display text-4xl text-navy/20">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 id={`${cat.id}-title`} className="font-display mt-6 text-3xl text-navy sm:text-4xl">
                      {cat.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-navy/70">{cat.summary}</p>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold-ink uppercase">
                      What your assistant can do
                    </p>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {cat.tasks.map((t) => (
                        <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 text-navy/85">
                          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-ink" strokeWidth={2.5} />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How we work + honest limits */}
      <section aria-labelledby="approach-heading" className="bg-white py-24 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="How we work" title={<span id="approach-heading">Support you can rely on.</span>} />
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="border-t-2 border-navy pt-6">
                <p.icon aria-hidden className="size-6 text-gold-ink" />
                <h3 className="mt-4 text-xl font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-navy/70">{p.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex gap-4 rounded-[var(--radius-card)] border border-line bg-mist p-6 sm:p-8">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-ink" />
            <p className="leading-relaxed text-navy/75">
              <strong className="text-navy">Being clear about what we don&apos;t do: </strong>
              our assistants provide administrative and operational support. We don&apos;t provide legal, tax,
              accounting, financial or medical advice, or any service that requires a professional license. If a task
              needs a licensed professional, we&apos;ll tell you.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Inquiry */}
      <section id="inquiry" aria-labelledby="inquiry-heading" className="bg-navy py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="text-white lg:col-span-4">
            <Eyebrow tone="light">Start here</Eyebrow>
            <h2 id="inquiry-heading" className="font-display mt-6 text-4xl leading-tight sm:text-5xl">
              Tell Us What Support You Need.
            </h2>
            <p className="mt-6 leading-relaxed text-white/70">
              Share a few details about your business and the work you&apos;d like to hand over. We&apos;ll reply to
              talk it through. There&apos;s no obligation, and no pressure.
            </p>
            <ul className="mt-8 space-y-3 text-white/80">
              {["A real person reads every request", "We'll ask questions before suggesting anything", "Your details are used only to respond"].map(
                (t) => (
                  <li key={t} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-gold" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </Reveal>
          <div className="lg:col-span-8">
            <InquiryForm formId="services" />
          </div>
        </Container>
      </section>
    </>
  );
}
