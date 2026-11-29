// FeedRail: "Coming up", a short list of the viewer's upcoming shifts beside the feed
// Used on: /homepage (logged in)

import Link from 'next/link';
import type { EventCardData } from '@/components/events/event-card';
import { formatShift } from '@/lib/format-shift';

export function FeedRail({ events }: { events: EventCardData[] }) {
  return (
    <section aria-labelledby="coming-up-heading">
      <h2
        id="coming-up-heading"
        className="mb-4 font-serif text-4xl leading-none sm:text-5xl xl:mb-8 xl:flex xl:h-12 xl:items-end"
      >
        Coming up
      </h2>
      <ul className="divide-y divide-border rounded-lg bg-card">
        {events.map((event) => (
          <li key={event.id}>
            <Link
              href={`/events/${event.id}`}
              className="flex min-h-11 flex-col gap-0.5 px-5 py-4 hover:bg-accent"
            >
              <span className="font-serif text-xl">{event.name}</span>
              <time dateTime={event.nextShift.start} className="text-muted-foreground">
                {formatShift(event.nextShift.start, event.nextShift.end)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
