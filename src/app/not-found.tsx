import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy pt-24 text-white">
      <Container className="text-center">
        <p className="font-display text-8xl text-gold/40 sm:text-9xl">404</p>
        <h1 className="font-display mt-6 text-4xl sm:text-5xl">This piece doesn&apos;t fit here.</h1>
        <p className="mx-auto mt-5 max-w-md text-white/70">
          The page you&apos;re looking for may have moved or never existed. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" arrow={false}>
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
