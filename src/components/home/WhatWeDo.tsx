import Image from "next/image";
import { homeServices } from "@/content";
import { images } from "@/lib/images";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function WhatWeDo() {
  return (
    <section aria-labelledby="what-heading" className="bg-white py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title={<span id="what-heading">Virtual Assistant Services</span>}
                intro={
                  <>
                    <p>
                      Our first way of putting collaboration into practice: helping small businesses and entrepreneurs
                      in the United States and Canada with the everyday computer-based and administrative work that
                      keeps a business moving.
                    </p>
                    <p className="mt-4">
                      You keep your focus on customers, strategy and growth. A dependable assistant handles the rest.
                    </p>
                  </>
                }
              />
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/services" variant="navy">
                  Explore services
                </ButtonLink>
                <ButtonLink href="/for-businesses" variant="outline-dark" arrow={false}>
                  How it works for businesses
                </ButtonLink>
              </div>
              <div className="relative mt-12 hidden aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] lg:block">
                <Image
                  src={images.workspaceDesk.src}
                  alt={images.workspaceDesk.alt}
                  fill
                  placeholder="blur"
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {homeServices.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 2) * 0.08}
              className="group rounded-[var(--radius-card)] border border-line bg-white p-7 transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(16,29,53,0.35)]"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
                <s.icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-navy/70">{s.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
