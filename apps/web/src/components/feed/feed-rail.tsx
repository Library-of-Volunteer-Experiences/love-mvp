// FeedRail: "Coming up", the viewer's upcoming shifts beside the feed
// Used on: /homepage (logged in). Beside the feed on xl (and stays in view while the feed
// scrolls); under it on smaller screens, where NextShiftCard covers the next one up top.
// Decided (calm theme): one soft panel. Each row leads with a small "illuminated" date tile
// (the same date treatment as the feed cards and event sidebar), then the event, the nonprofit
// with its avatar so you recognize who you're helping, and the time. The soonest is marked
// "Next". The whole row is a link to the event.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { EventCardData } from '@/components/events/event-card';
import { NonprofitAvatar } from '@/components/global/nonprofit-avatar';
import { dateParts, formatShift, formatTimeRange } from '@/lib/format-shift';

export function FeedRail({ events }: { events: EventCardData[] }) {
  const upcoming = [...events].sort((a, b) => a.nextShift.start.localeCompare(b.nextShift.start));

  return (
    <section aria-labelledby="coming-up-heading" className="overflow-hidden rounded-lg bg-card">
      <h2
        id="coming-up-heading"
        className="px-5 pt-5 pb-3 font-mono text-sm tracking-label text-muted-foreground uppercase"
      >
        Coming up
      </h2>

      <ul className="divide-y divide-border border-y border-border">
        {upcoming.map((event, index) => {
          const date = dateParts(event.nextShift.start);
          return (
            <li key={event.id}>
              <Link
                href={`/events/${event.id}`}
                className="flex gap-4 px-5 py-4 transition-colors hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
              >
                {/* Decorative: the time line below says the same date. */}
                <span
                  aria-hidden="true"
                  className="flex w-14 shrink-0 flex-col items-center justify-center self-start rounded-lg bg-brand-soft py-2"
                >
                  <span className="font-serif text-3xl leading-none text-brand">{date.day}</span>
                  <span className="mt-1 font-mono text-xs tracking-label text-muted-foreground uppercase">
                    {date.month}
                  </span>
                </span>

                <span className="flex min-w-0 flex-col gap-1">
                  {index === 0 && (
                    <span className="w-fit rounded-full bg-brand px-2 py-0.5 font-mono text-xs tracking-label text-brand-foreground uppercase">
                      Next
                    </span>
                  )}
                  <span className="font-serif text-xl leading-tight">{event.name}</span>
                  <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                    <NonprofitAvatar
                      name={event.nonprofit.name}
                      logoUrl={event.nonprofit.logoUrl}
                      className="size-6 text-xs"
                    />
                    <span className="truncate">{event.nonprofit.name}</span>
                  </span>
                  <time dateTime={event.nextShift.start} className="text-muted-foreground">
                    <span className="sr-only">
                      {formatShift(event.nextShift.start, event.nextShift.end)}
                    </span>
                    <span aria-hidden="true">
                      {date.weekday} · {formatTimeRange(event.nextShift.start, event.nextShift.end)}
                    </span>
                  </time>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/my-signups"
        className="flex min-h-11 items-center justify-between gap-2 px-5 py-3 text-brand hover:bg-accent/60"
      >
        See all your sign-ups
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
