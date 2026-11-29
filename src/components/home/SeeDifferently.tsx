import { Container, ArrowLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** A short teaser for the "crazy ones" passage featured on the Philosophy page. */
export function SeeDifferently() {
  return (
    <section aria-label="The ones who see things differently" className="border-y border-line bg-mist py-20 sm:py-24">
      <Container>
        <Reveal className="grid items-center gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <blockquote className="font-display text-3xl leading-snug text-navy sm:text-[2.6rem]">
              “Here&apos;s to the crazy ones… the round pegs in the square holes.{" "}
              <span className="italic text-gold-ink">The ones who see things differently.</span>”
            </blockquote>
            <figcaption className="mt-5 text-sm text-navy/60">
              From Apple&apos;s 1997 “Think Different” campaign
            </figcaption>
          </figure>
          <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
            <p className="leading-relaxed text-navy/70">
              A round peg only looks like a misfit in a square hole. We believe every shape has a place where it
              belongs, and that finding it is how great work begins.
            </p>
            <ArrowLink href="/philosophy#see-differently" className="mt-5">
              Why these words matter to us
            </ArrowLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
