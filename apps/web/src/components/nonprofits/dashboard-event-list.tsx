'use client';

import Link from 'next/link';
import { Bookmark, CalendarDays, Pencil, Trash2, Users } from 'lucide-react';
import { ConfirmDialog } from '@/components/global/confirm-dialog';
import { EmptyState } from '@/components/global/empty-state';
import type { DashboardEvent } from '@/components/nonprofits/dashboard-types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatEventRange } from '@/lib/format-shift';

type DashboardEventListProps = {
  events: readonly DashboardEvent[];
  now: number;
  onDelete: (event: DashboardEvent) => void;
};

export function DashboardEventList({ events, now, onDelete }: DashboardEventListProps) {
  if (events.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title="No events yet"
        headingLevel="h2"
        description="Create an event to give volunteers a way to help."
      />
    );
  }

  // Upcoming (including in-progress) events first, soonest first. Past events
  // follow, most recent first. Sort a copy so the caller's data is unchanged.
  const sortedEvents = [...events].sort((a, b) => {
    const aPast = Date.parse(a.end) < now;
    const bPast = Date.parse(b.end) < now;
    if (aPast !== bPast) return aPast ? 1 : -1;
    return aPast
      ? Date.parse(b.start) - Date.parse(a.start)
      : Date.parse(a.start) - Date.parse(b.start);
  });

  return (
    <ul className="space-y-4" aria-label="Nonprofit events">
      {sortedEvents.map((event) => {
        const past = Date.parse(event.end) < now;
        const eventPath = `/events/${encodeURIComponent(event.id)}`;

        return (
          <li
            key={event.id}
            className={`space-y-4 rounded-lg p-5 ${past ? 'bg-muted text-muted-foreground' : 'bg-card'}`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="min-w-0 font-serif text-2xl leading-tight wrap-anywhere text-foreground">
                {event.name}
              </h3>
              <Badge variant="secondary">{past ? 'Past event' : 'Upcoming'}</Badge>
            </div>
            <p className="flex items-start gap-2 text-muted-foreground">
              <CalendarDays className="mt-1 size-5 shrink-0" aria-hidden="true" />
              <span>{formatEventRange([event])} (Eastern time)</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <p className="flex items-center gap-2">
                <Users className="size-5 shrink-0" aria-hidden="true" />
                {event.spotsTaken} of {event.spotsTotal} spots filled
              </p>
              <p className="flex items-center gap-2">
                <Bookmark className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {event.saveCount} {event.saveCount === 1 ? 'save' : 'saves'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <Link href={`${eventPath}/edit`} aria-label={`Edit ${event.name}`}>
                  <Pencil aria-hidden="true" />
                  Edit
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={`${eventPath}/signups`} aria-label={`See sign-ups for ${event.name}`}>
                  See sign-ups
                </Link>
              </Button>
              <ConfirmDialog
                trigger={
                  <Button variant="outline" aria-label={`Delete ${event.name}`}>
                    <Trash2 aria-hidden="true" />
                    Delete
                  </Button>
                }
                title={`Delete ${event.name}?`}
                description="This will remove the event and its sign-ups. Everyone signed up will be notified. This cannot be undone."
                confirmLabel="Delete event"
                cancelLabel="Keep event"
                onConfirm={() => onDelete(event)}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
