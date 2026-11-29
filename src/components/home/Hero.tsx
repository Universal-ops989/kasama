import Image from "next/image";
import { images } from "@/lib/images";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { HeroSlideshow } from "./HeroSlideshow";

/** Background slideshow, in order. Add, remove or reorder photos here (registry: src/lib/images.ts). */
const backgroundSlides = [
  images.bgHikersSummit,
  images.bgOfficeLaugh,
  images.bgOfficeBlazer,
  images.bgHeadsetLaptop,
  images.bgVideoMeeting,
  images.bgHeadsetDesk,
  images.bgDataReview,
];

const principles = [
  "Trust",
  "Collaboration",
  "Complementary Strengths",
  "Communication",
  "Shared Opportunities",
  "Mutual Growth",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Architectural backdrop: a quiet grid of structural lines */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 75%)",
        }}
      />
      <div aria-hidden className="absolute top-1/3 -left-40 -z-10 size-[30rem] rounded-full bg-midnight blur-3xl" />
      <div aria-hidden className="absolute -top-20 right-0 -z-10 size-[28rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative">
      <HeroSlideshow slides={backgroundSlides} />
      <Container className="grid items-center gap-14 pt-32 pb-16 sm:pt-40 lg:min-h-[92vh] lg:grid-cols-12 lg:gap-10 lg:pt-36 lg:pb-24">
        <div className="lg:col-span-6">
          <Reveal>
            <h1 className="font-display text-[2.9rem] leading-[1] font-medium sm:text-7xl lg:text-[5.1rem]">
              <Eyebrow as="span" tone="light" className="mb-7">
                Virtual assistant services · USA &amp; Canada
              </Eyebrow>{" "}
              Different Strengths.{" "}
              <span className="text-gold italic">One Greater Possibility.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-white/85">
              Reliable virtual assistant services for small businesses in the United States and Canada, from a
              Philippine team that works during North American business hours.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/60">
              Connecting people, complementing abilities, and creating meaningful opportunities through trust and
              collaboration.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/philosophy" variant="gold">
                Explore Our Philosophy
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">
                Work With Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Image composition */}
        <Reveal delay={0.15} className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src={images.heroCollaboration.src}
                alt={images.heroCollaboration.alt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-navy shadow-2xl sm:block lg:-left-12 lg:w-52">
              <div className="relative aspect-square">
                <Image
                  src={images.handsTogether.src}
                  alt={images.handsTogether.alt}
                  fill
                  placeholder="blur"
                  sizes="13rem"
                  className="object-cover"
                />
              </div>
            </div>

            <figure className="absolute -top-6 right-4 max-w-[15rem] rounded-2xl bg-white p-5 text-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] sm:right-6 lg:-right-6">
              <blockquote className="font-display text-lg leading-snug">
                “Nobody has everything. Everybody has something.”
              </blockquote>
              <figcaption className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-gold-ink uppercase">
                <span aria-hidden className="h-px w-5 bg-current" />
                Our founding belief
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Container>
      </div>

      {/* Principles ribbon */}
      <div className="border-t border-white/10">
        <Container>
          <ul
            aria-label="Our principles"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-6 text-[0.72rem] font-semibold tracking-[0.2em] text-white/55 uppercase sm:justify-between"
          >
            {principles.map((p, i) => (
              <li key={p} className="flex items-center gap-6">
                {i > 0 && <span aria-hidden className="hidden size-1 rounded-full bg-gold sm:block" />}
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
