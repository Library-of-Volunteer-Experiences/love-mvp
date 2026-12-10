'use client';

// SearchableFeed: the feed's search bar, its Filters panel and active-filter chips, and the
// event cards they narrow down
// Used on: /homepage (logged in)
// Spec: GitHub issue #43. Typing in the bar filters right away; the Filters button opens
// FilterPanel (sort, causes, skills, distance, date, time of day, town). Active filters show as
// removable chips under the bar. For now everything runs in the browser on the fake events
// (lib/feed-filters.ts); when Convex is ready, the same FeedFilters value feeds a query.
// `intro` (the greeting, with the page's h1) always shows; `children` (next shift, video band)
// step aside while any search or filter is on, so results come right under the greeting.

import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import type { EventCardData } from '@/components/events/event-card';
import { FeedList } from '@/components/feed/feed-list';
import { FilterPanel } from '@/components/feed/filter-panel';
import { EmptyState } from '@/components/global/empty-state';
import { Button } from '@/components/ui/button';
import {
  activeFilterChips,
  applyFeedFilters,
  clearFilters,
  DEFAULT_FILTERS,
  type FeedFilters,
} from '@/lib/feed-filters';

export function SearchableFeed({
  events,
  now,
  intro,
  children,
}: {
  events: EventCardData[];
  now: number; // passed in so server and browser agree on "this week"
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const [filters, setFilters] = useState<FeedFilters>(DEFAULT_FILTERS);
  const [panelOpen, setPanelOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const shown = useMemo(() => applyFeedFilters(events, filters, now), [events, filters, now]);
  const towns = useMemo(() => [...new Set(events.map((event) => event.town))].sort(), [events]);
  const chips = activeFilterChips(filters);
  const query = filters.query.trim();
  const narrowing = query !== '' || chips.length > 0;

  return (
    <>
      <search className="flex flex-col gap-3">
        <form className="flex gap-2" onSubmit={(formEvent) => formEvent.preventDefault()}>
          <label htmlFor={inputId} className="sr-only">
            Search events, nonprofits and roles
          </label>
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              ref={searchRef}
              id={inputId}
              type="search"
              value={filters.query}
              onChange={(changeEvent) =>
                setFilters({ ...filters, query: changeEvent.target.value })
              }
              placeholder="Search events, nonprofits or roles"
              autoComplete="off"
              className="h-14 w-full rounded-full border border-control bg-background pr-14 pl-13 text-lg placeholder:text-muted-foreground focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setFilters({ ...filters, query: '' });
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 -translate-y-1/2"
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setPanelOpen(true)}
            aria-haspopup="dialog"
            className="h-14 shrink-0 px-5"
          >
            <SlidersHorizontal aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Filters</span>
            {chips.length > 0 && (
              <span className="rounded-full bg-brand px-2 text-sm text-brand-foreground">
                {chips.length}
                <span className="sr-only"> active</span>
              </span>
            )}
          </Button>
        </form>

        {chips.length > 0 && (
          <ul aria-label="Active filters" className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <li key={chip.key}>
                <button
                  type="button"
                  onClick={() => setFilters(chip.remove(filters))}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-brand bg-brand-soft pr-3 pl-4 text-brand hover:bg-brand-soft/70 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none"
                >
                  {chip.label}
                  <X aria-hidden="true" className="size-4" />
                  <span className="sr-only">: remove this filter</span>
                </button>
              </li>
            ))}
            <li>
              <Button
                variant="link"
                className="h-11 px-2"
                onClick={() => setFilters(clearFilters())}
              >
                Clear all
              </Button>
            </li>
          </ul>
        )}
      </search>

      <FilterPanel
        open={panelOpen}
        onOpenChange={setPanelOpen}
        value={filters}
        onChange={setFilters}
        resultCount={shown.length}
        towns={towns}
        onCloseAutoFocus={(closeEvent) => {
          // Back to the search bar, not the Filters button (issue #43).
          closeEvent.preventDefault();
          searchRef.current?.focus();
        }}
      />

      {intro}
      {!narrowing && children}

      <section aria-label="Events for you" className="flex flex-col gap-4">
        <p aria-live="polite" className="sr-only">
          {narrowing
            ? `${shown.length} ${shown.length === 1 ? 'event matches' : 'events match'}`
            : ''}
        </p>
        {narrowing && shown.length > 0 && (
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
            description="Try fewer filters, a nonprofit's name, a town, or a role like “driver”."
            action={
              <Button variant="outline" onClick={() => setFilters(clearFilters())}>
                Clear search and filters
              </Button>
            }
          />
        )}
      </section>
    </>
  );
}
