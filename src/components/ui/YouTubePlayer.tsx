"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";

/**
 * Click-to-play YouTube player. Shows the video's thumbnail (light, no YouTube
 * scripts loaded) and swaps in the real player, playing on our page, on click.
 */
export function YouTubePlayer({
  videoId,
  title,
  caption,
  className,
}: {
  videoId: string;
  title: string;
  caption?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  return (
    <figure className={className}>
      <div className="relative aspect-video overflow-hidden rounded-[1.5rem] border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 size-full cursor-pointer"
            aria-label={`Play video: ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              loading="lazy"
              // maxresdefault doesn't exist for every video; fall back to hqdefault.
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120) setThumb(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
              }}
              onError={() => setThumb(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            {/* YouTube-style play button: red rounded rectangle, white triangle. */}
            <svg
              aria-hidden
              viewBox="0 0 68 48"
              className="absolute top-1/2 left-1/2 h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110"
            >
              <path
                d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                className="fill-[#FF0000] transition-colors duration-300 group-hover:fill-[#CC0000]"
              />
              <path d="M45 24 27 14v20z" fill="#FFFFFF" />
            </svg>
            {caption && (
              <span className="absolute inset-x-0 bottom-0 p-5 text-left text-sm font-medium text-white">{caption}</span>
            )}
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex justify-end">
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-white/55 transition hover:text-gold"
        >
          Watch on YouTube
          <ExternalLink aria-hidden className="size-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}
