import Image from "next/image";
import { siteConfig } from "@/config/site";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "About Us: The Meaning of Kasama",
  description: `${siteConfig.name} provides virtual assistant services to small businesses in the United States and Canada. In Filipino, kasama means companion: someone who goes with you.`,
  path: "/about",
});

const chapters = [
  {
    label: "Who we are",
    title: "A global team of entrepreneurs.",
    body: "We come from different countries, cultures and backgrounds, and that's exactly the point. We started this business because we've seen, again and again, that people with different strengths achieve more together than any of them could alone.",
  },
  {
    label: "Where we're starting",
    title: "Virtual assistant services.",
    body: "Our first focus is practical: helping small businesses and entrepreneurs in the United States and Canada with dependable virtual assistance, while creating meaningful remote opportunities for capable people around the world.",
  },
  {
    label: "Where we're going",
    title: "Wherever collaboration leads.",
    body: "Virtual assistance is our beginning, not our boundary. As relationships deepen and trust grows, we intend to explore new ways for complementary strengths to create shared opportunities.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built on one belief: <span className="text-gold italic">together is greater.</span>
          </>
        }
        intro={siteConfig.mission}
        image={images.horizonTogether}
      />

      {/* The story behind the name. Rewrite or remove this section if the brand name changes. */}
      <section aria-labelledby="name-heading" className="bg-mist py-24 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Our name</Eyebrow>
            <p className="font-display mt-6 text-7xl leading-none text-navy sm:text-8xl">
              Kasama<span className="text-gold-ink">.</span>
            </p>
            <p className="mt-5 text-navy/60">
              <span className="font-semibold text-navy">ka·SAH·ma</span> <span aria-hidden>·</span> Filipino{" "}
              <span aria-hidden>·</span> <em>noun</em>
            </p>
            <p className="mt-2 text-xl text-navy">Companion; someone who goes with you.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <h2 id="name-heading" className="font-display text-3xl leading-tight text-navy sm:text-4xl">
              Not a vendor at arm&apos;s length. Someone who goes with you.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/70">
              In Filipino, <em>kasama</em> is the word for the person beside you: a teammate, a partner, a companion on
              the road. It means sharing the work and the journey, not just showing up for a task.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-navy/70">
              That&apos;s the relationship we want with every business we support. A kasama learns how you work, takes
              real responsibility, and keeps going with you as your business grows. The &ldquo;VA&rdquo; simply says what
              we do: virtual assistance for small businesses in the United States and Canada.
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="about-heading" className="bg-white py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Our story"
                title={<span id="about-heading">We&apos;re at the beginning, and proud of it.</span>}
                intro="We'd rather earn your trust one honest conversation at a time than impress you with claims. Here's who we are, plainly."
              />
              <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
                <Image src={images.seedling.src} alt={images.seedling.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <div className="space-y-16 lg:col-span-7">
            {chapters.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05} className="border-t border-line pt-10">
                <Eyebrow>{c.label}</Eyebrow>
                <h3 className="font-display mt-4 text-3xl text-navy sm:text-4xl">{c.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-navy/70">{c.body}</p>
              </Reveal>
            ))}
            <Reveal className="rounded-[var(--radius-card)] bg-mist p-8 sm:p-10">
              <p className="font-display text-2xl leading-snug text-navy sm:text-3xl">“{siteConfig.philosophy}”</p>
              <ArrowLink href="/philosophy" className="mt-6">
                Read our philosophy
              </ArrowLink>
            </Reveal>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
