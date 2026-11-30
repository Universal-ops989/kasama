"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { SiteImage } from "@/lib/images";

/** How long each photo stays on screen (it slowly zooms in the whole time). */
const SHOW_MS = 6000;
/** How long the slide across to the next photo takes. */
const SLIDE_MS = 1000;
/** How far each photo zooms in while it's shown. */
const ZOOM_TO = 1.08;

/**
 * Full-bleed background slideshow for the homepage hero.
 * - Each photo slowly zooms in, then the next one slides in from the right over 1s.
 * - Photos sit behind the content under a navy tint, so the text stays readable.
 *   They're decorative here, so screen readers skip them.
 * - Dots jump to a photo; a button pauses it (moving content must be pausable).
 *   Reduced-motion visitors start paused, with no slide or zoom.
 * Fills its (relatively positioned) parent.
 */
export function HeroSlideshow({ slides }: { slides: SiteImage[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  /** The photo sliding out to the left (null before the first change). */
  const [leaving, setLeaving] = useState<number | null>(null);
  /** The visitor's explicit choice; until they make one, reduced-motion visitors start paused. */
  const [pausedChoice, setPausedChoice] = useState<boolean | null>(null);
  const [started, setStarted] = useState(false);

  const paused = pausedChoice ?? Boolean(reduceMotion);
  const playing = !paused && slides.length > 1;
  const move = reduceMotion ? 0 : SLIDE_MS;

  const goTo = (i: number) => {
    if (i === index) return;
    setLeaving(index);
    setIndex(i);
  };

  // A fresh timer per slide, so jumping to a photo restarts the countdown.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setLeaving(index);
      setIndex((index + 1) % slides.length);
    }, SHOW_MS);
    return () => clearTimeout(t);
  }, [playing, index, slides.length]);

  // Start the first photo's zoom one frame after mount, so it animates instead of appearing pre-zoomed.
  useEffect(() => {
    const raf = requestAnimationFrame(() => setStarted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    // pointer-events-none: this layer covers the whole hero, so it must let clicks
    // through to the buttons and links on top; only the controls below take clicks.
    <div className="pointer-events-none absolute inset-0">
      {/* Photo layer: behind everything else in the hero */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {slides.map((slide, i) => {
          // active: on screen · leaving: sliding out to the left · waiting: parked off-screen right.
          const state = i === index ? "active" : i === leaving ? "leaving" : "waiting";
          return (
            <div
              key={slide.alt}
              className="absolute inset-0 overflow-hidden"
              style={{
                transform: `translateX(${state === "active" ? 0 : state === "leaving" ? -100 : 100}%)`,
                // Parked photos jump off-screen instantly, so they never sweep across the frame.
                transition: state === "waiting" ? "none" : `transform ${move}ms cubic-bezier(0.65, 0, 0.35, 1)`,
                zIndex: state === "active" ? 2 : state === "leaving" ? 1 : 0,
              }}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                placeholder="blur"
                sizes="100vw"
                className="object-cover"
                style={{
                  // Zoom in while shown and keep going as it slides out; reset while parked off-screen.
                  transform: `scale(${state === "waiting" || reduceMotion || !started ? 1 : ZOOM_TO})`,
                  transition: state === "waiting" || reduceMotion ? "none" : `transform ${SHOW_MS + SLIDE_MS}ms linear`,
                }}
              />
            </div>
          );
        })}
        {/* Navy tint: solid enough on phones for the text, a left-to-right fade on wide screens. */}
        <div className="absolute inset-0 z-10 bg-navy/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/80 lg:to-navy/35" />
        <div className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-navy to-transparent" />
      </div>

      {slides.length > 1 && (
        <div
          role="group"
          aria-label="Background photo slideshow"
          className="pointer-events-auto absolute right-4 bottom-4 z-20 flex items-center gap-1 rounded-full bg-navy/60 px-2 py-1 backdrop-blur-sm sm:right-6 sm:bottom-5"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.alt}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show background photo ${i + 1} of ${slides.length}`}
              aria-current={i === index ? "true" : undefined}
              className="group grid size-7 place-items-center rounded-full"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-gold" : "w-1.5 bg-white/60 group-hover:bg-white"
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPausedChoice(!paused)}
            aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
            className="ml-1 grid size-7 place-items-center rounded-full text-white/80 hover:text-white"
          >
            {paused ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
          </button>
        </div>
      )}
    </div>
  );
}
