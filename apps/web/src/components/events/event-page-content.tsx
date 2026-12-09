'use client';

import { CalendarX } from 'lucide-react';
import { useState } from 'react';
import { usePreloadedQuery, type Preloaded } from 'convex/react';
import type { api } from '@/convex/_generated/api';
import { EventDetails } from '@/components/events/event-details';
import { EventHero } from '@/components/events/event-hero';
import { EventSidebar } from '@/components/events/event-sidebar';
import { EventSuggestionCard } from '@/components/events/event-suggestion-card';
import type { EventPublicData } from '@/components/events/event-types';
import { LimitedEventNotice } from '@/components/events/limited-event-notice';
import { RoleCard } from '@/components/events/role-card';
import { EmptyState } from '@/components/global/empty-state';
import { loadNearbyEvents } from '@/lib/fixtures/events';
import { isCause, isSkill } from '@/lib/tags';

type EventPageContentProps = {
  preloaded: Preloaded<typeof api.events.getBySlug>;
};

export function EventPageContent({ preloaded }: EventPageContentProps) {
  const data = usePreloadedQuery(preloaded);
  const [now] = useState(Date.now);

  if (data === null) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <EmptyState
          icon={CalendarX}
          title="This event is no longer available"
          description="It may have been deleted."
          headingLevel="h1"
        />
      </div>
    );
  }

  const event: EventPublicData = {
    ...data,
    videoUrl: null,
    causeTags: data.causeTags.filter(isCause),
    roles: data.roles.map((role) => ({ ...role, skillTags: role.skillTags.filter(isSkill) })),
  };
  const nearby = loadNearbyEvents(event.id, now);

  return (
    <>
      <EventHero event={event} viewer={null} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 lg:px-8 lg:py-14">
        <aside
          aria-label="Event information"
          className="space-y-6 lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1 lg:self-start"
        >
          <EventSidebar event={event} now={now} address={null} viewer={null} />
          <LimitedEventNotice />
        </aside>

        <div className="min-w-0 space-y-12 lg:col-start-1 lg:row-start-1">
          <EventDetails description={event.description} causeTags={event.causeTags} />

          <section aria-labelledby="roles-heading" className="space-y-4">
            <h2 id="roles-heading" className="scroll-mt-6 font-serif text-4xl leading-tight">
              Roles and times
            </h2>
            <ul className="space-y-4">
              {event.roles.map((role, index) => (
                <li key={role.id}>
                  <RoleCard role={role} index={index + 1} now={now} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {nearby.length > 0 && (
        <section aria-labelledby="nearby-heading" className="border-t border-border bg-background">
          <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
            <div className="space-y-2">
              <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
                Nearby{' '}
              </p>
              <h2 id="nearby-heading" className="font-serif text-4xl leading-tight">
                {' '}
                More ways to help nearby
              </h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((item) => (
                <li key={item.id}>
                  <EventSuggestionCard event={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
