// NextShiftCard: the viewer's next shift, above the feed
// Used on: /homepage (logged in), below xl only (on xl the "Coming up" rail sits beside the feed)

import Link from 'next/link';
import type { EventCardData } from '@/components/events/event-card';
import { Button } from '@/components/ui/button';
import { formatShift } from '@/lib/format-shift';
import { cn } from '@/lib/utils';

export function NextShiftCard({ event, className }: { event: EventCardData; className?: string }) {
  return (
    <section
      aria-labelledby="next-shift-heading"
      className={cn('flex flex-col gap-3 rounded-lg bg-brand-soft p-5 sm:p-6', className)}
    >
      <h2
        id="next-shift-heading"
        className="font-mono text-sm tracking-label text-muted-foreground uppercase"
      >
        Your next shift
      </h2>
      <p className="font-serif text-3xl leading-tight">{event.name}</p>
      <p>
        <time dateTime={event.nextShift.start}>
          {formatShift(event.nextShift.start, event.nextShift.end)}
        </time>
        {' · '}
        {event.town}
      </p>
      <Button asChild className="mt-2 w-fit">
        <Link href={`/events/${event.id}`}>View details</Link>
      </Button>
    </section>
  );
}
