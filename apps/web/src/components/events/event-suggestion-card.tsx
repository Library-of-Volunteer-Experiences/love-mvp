// EventSuggestionCard: a compact "you might also like" card
// Used on: /events/[event] ("More ways to help nearby")
// Spec: docs/product/design-inventory.md, "Suggestion card"
// Decided (calm theme): date-first, like the mockup's recommendation cards. The big date and
// the name are what you scan; the whole card is one link.

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { dateParts, formatShift, formatTimeRange } from '@/lib/format-shift';

export type EventSuggestion = {
  id: string;
  name: string;
  nonprofitName: string;
  coverUrl: string | null; // shown on top when the nonprofit uploaded one
  town: string;
  start: string; // first upcoming shift, ISO 8601 with offset
  end: string;
  spotsLeft: number;
};

export function EventSuggestionCard({ event }: { event: EventSuggestion }) {
  const date = dateParts(event.start);
  return (
    <article className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-lg bg-card p-6 transition-colors hover:bg-accent/60">
      {event.coverUrl && (
        <div className="relative -mx-6 -mt-6 mb-2 aspect-3/2">
          <Image
            src={event.coverUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <p aria-hidden="true" className="flex flex-col border-b border-border pb-4">
        <span className="font-serif text-6xl leading-none">{date.day}</span>
        <span className="mt-1 font-mono text-sm tracking-label text-muted-foreground uppercase">
          {date.month} · {date.weekday}
        </span>
      </p>
      <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
        <span className="sr-only">{formatShift(event.start, event.end)}</span>
        <span aria-hidden="true">{formatTimeRange(event.start, event.end)}</span>
        {' · '}
        {event.town}
      </p>
      <h3 className="font-serif text-2xl leading-tight">
        <Link
          href={`/events/${event.id}`}
          className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:ring-[3px] after:focus-visible:ring-ring"
        >
          {event.name}
        </Link>
      </h3>
      <p className="text-muted-foreground">{event.nonprofitName}</p>
      <p className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
        <span>{event.spotsLeft === 0 ? 'Full' : `${event.spotsLeft} spots open`}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-5 text-brand motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        />
      </p>
    </article>
  );
}
