'use client';

// HeroVideo: the muted, looping video behind the event hero, with a pause button
// Used on: /events/[event] (inside EventHero)
// WCAG 2.2.2: anything that moves for more than 5 seconds needs a way to pause it.
// With reduced motion the video and its button are hidden, and the still
// fallback behind them (cover photo or tinted block) shows instead.

import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function HeroVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPaused(false);
      video.play().catch(() => setPaused(true));
    } else {
      video.pause();
      setPaused(true);
    }
  }

  return (
    <>
      {/* Decorative: the event name and details are always shown as text over it. */}
      <video
        ref={videoRef}
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        className="absolute top-4 right-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/50 bg-slate-950/40 text-white backdrop-blur-sm hover:bg-slate-950/60 focus-visible:ring-[3px] focus-visible:ring-white focus-visible:outline-none motion-reduce:hidden sm:right-6"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-5" />
        ) : (
          <Pause aria-hidden="true" className="size-5" />
        )}
      </button>
    </>
  );
}
