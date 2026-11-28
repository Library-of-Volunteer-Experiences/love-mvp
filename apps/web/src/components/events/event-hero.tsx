// EventHero: full-width video (or cover photo) with the event name, nonprofit, date, and town over it
// Used on: /events/[event]
// Spec: docs/product/design-inventory.md, "Event page header"
// Decided: the "video hero" layout. Text sits on a dark gradient so it stays readable
// over any footage. Address, Follow, and member actions live in EventSidebar.

import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Heart, MapPin } from 'lucide-react';
import type { EventPublicData, VolunteerViewer } from '@/components/events/event-types';
import { HeroVideo } from '@/components/events/hero-video';
import { LoveButton } from '@/components/events/love-button';
import { NonprofitAvatar } from '@/components/global/nonprofit-avatar';
import { Button } from '@/components/ui/button';
import { formatEventRange } from '@/lib/format-shift';
import { CAUSE_ICONS, DEFAULT_CAUSE_ICON } from '@/lib/tags';

type EventHeroProps = {
  event: EventPublicData;
  viewer: VolunteerViewer | null; // null when logged out
};

export function EventHero({ event, viewer }: EventHeroProps) {
  const shifts = event.roles.flatMap((role) => role.shifts);
  const firstStart = shifts.map((shift) => shift.start).sort()[0];
  // Lucide icons are module-level components, so picking one from a static map is safe.
  const firstCause = event.causeTags[0];
  const Icon = firstCause ? CAUSE_ICONS[firstCause] : DEFAULT_CAUSE_ICON;

  return (
    <section
      aria-labelledby="event-name"
      className="relative isolate overflow-hidden bg-secondary-foreground text-white"
    >
      {/* Still layer: shown when there is no video, or when motion is reduced. */}
      {event.coverUrl ? (
        <Image
          src={event.coverUrl}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="-z-30 object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-30 flex items-center justify-end pr-[8%] text-white/15"
        >
          <Icon className="size-56 sm:size-72" strokeWidth={1} />
        </div>
      )}
      {event.videoUrl && <HeroVideo src={event.videoUrl} />}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/85 via-slate-950/45 to-slate-950/15"
      />

      <div className="mx-auto flex min-h-[min(70svh,40rem)] max-w-6xl flex-col justify-end gap-5 px-4 pt-24 pb-10 sm:px-6 lg:px-8">
        <Link
          href={`/nonprofits/${event.nonprofit.slug}`}
          className="inline-flex min-h-11 items-center gap-3 self-start text-lg font-medium hover:underline"
        >
          <NonprofitAvatar name={event.nonprofit.name} logoUrl={event.nonprofit.logoUrl} />
          {event.nonprofit.name}
        </Link>

        <h1
          id="event-name"
          className="max-w-4xl font-serif text-5xl leading-none tracking-tight italic sm:text-6xl lg:text-7xl"
        >
          {event.name}
        </h1>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg" aria-label="When and where">
          {firstStart && (
            <li className="flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="size-6 shrink-0" />
              <time dateTime={firstStart}>{formatEventRange(shifts)}</time>
            </li>
          )}
          <li className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-6 shrink-0" />
            {event.town}
          </li>
        </ul>

        <div className="mt-1 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="rounded-full">
            <a href="#roles-heading">{viewer ? 'See roles and sign up' : 'See the roles'}</a>
          </Button>
          {viewer ? (
            <LoveButton
              eventName={event.name}
              initialCount={event.loveCount}
              initialLoved={viewer.lovedByMe}
              className="h-14 border-2 border-white/60 px-5 text-white hover:bg-white/15 hover:text-white"
            />
          ) : (
            <p className="inline-flex items-center gap-2">
              <Heart aria-hidden="true" className="size-6" />
              {event.loveCount} {event.loveCount === 1 ? 'love' : 'loves'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
