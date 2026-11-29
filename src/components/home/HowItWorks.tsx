import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CollaborationWorkflow } from "./CollaborationWorkflow";

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-50" />
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="light"
            eyebrow="How collaboration works"
            title={<span id="how-heading">Seven clear steps, from first conversation to lasting partnership.</span>}
          />
          <p className="max-w-sm text-white/65 lg:pb-2">
            Select a step to see what happens. No guesswork, no hidden stages, just a clear, shared process.
          </p>
        </Reveal>
        <div className="mt-16">
          <CollaborationWorkflow />
        </div>
      </Container>
    </section>
  );
}
