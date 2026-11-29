'use client';

// SearchableFeed: the search bar at the top of the feed, and the event cards it filters
// Used on: /homepage (logged in)
// Spec: GitHub issue #43 (Filter & Sort panel). This is the bar only: for now it filters the
// feed's events by name, summary, nonprofit, town or role as you type. The Filter & Sort panel
// will open from this bar once it's built; when Convex is ready, search moves to a query.
// `intro` (the greeting, with the page's h1) always shows under the bar. `children` (next shift,
// video band) hide while searching, so results come right under the greeting.

import { useId, useState, type ReactNode } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import type { EventCardData } from '@/components/events/event-card';
import { FeedList } from '@/components/feed/feed-list';
import { EmptyState } from '@/components/global/empty-state';
import { Button } from '@/components/ui/button';

function matches(event: EventCardData, query: string) {
  const haystack = [
    event.name,
    event.summary,
    event.nonprofit.name,
    event.town,
    ...event.roles.map((role) => role.name),
  ]
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function SearchableFeed({
  events,
  intro,
  children,
}: {
  events: EventCardData[];
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const [query, setQuery] = useState('');
  const inputId = useId();
  const trimmed = query.trim();
  const shown = trimmed ? events.filter((event) => matches(event, trimmed)) : events;

  return (
    <>
      <search>
        <form onSubmit={(formEvent) => formEvent.preventDefault()}>
          <label htmlFor={inputId} className="sr-only">
            Search events, nonprofits and roles
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id={inputId}
              type="search"
              value={query}
              onChange={(changeEvent) => setQuery(changeEvent.target.value)}
              placeholder="Search events, nonprofits or roles"
              autoComplete="off"
              className="h-14 w-full rounded-full border border-control bg-background pr-14 pl-13 text-lg placeholder:text-muted-foreground focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 -translate-y-1/2"
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
        </form>
      </search>

      {intro}
      {!trimmed && children}

      <section aria-label="Events for you" className="flex flex-col gap-4">
        <p aria-live="polite" className="sr-only">
          {trimmed
            ? `${shown.length} ${shown.length === 1 ? 'event matches' : 'events match'} “${trimmed}”`
            : ''}
        </p>
        {trimmed && shown.length > 0 && (
          <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
            {shown.length} of {events.length} events
          </p>
        )}
        {shown.length > 0 ? (
          <FeedList events={shown} />
        ) : (
          <EmptyState
            icon={SearchX}
            title="Nothing matches that yet"
            description="Try a nonprofit's name, a town, or a role like “driver” or “greeter”."
            action={
              <Button variant="outline" onClick={() => setQuery('')}>
                Clear search
              </Button>
            }
          />
        )}
      </section>
    </>
  );
}
