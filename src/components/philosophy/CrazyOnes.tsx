import Image from "next/image";
import { images } from "@/lib/images";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { YouTubePlayer } from "@/components/ui/YouTubePlayer";

/** YouTube video shown (click to play) under the section intro. */
const VIDEO_ID = "1UiFExpWQ3U";

/**
 * Quoted passage from Apple's 1997 "Think Different" campaign, presented with
 * attribution as an inspiration, followed by our own interpretation.
 */
const stanzas: string[][] = [
  ["Here’s to the crazy ones."],
  [
    "The misfits.",
    "The rebels.",
    "The troublemakers.",
    "The round pegs in the square holes.",
    "The ones who see things differently.",
  ],
  ["They’re not fond of rules.", "And they have no respect for the status quo."],
  [
    "You can quote them, disagree with them,",
    "glorify or vilify them.",
    "About the only thing you can’t do is ignore them.",
    "Because they change things.",
    "They push the human race forward.",
  ],
  ["And while some may see them as the crazy ones,", "we see genius."],
  ["Because the people who are crazy enough to think", "they can change the world, are the ones who do."],
];

export function CrazyOnes() {
  return (
    <section
      id="see-differently"
      aria-labelledby="see-differently-heading"
      className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-36"
    >
      <Image
        src={images.horizonTogether.src}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover opacity-20"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/85 to-ink" />

      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow tone="light">For the ones who see differently</Eyebrow>
              <h2 id="see-differently-heading" className="font-display mt-6 text-4xl leading-tight sm:text-5xl">
                The words that remind us why differences matter.
              </h2>
              <p className="mt-6 leading-relaxed text-white/65">
                Few passages capture our belief as clearly as this one. It celebrates the people who don&apos;t fit
                the mold, because they are so often the ones who move the world forward.
              </p>
              <YouTubePlayer
                videoId={VIDEO_ID}
                title="The Power of Complementary Differences"
                caption="Watch: why our differences make us stronger"
                className="mt-10"
              />
            </div>
          </Reveal>

          <figure className="lg:col-span-8">
            <blockquote className="space-y-8 border-l-2 border-gold/60 pl-6 sm:space-y-10 sm:pl-10">
              {stanzas.map((lines, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p
                    className={
                      i === 0
                        ? "font-display text-4xl leading-tight text-gold italic sm:text-6xl"
                        : i === stanzas.length - 1
                          ? "font-display text-3xl leading-snug text-white sm:text-[2.6rem]"
                          : "font-display text-2xl leading-snug text-white/85 sm:text-[2rem]"
                    }
                  >
                    {lines.map((line, j) => (
                      <span key={j} className="block">
                        {line === "we see genius." ? <span className="text-gold italic">{line}</span> : line}
                      </span>
                    ))}
                  </p>
                </Reveal>
              ))}
            </blockquote>
            <figcaption className="mt-10 pl-6 text-sm tracking-wide text-white/55 sm:pl-10">
              Apple&apos;s 1997 “Think Different” campaign
            </figcaption>
          </figure>
        </div>

        {/* Our interpretation */}
        <Reveal className="mt-24 grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">What it means to us</p>
            <p className="font-display mt-4 text-3xl leading-tight sm:text-4xl">
              A round peg isn&apos;t a flaw. <span className="text-gold italic">It&apos;s a shape looking for its place.</span>
            </p>
          </div>
          <div className="space-y-5 leading-relaxed text-white/75 lg:col-span-7">
            <p>
              The “round pegs in the square holes” are only misfits when someone insists every hole must be square.
              Put the same peg where its shape belongs and it fits perfectly.
            </p>
            <p>
              That is the work we care about most: understanding each person&apos;s shape, their strengths, habits,
              experience and perspective, and finding the place where it fits and adds the most value.
            </p>
            <p>
              Respect for differences doesn&apos;t mean disrespect for trust. We pair fresh perspectives with reliability,
              clear agreements and accountability, because that combination is what changes things for the businesses
              and people we work with.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
