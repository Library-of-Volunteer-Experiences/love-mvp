// EventCard: one event in the signed-in feed
// Used on: /homepage (feed), /search, /nonprofits/[nonprofit]
// Spec: docs/product/design-inventory.md, "Event card (logged in)"
// Decided (calm theme): a soft panel in two parts.
// - Left, a "memento" column: the nonprofit's cover photo peeking through if they uploaded one,
//   otherwise a large date set like an illuminated initial. Most events won't have a photo, so
//   the date version is the normal one, not a fallback.
// - Right, what it is and why to go: who's hosting, the name, a one- or two-line description,
//   then the roles in a tidy grid with their spots, and a clear "See the event" line.
// The whole card is one link (the title's link stretches over it); the nonprofit link and the
// bookmark sit above it so they stay separately clickable.

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Cause, Skill } from '@love/shared';
import { SaveButton } from '@/components/events/save-button';
import { NonprofitAvatar } from '@/components/global/nonprofit-avatar';
import { dateParts, formatShift, formatTimeRange } from '@/lib/format-shift';
import { cn } from '@/lib/utils';

export type EventCardRole = { name: string; spotsLeft: number };

export type EventCardData = {
  id: string;
  name: string;
  summary: string; // one or two plain sentences: what you'll do and who it helps
  nonprofit: { slug: string; name: string; logoUrl: string | null };
  coverUrl: string | null;
  town: string;
  nextShift: { start: string; end: string }; // ISO 8601 with offset
  moreShiftCount: number;
  roles: EventCardRole[]; // best match first
  lovedByMe: boolean; // "saved by me"; the field keeps its old name until the schema is renamed
  // Not shown on the card; used by the feed's filters and sort (lib/feed-filters.ts).
  causeTags: Cause[];
  skillTags: Skill[]; // across all roles
  distanceMiles: number; // from the viewer
  saveCount: number;
  postedAt: string; // ISO 8601, for "Newest"
};

const MAX_ROLES = 3;
const LOW_SPOTS = 3;

export function EventCard({ event }: { event: EventCardData }) {
  const date = dateParts(event.nextShift.start);
  const shownRoles = event.roles.slice(0, MAX_ROLES);
  const hiddenRoles = event.roles.length - shownRoles.length;

  return (
    <article className="group relative grid overflow-hidden rounded-lg bg-card transition-colors hover:bg-accent/60 sm:grid-cols-[9rem_minmax(0,1fr)]">
      {/* Memento column. Decorative: the date is also in the time line below. */}
      <div aria-hidden="true" className="relative min-h-28 sm:min-h-full">
        {event.coverUrl ? (
          <>
            <Image
              src={event.coverUrl}
              alt=""
              fill
              sizes="(min-width: 640px) 9rem, 100vw"
              className="object-cover"
            />
            <span className="absolute top-3 left-3 bg-background/90 px-2 py-1 font-mono text-xs tracking-label uppercase">
              {date.month} {date.day}
            </span>
          </>
        ) : (
          <div className="flex h-full items-center gap-3 bg-brand-soft px-5 py-4 sm:flex-col sm:items-start sm:justify-between sm:py-5">
            <span className="font-serif text-7xl leading-none text-brand">{date.day}</span>
            <span className="flex flex-col font-mono text-xs tracking-label text-muted-foreground uppercase">
              <span>{date.month}</span>
              <span>{date.weekday}</span>
            </span>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/nonprofits/${event.nonprofit.slug}`}
            className="relative z-10 inline-flex min-h-11 min-w-0 items-center gap-3 hover:underline"
          >
            <NonprofitAvatar
              name={event.nonprofit.name}
              logoUrl={event.nonprofit.logoUrl}
              className="size-8 text-sm"
            />
            <span className="truncate">{event.nonprofit.name}</span>
          </Link>
          <SaveButton
            eventName={event.name}
            initialSaved={event.lovedByMe}
            className="relative z-10 -mr-2 shrink-0"
          />
        </div>

        <h2 className="font-serif text-3xl leading-tight">
          <Link
            href={`/events/${event.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:ring-[3px] after:focus-visible:ring-ring"
          >
            {event.name}
          </Link>
        </h2>

        <p className="line-clamp-2 max-w-prose text-lg">{event.summary}</p>

        {shownRoles.length > 0 && (
          <ul
            aria-label="Roles"
            className="mt-1 grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-px overflow-hidden rounded-lg border border-border bg-border"
          >
            {shownRoles.map((role) => (
              <li key={role.name} className="flex flex-col gap-0.5 bg-background px-3 py-2.5">
                <span className="truncate">{role.name}</span>
                <RoleSpots count={role.spotsLeft} />
              </li>
            ))}
            {hiddenRoles > 0 && (
              <li className="flex items-center bg-background px-3 py-2.5 text-muted-foreground">
                +{hiddenRoles} more {hiddenRoles === 1 ? 'role' : 'roles'}
              </li>
            )}
          </ul>
        )}

        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
            <time dateTime={event.nextShift.start}>
              <span className="sr-only">
                {formatShift(event.nextShift.start, event.nextShift.end)}
              </span>
              <span aria-hidden="true">
                {event.coverUrl
                  ? formatShift(event.nextShift.start, event.nextShift.end)
                  : formatTimeRange(event.nextShift.start, event.nextShift.end)}
              </span>
            </time>
            {' · '}
            {event.town}
            {event.moreShiftCount > 0 && ` · +${event.moreShiftCount} more times`}
          </p>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 font-medium text-brand"
          >
            See the event
            <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

function RoleSpots({ count }: { count: number }) {
  if (count === 0) return <span className="text-sm text-muted-foreground">Full</span>;
  return (
    <span
      className={cn(
        'text-sm',
        count <= LOW_SPOTS ? 'font-medium text-brand' : 'text-muted-foreground'
      )}
    >
      {count <= LOW_SPOTS ? `Only ${count} left` : `${count} spots open`}
    </span>
  );
}
