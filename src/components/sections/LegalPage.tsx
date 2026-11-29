import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/primitives";

/**
 * Shared layout for legal pages. The text supplied is a starting template.
 * Have it reviewed by a qualified professional for your jurisdiction before launch.
 */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: ReactNode;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <>
      <section className="bg-navy pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <Container>
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">Legal</p>
          <h1 className="font-display mt-5 text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-5 text-white/60">Last updated: {siteConfig.legalLastUpdated}</p>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-32 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#section-${i + 1}`} className="text-navy/60 transition hover:text-navy">
                    {i + 1}. {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="max-w-3xl lg:col-span-9">
            <div className="text-lg leading-relaxed text-navy/80">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.heading} id={`section-${i + 1}`} className="mt-12">
                <h2 className="font-display text-2xl text-navy sm:text-3xl">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-navy/75 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </article>
        </Container>
      </section>
    </>
  );
}
