import { ShieldCheck } from "lucide-react";
import { coreValues } from "@/content";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function CoreValues() {
  const [trust, ...rest] = coreValues;
  return (
    <section aria-labelledby="values-heading" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Our core values" title={<span id="values-heading">What we stand on.</span>} />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-navy p-10 text-white sm:p-12">
              <div aria-hidden className="absolute -bottom-20 -left-20 size-72 rounded-full bg-gold/15 blur-3xl" />
              <ShieldCheck aria-hidden className="relative size-10 text-gold" strokeWidth={1.5} />
              <div className="relative mt-16">
                <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Value 01 · Our foundation</p>
                <h3 className="font-display mt-4 text-6xl tracking-tight sm:text-7xl">{trust.name.toUpperCase()}</h3>
                <p className="font-display mt-4 text-2xl text-gold italic">{trust.line}</p>
                <p className="mt-6 max-w-md leading-relaxed text-white/75">{trust.body}</p>
              </div>
            </article>
          </Reveal>

          <ul className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {rest.map((v, i) => (
              <Reveal as="li" key={v.name} delay={i * 0.06} className="bg-white p-8 sm:p-10">
                <p className="text-xs font-semibold tracking-[0.25em] text-navy/45 uppercase">
                  Value {String(i + 2).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-wide text-navy uppercase">{v.name}</h3>
                <p className="font-display mt-2 text-lg text-gold-ink italic">{v.line}</p>
                <p className="mt-4 leading-relaxed text-navy/70">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
