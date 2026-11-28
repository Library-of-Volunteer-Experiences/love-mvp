// EventSidebar: when and where, the nonprofit (+ Follow), member actions, and coordinator contact
// Used on: /events/[event]. Beside the details on wide screens (sticky), right under the hero on phones.
// Spec: docs/product/design-inventory.md, "Event page header" and "Event details section"
// Decided: "Open in Google Maps" link instead of a map image. This is the page's only card;
// the other sections are plain headings and text.

import Link from 'next/link';
import { CalendarDays, ClipboardList, MapPin, Pencil } from 'lucide-react';
import { CoordinatorContact } from '@/components/events/event-details';
import type {
  EventFullData,
  EventPublicData,
  VolunteerViewer,
} from '@/components/events/event-types';
import { NonprofitAvatar } from '@/components/global/nonprofit-avatar';
import { FollowButton } from '@/components/nonprofits/follow-button';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { formatEventRange } from '@/lib/format-shift';

type EventSidebarProps = {
  event: EventPublicData;
  address: string | null; // null when logged out
  coordinator?: EventFullData['coordinator']; // undefined when logged out
  viewer: VolunteerViewer | null; // null when logged out
};

export function EventSidebar({ event, address, coordinator, viewer }: EventSidebarProps) {
  const shifts = event.roles.flatMap((role) => role.shifts);
  const firstStart = shifts.map((shift) => shift.start).sort()[0];

  return (
    <div className="space-y-6 rounded-3xl border border-card-warm-border bg-card-warm p-6">
      {firstStart && (
        <section aria-labelledby="when-heading">
          <h2 id="when-heading" className="font-medium text-muted-foreground">
            When
          </h2>
          <p className="mt-1 flex items-start gap-2 text-lg">
            <CalendarDays aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
            <span>
              <time dateTime={firstStart}>{formatEventRange(shifts)}</time>
              <span className="block text-base text-muted-foreground">
                {shifts.length} {shifts.length === 1 ? 'shift' : 'shifts'} · pick one below
              </span>
            </span>
          </p>
        </section>
      )}

      <section aria-labelledby="where-heading">
        <h2 id="where-heading" className="font-medium text-muted-foreground">
          Where
        </h2>
        <div className="mt-1 flex items-start gap-2 text-lg">
          <MapPin aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
          {address ? (
            <p>
              {address}
              <br />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                className="inline-flex min-h-11 items-center text-base text-primary underline underline-offset-4"
              >
                Open in Google Maps
              </a>
            </p>
          ) : (
            <p>
              {event.town}
              <span className="block text-base text-muted-foreground">
                The full address is shown after you sign in.
              </span>
            </p>
          )}
        </div>
      </section>

      {viewer && (
        <Button asChild size="lg" className="w-full">
          <a href="#roles-heading">Choose a shift</a>
        </Button>
      )}

      <Separator className="bg-card-warm-border" />

      <section aria-labelledby="host-heading" className="space-y-2">
        <h2 id="host-heading" className="font-medium text-muted-foreground">
          Hosted by
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/nonprofits/${event.nonprofit.slug}`}
            className="inline-flex min-h-11 items-center gap-3 font-medium hover:underline"
          >
            <NonprofitAvatar name={event.nonprofit.name} logoUrl={event.nonprofit.logoUrl} />
            {event.nonprofit.name}
          </Link>
          {viewer && (
            <FollowButton
              nonprofitName={event.nonprofit.name}
              initialFollowing={viewer.followingNonprofit}
            />
          )}
        </div>
      </section>

      {viewer?.isMember && (
        <div className="flex flex-col gap-3">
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
      )}

      {coordinator && (
        <>
          <Separator className="bg-card-warm-border" />
          <CoordinatorContact coordinator={coordinator} />
        </>
      )}
    </div>
  );
}
