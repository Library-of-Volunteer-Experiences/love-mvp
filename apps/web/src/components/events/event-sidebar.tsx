// EventSidebar: when and where, how many spots are open, the nonprofit (+ Follow), the
// coordinator, and member actions
// Used on: /events/[event]. Beside the details on wide screens (sticky), right under the hero on phones.
// Spec: docs/product/design-inventory.md, "Event sidebar"
// Decided (calm theme): one soft panel read top to bottom like a ticket. It opens with the date
// set large (the same "illuminated" date as the feed cards), then where, then one clear action.
// Who's hosting and who to ask come next. Member-only tools sit at the bottom, quieter, so they
// don't compete with what volunteers came for. "Open in Google Maps" instead of a map image.

import Link from 'next/link';
import { ArrowUpRight, ClipboardList, Pencil } from 'lucide-react';
import { CoordinatorContact } from '@/components/events/event-details';
import type {
  EventFullData,
  EventPublicData,
  VolunteerViewer,
} from '@/components/events/event-types';
import { NonprofitAvatar } from '@/components/global/nonprofit-avatar';
import { FollowButton } from '@/components/nonprofits/follow-button';
import { Button } from '@/components/ui/button';
import { eventStatus, isShiftOpen, shiftSpotsLeft } from '@/lib/event-status';
import { dateParts, formatEventRange, formatTimeRange } from '@/lib/format-shift';

type EventSidebarProps = {
  event: EventPublicData;
  now: number;
  address: string | null; // null when logged out
  coordinator?: EventFullData['coordinator']; // undefined when logged out
  viewer: VolunteerViewer | null; // null when logged out
};

const labelClass = 'font-mono text-sm tracking-label text-muted-foreground uppercase';

export function EventSidebar({ event, now, address, coordinator, viewer }: EventSidebarProps) {
  const shifts = event.roles
    .flatMap((role) => role.shifts)
    .sort((a, b) => a.start.localeCompare(b.start));
  const first = shifts[0];
  // The shift that ends last (the latest end, not the latest start).
  const last = shifts.reduce<(typeof shifts)[number] | undefined>(
    (latest, shift) => (!latest || shift.end > latest.end ? shift : latest),
    undefined
  );
  const openShifts = shifts.filter((shift) => isShiftOpen(shift, now));
  const openSpots = openShifts.reduce((total, shift) => total + shiftSpotsLeft(shift), 0);
  const status = eventStatus(event.roles, now);
  const date = first ? dateParts(first.start) : null;
  const lastDate = last ? dateParts(last.end) : null;
  const oneDay = lastDate?.day === date?.day && lastDate?.month === date?.month;

  return (
    <div className="overflow-hidden rounded-lg bg-card">
      {first && last && date && (
        <section aria-labelledby="when-heading" className="bg-brand-soft p-6">
          <h2 id="when-heading" className={labelClass}>
            When
          </h2>
          <div className="mt-3 flex items-end gap-4">
            <span aria-hidden="true" className="font-serif text-7xl leading-[0.85] text-brand">
              {date.day}
            </span>
            <span aria-hidden="true" className="flex flex-col pb-1">
              <span className="font-serif text-2xl leading-tight">{date.weekday}</span>
              <span className={labelClass}>{date.month}</span>
            </span>
          </div>
          <p className="mt-4 text-lg">
            {/* The big date is decoration; this line is what screen readers get. */}
            <time dateTime={first.start}>
              {oneDay ? (
                <>
                  <span className="sr-only">{formatEventRange(shifts)}</span>
                  <span aria-hidden="true">{formatTimeRange(first.start, last.end)}</span>
                </>
              ) : (
                formatEventRange(shifts)
              )}
            </time>
          </p>
          <p className="mt-1 text-muted-foreground">
            {status === 'ended'
              ? 'This event has ended.'
              : status === 'full'
                ? 'Every spot is filled.'
                : `${openSpots} ${openSpots === 1 ? 'spot' : 'spots'} open across ${openShifts.length} ${openShifts.length === 1 ? 'time' : 'times'}`}
          </p>
        </section>
      )}

      <div className="divide-y divide-border">
        <section aria-labelledby="where-heading" className="space-y-3 p-6">
          <h2 id="where-heading" className={labelClass}>
            Where
          </h2>
          {address ? (
            <>
              <p className="text-lg">{address}</p>
              {/* A plain dot grid with one marker: a hint of "place", not a real map. */}
              <div
                aria-hidden="true"
                className="relative h-28 overflow-hidden rounded-lg bg-background bg-[radial-gradient(circle,var(--color-control)_1.2px,transparent_1.6px)] bg-size-[18px_18px]"
              >
                <span className="absolute top-1/2 left-1/2 size-4 -translate-1/2 rounded-full bg-brand ring-6 ring-brand-soft" />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-brand underline underline-offset-4"
              >
                Open in Google Maps
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </>
          ) : (
            <p className="text-lg">
              {event.town}
              <span className="block text-base text-muted-foreground">
                The full address is shown after you sign in.
              </span>
            </p>
          )}
        </section>

        {viewer && status === 'open' && (
          <div className="p-6">
            <Button asChild size="lg" className="w-full">
              <a href="#roles-heading">Choose a time</a>
            </Button>
          </div>
        )}

        <section aria-labelledby="host-heading" className="space-y-3 p-6">
          <h2 id="host-heading" className={labelClass}>
            Hosted by
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/nonprofits/${event.nonprofit.slug}`}
              className="inline-flex min-h-11 min-w-0 items-center gap-3 hover:underline"
            >
              <NonprofitAvatar name={event.nonprofit.name} logoUrl={event.nonprofit.logoUrl} />
              <span className="font-serif text-xl leading-tight">{event.nonprofit.name}</span>
            </Link>
            {viewer && (
              <FollowButton
                nonprofitName={event.nonprofit.name}
                initialFollowing={viewer.followingNonprofit}
              />
            )}
          </div>
        </section>

        {coordinator && (
          <div className="p-6">
            <CoordinatorContact coordinator={coordinator} />
          </div>
        )}

        {viewer?.isMember && (
          <section aria-labelledby="members-heading" className="space-y-3 bg-background/60 p-6">
            <h2 id="members-heading" className={labelClass}>
              For {event.nonprofit.name} members
            </h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" asChild>
                <Link href={`/events/${event.id}/edit`}>
                  <Pencil aria-hidden="true" />
                  Edit event
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={`/events/${event.id}/signups`}>
                  <ClipboardList aria-hidden="true" />
                  See sign-ups
                </Link>
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
