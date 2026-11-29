import Image from "next/image";
import { Check, Quote } from "lucide-react";
import { analogies } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { BookMeetingButton, ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Equation } from "@/components/philosophy/Equation";
import { CrazyOnes } from "@/components/philosophy/CrazyOnes";
import { PrinciplesFoundation } from "@/components/philosophy/PrinciplesFoundation";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Our Philosophy: The Power of Complementary Differences",
  description:
    "Nobody has everything. Everybody has something. Discover the philosophy behind our global collaboration: trust, complementary strengths and mutual growth.",
  path: "/philosophy",
  keywords: ["collaboration philosophy", "complementary strengths", "global remote team"],
});


export default function PhilosophyPage() {

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Our Philosophy", path: "/philosophy" }])} />
      <PageHero
        eyebrow="Our philosophy"
        title={
          <>
            The Power of <span className="text-gold italic">Complementary</span> Differences.
          </>
        }
        intro="Why different people, with different strengths, become stronger together, and why we've built a business on that belief."
      >
        <BookMeetingButton />
        <ButtonLink href="/services" variant="outline-light">
          See how we work
        </ButtonLink>
      </PageHero>

      {/* Founding belief */}
      <section aria-labelledby="belief-heading" className="bg-white py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Our founding belief</Eyebrow>
            <h2 id="belief-heading" className="font-display mt-6 text-4xl leading-[1.08] text-navy sm:text-6xl">
              Nobody has everything.
              <br />
              Everybody has something.
              <br />
              <span className="text-gold-ink italic">Together, we can build something greater.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-navy/75 lg:col-span-6 lg:pt-16">
            <p>
              Every person has a different combination of strengths, experiences, abilities and perspectives. None of
              us is complete on our own, and that isn&apos;t a weakness. It&apos;s an invitation to work together.
            </p>
            <p>
              Some people have business opportunities but lack the time, resources or support to make the most of
              them. Others have time, a personal computer, a stable internet connection, strong communication skills and
              the motivation to work, but lack access to meaningful opportunities.
            </p>
            <p>
              We exist to connect these two sides. When we fill each other&apos;s gaps and build on each other&apos;s
              strengths, we create opportunities that would be difficult for anyone to achieve alone.
            </p>
            <p className="font-medium text-navy">
              And at the center of every connection is trust. We want long-term relationships, not short-term
              transactions.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Prominent statement */}
      <section aria-label="Our central statement" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal className="relative mx-auto max-w-5xl text-center">
            <Quote aria-hidden className="mx-auto size-12 text-gold" strokeWidth={1.25} />
            <blockquote className="font-display mt-8 text-3xl leading-[1.2] text-navy sm:text-5xl lg:text-[3.6rem]">
              We don&apos;t have to be the same to build something together.{" "}
              <span className="text-gold-ink italic">
                We just need to understand how our differences can make each other stronger.
              </span>
            </blockquote>
          </Reveal>
        </Container>
      </section>

      {/* Analogies in depth */}
      <section aria-labelledby="analogies-heading" className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Three lessons from the world around us"
              title={<span id="analogies-heading">Food. Nature. Skyscrapers.</span>}
              intro="Three everyday examples that explain how we see business collaboration."
            />
          </Reveal>

          <div className="mt-20 space-y-28">
            {analogies.map((a) => (
              <article key={a.key} aria-labelledby={`analogy-${a.key}`}>
                <Reveal>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
                    <Image
                      src={a.image.src}
                      alt={a.image.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1280px) 1200px, 100vw"
                      className="object-cover"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10">
                      <div>
                        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                          <a.icon aria-hidden className="size-4" />
                          {a.number} · {a.label}
                        </p>
                        <h3
                          id={`analogy-${a.key}`}
                          className="font-display mt-3 max-w-2xl text-3xl leading-tight text-white sm:text-5xl"
                        >
                          {a.deep.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </Reveal>
                <div className="mt-12 grid gap-10 lg:grid-cols-12">
                  <Reveal className="space-y-5 text-lg leading-relaxed text-navy/75 lg:col-span-7">
                    {a.deep.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </Reveal>
                  <Reveal delay={0.1} className="lg:col-span-5">
                    <div className="rounded-[var(--radius-card)] bg-mist p-8">
                      <p className="text-xs font-semibold tracking-[0.2em] text-gold-ink uppercase">What it teaches us</p>
                      <ul className="mt-5 space-y-4">
                        {a.deep.takeaways.map((t) => (
                          <li key={t} className="flex gap-3">
                            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                              <Check aria-hidden className="size-3.5" strokeWidth={3} />
                            </span>
                            <span className="font-medium text-navy">{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Equation */}
      <section aria-labelledby="equation-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-50" />
        <div aria-hidden className="absolute top-0 left-1/2 -z-10 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
        <Container>
          <Reveal>
            <SectionHeading
              tone="light"
              align="center"
              eyebrow="The formula we believe in"
              title={<span id="equation-heading">How something greater is made.</span>}
            />
          </Reveal>
          <div className="mt-16">
            <Equation />
          </div>
          <Reveal className="mx-auto mt-14 max-w-2xl text-center text-white/70">
            <p>
              Remove any one part and the result changes. Without different people, there&apos;s nothing to combine.
              Without trust, nothing holds. Without collaboration, strengths stay separate. Together, they add up to
              more than their sum.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Think Different passage */}
      <CrazyOnes />

      {/* Principles */}
      <section aria-labelledby="principles-heading" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Our six principles"
              title={<span id="principles-heading">Built like a building: from the ground up.</span>}
              intro="Every principle we hold rests on one foundation. Without trust, nothing above it can stand."
            />
          </Reveal>
          <div className="mt-16">
            <PrinciplesFoundation />
          </div>
          <Reveal className="mt-16 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/services" variant="navy">
              See how we put it into practice
            </ButtonLink>
            <ButtonLink href="/join" variant="outline-dark" arrow={false}>
              Bring your strengths
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <FinalCta intro={`${siteConfig.philosophy} If that resonates with you, we'd love to hear from you.`} />
    </>
  );
}
