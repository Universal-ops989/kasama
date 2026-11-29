import { ArrowUpRight } from "lucide-react";
import { activeSocials } from "@/config/site";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/primitives";
import { ContactOptions } from "@/components/contact/ContactOptions";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch about virtual assistant support for your business, collaborating with our global team, or partnership opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Every Meaningful Relationship <span className="text-gold italic">Starts With a Conversation.</span>
          </>
        }
        intro="Whether you're a business owner, a potential collaborator or exploring a partnership, choose the option that fits and we'll take it from there."
        image={images.conversation}
      />

      <section aria-label="Ways to contact us" className="bg-mist py-20 sm:py-28">
        <Container>
          <ContactOptions />

          {activeSocials.length > 0 && (
            <div className="mt-20 flex flex-col gap-5 border-t border-navy/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-2xl text-navy">Follow along</h2>
              <ul className="flex flex-wrap gap-3">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-medium text-navy transition hover:border-navy"
                    >
                      {s.label}
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
