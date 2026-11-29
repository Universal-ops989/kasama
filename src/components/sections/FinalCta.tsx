import Image from "next/image";
import { images } from "@/lib/images";
import { BookMeetingButton, ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta({
  title = "Let's Build Something Greater Together.",
  intro = "Whether you need dependable support for your business or you're ready to contribute your strengths, the first step is the same: a conversation.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy text-white sm:rounded-[2.5rem]">
        <Image
          src={images.horizonTogether.src}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-40"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/80 to-navy/30" />
        <Container className="py-24 text-center sm:py-36">
          <Reveal>
            <Eyebrow tone="light" className="justify-center">
              Start the conversation
            </Eyebrow>
            <h2 id="final-cta-heading" className="font-display mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">
              {title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
            <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <ButtonLink href="/for-businesses#request" variant="gold">
                Looking for Virtual Assistant Support?
              </ButtonLink>
              <ButtonLink href="/join#apply" variant="outline-light">
                Interested in Collaborating?
              </ButtonLink>
            </div>
            <div className="mt-6 flex justify-center">
              <BookMeetingButton variant="ghost-light" label="Or book a 30-minute meeting" className="underline-offset-4 hover:underline" />
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
