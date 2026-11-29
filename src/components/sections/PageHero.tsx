import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/images";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** Dark editorial hero used at the top of every interior page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
  eyebrowInHeading = false,
}: {
  /** Put the eyebrow inside the <h1>, so its keywords count as part of the page's main heading. */
  eyebrowInHeading?: boolean;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: SiteImage;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover opacity-35"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        </>
      )}
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-40" />
      <div
        aria-hidden
        className="absolute -right-40 -bottom-40 -z-10 size-[34rem] rounded-full bg-gold/10 blur-3xl"
      />
      <Container>
        <Reveal>
          {eyebrowInHeading ? (
            <h1 className="font-display max-w-4xl text-5xl leading-[1.02] font-medium sm:text-6xl lg:text-7xl">
              <Eyebrow as="span" tone="light" className="mb-6">
                {eyebrow}
              </Eyebrow>{" "}
              {title}
            </h1>
          ) : (
            <>
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
              <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[1.02] font-medium sm:text-6xl lg:text-7xl">
                {title}
              </h1>
            </>
          )}
          {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{intro}</div>}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
