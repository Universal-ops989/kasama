import Image from "next/image";
import { analogies } from "@/content";
import { ArrowLink, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { SiteImage } from "@/lib/images";

const zoom = "object-cover transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.05]";

/*
 * Lead photo plus five supporting photos.
 * sm and up: the lead fills a 2×2 block, two photos sit beside it, three run underneath.
 * Flipped rows mirror the block so the lead sits on the outer edge.
 * Phones: the lead spans the full width with three photos below it (the last two are hidden).
 */
const sideTile = [
  ["sm:col-start-3 sm:row-start-1", "sm:col-start-1 sm:row-start-1"],
  ["sm:col-start-3 sm:row-start-2", "sm:col-start-1 sm:row-start-2"],
];

function AnalogyGallery({ lead, gallery, flip }: { lead: SiteImage; gallery: SiteImage[]; flip: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      <div
        className={cn(
          "group relative col-span-3 aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:col-span-2 sm:row-span-2 sm:aspect-auto",
          flip ? "sm:col-start-2 sm:row-start-1" : "sm:col-start-1 sm:row-start-1",
        )}
      >
        <Image src={lead.src} alt={lead.alt} fill placeholder="blur" sizes="(min-width: 1024px) 38vw, (min-width: 640px) 62vw, 92vw" className={zoom} />
      </div>
      {gallery.slice(0, 5).map((img, i) => (
        <div
          key={img.alt}
          className={cn(
            "group relative aspect-[4/3] overflow-hidden rounded-2xl",
            i < 2 && sideTile[i][flip ? 1 : 0],
            i >= 3 && "hidden sm:block",
          )}
        >
          <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 30vw" className={zoom} />
        </div>
      ))}
    </div>
  );
}

export function PowerOfDifferences() {
  return (
    <section id="power-of-differences" aria-labelledby="differences-heading" className="bg-mist py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The power of differences"
            title={<span id="differences-heading">The best things in life are made of different parts.</span>}
            intro="Look closely at anything you admire, whether a meal, a landscape or a skyline, and you'll find the same truth: it works because its parts are different."
          />
        </Reveal>

        <div className="mt-20 space-y-24 sm:space-y-32">
          {analogies.map((a, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={a.key} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
                  <AnalogyGallery lead={a.image} gallery={a.gallery} flip={flip} />
                </Reveal>

                <Reveal delay={0.1} className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-6xl leading-none text-gold-ink/30">{a.number}</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-1.5 text-sm font-semibold text-navy">
                      <a.icon aria-hidden className="size-4 text-gold-ink" />
                      {a.label}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-4xl leading-tight text-navy sm:text-[2.75rem]">{a.title}</h3>
                  {a.body.map((p) => (
                    <p key={p} className="mt-5 text-lg leading-relaxed text-navy/70">
                      {p}
                    </p>
                  ))}
                  <div className="mt-8 border-l-2 border-gold pl-5">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold-ink uppercase">In business</p>
                    <p className="mt-2 text-lg leading-relaxed font-medium text-navy">{a.lesson}</p>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-28 max-w-4xl text-center">
          <div aria-hidden className="mx-auto mb-10 flex w-fit items-center gap-3">
            <span className="h-px w-16 bg-navy/20" />
            <span className="size-2 rotate-45 bg-gold" />
            <span className="h-px w-16 bg-navy/20" />
          </div>
          <p className="font-display text-3xl leading-tight text-navy sm:text-5xl">
            Business follows the same principle.{" "}
            <span className="italic text-gold-ink">Different people, different strengths, one shared vision.</span>
          </p>
          <ArrowLink href="/philosophy" className="mt-10">
            Read our full philosophy
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}
