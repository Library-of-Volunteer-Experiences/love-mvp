// FeedVideoBand: a short, full-width band of real footage near the top of the feed
// Used on: /homepage (logged in)
// The site's own video (/hero.mp4), not an event's, so it's always there. Muted and looping
// with a pause button (WCAG 2.2.2); with reduced motion the video hides and the still behind it
// shows. Decorative: the words over it carry the message.

import Image from 'next/image';
import { APP_CLIENT } from '@love/shared';
import { HeroVideo } from '@/components/events/hero-video';
import { cn } from '@/lib/utils';

export function FeedVideoBand({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="video-band-heading"
      className={cn(
        'relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-secondary text-white sm:aspect-[21/9]',
        className
      )}
    >
      <Image
        src="/hero-poster.jpg"
        alt=""
        fill
        sizes="(min-width: 768px) 42rem, 100vw"
        className="-z-30 object-cover"
      />
      <HeroVideo src="/hero.mp4" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-black/25 to-transparent"
      />
      <div className="p-5 sm:p-6">
        <p className="font-mono text-sm tracking-label text-white/85 uppercase">
          This week in {APP_CLIENT}
        </p>
        <h2 id="video-band-heading" className="mt-1 font-serif text-3xl leading-tight sm:text-4xl">
          An hour of your time, someone&rsquo;s whole afternoon.
        </h2>
      </div>
    </section>
  );
}
