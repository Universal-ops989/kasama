import { sixPrinciples } from "@/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Six principles drawn as a building: Trust is the foundation that every other
 * principle rests on. Reads top-to-bottom for screen readers as a simple list.
 */
export function PrinciplesFoundation() {
  const [trust, collaboration, complementary, communication, shared, growth] = sixPrinciples;
  const rows = [
    [shared, growth],
    [collaboration, complementary, communication],
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <ul className="space-y-3" aria-label="Our six principles, with trust as the foundation">
        {rows.map((row, ri) => (
          <li key={ri}>
            <ul className={ri === 0 ? "mx-auto grid max-w-3xl gap-3 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-3"}>
              {row.map((p, i) => (
                <Reveal as="li" key={p.name} delay={(1 - ri) * 0.2 + i * 0.05 + 0.15}>
                  <div className="h-full rounded-2xl border border-line bg-white p-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_-30px_rgba(16,29,53,0.4)]">
                    <h3 className="text-lg font-semibold text-navy">{p.name}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-navy/70">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </li>
        ))}
        <Reveal as="li">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-center text-white sm:p-10">
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2"
              style={{ background: "repeating-linear-gradient(90deg, #F5B94C 0 24px, transparent 24px 32px)" }}
            />
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">The foundation</p>
            <h3 className="font-display mt-3 text-5xl sm:text-6xl">{trust.name}</h3>
            <p className="mx-auto mt-3 max-w-xl text-white/75">{trust.body}</p>
          </div>
        </Reveal>
      </ul>
    </div>
  );
}
