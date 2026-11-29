import { Plus } from "lucide-react";
import { collaborationPrinciples } from "@/content";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const sides = [
  {
    label: "Some people have",
    title: "Opportunities",
    items: ["A growing business", "Clients and real work", "Ideas and momentum"],
    need: "but not enough time or support.",
  },
  {
    label: "Others have",
    title: "Abilities",
    items: ["Time and motivation", "A computer and stable internet", "Communication skills and reliability"],
    need: "but not access to meaningful opportunities.",
  },
];

export function WhyCollaboration() {
  return (
    <section aria-labelledby="why-heading" className="bg-white py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why we believe in collaboration"
              title={
                <span id="why-heading">
                  Nobody Has Everything. <span className="italic text-gold-ink">Everybody Has Something.</span>
                </span>
              }
              intro={
                <>
                  <p>
                    Every person carries a different mix of strengths, experiences and perspectives. What one person
                    lacks, another often has in abundance.
                  </p>
                  <p className="mt-4">
                    We exist to connect those two sides. When we fill each other&apos;s gaps, we create opportunities
                    that would be difficult to reach alone.
                  </p>
                </>
              }
            />
          </Reveal>

          {/* Two halves, one whole */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative grid gap-4 sm:grid-cols-2">
              {sides.map((side, i) => (
                <div
                  key={side.title}
                  className={
                    i === 0
                      ? "rounded-[var(--radius-card)] bg-mist p-8 sm:rounded-r-md"
                      : "rounded-[var(--radius-card)] bg-navy p-8 text-white sm:rounded-l-md"
                  }
                >
                  <p className={i === 0 ? "text-sm text-navy/60" : "text-sm text-white/60"}>{side.label}</p>
                  <h3 className="font-display mt-2 text-3xl">{side.title}</h3>
                  <ul className="mt-6 space-y-3">
                    {side.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className={i === 0 ? "mt-2 size-1.5 shrink-0 rounded-full bg-navy" : "mt-2 size-1.5 shrink-0 rounded-full bg-gold"}
                        />
                        <span className={i === 0 ? "text-navy/80" : "text-white/85"}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className={i === 0 ? "mt-6 text-sm text-navy/60 italic" : "mt-6 text-sm text-white/60 italic"}>
                    …{side.need}
                  </p>
                </div>
              ))}
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-navy shadow-xl ring-8 ring-white sm:flex"
              >
                <Plus className="size-6" strokeWidth={2.5} />
              </span>
            </div>
            <p className="font-display mt-6 text-center text-2xl text-navy sm:text-3xl">
              Together, <span className="italic text-gold-ink">something greater.</span>
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-x-10 gap-y-12 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {collaborationPrinciples.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08}>
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-ink">
                <p.icon aria-hidden className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-navy/70">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
