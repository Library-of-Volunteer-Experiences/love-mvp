'use client';

// FilterPanel: search, sort and filters for the feed, in a panel from the right
// Used on: /homepage (opened by the Filters button on the feed's search bar)
// Spec: GitHub issue #43. Controlled: `value` + `onChange`. Every change applies right away (so
// the "See N events" count is always live); the button just closes the panel. Escape or Close
// also closes it, and focus goes back to the search bar (via onCloseAutoFocus).
// Built on the shared Sheet, so focus is trapped while open. Full width on phones.

import { useId, type ReactNode } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  CAUSES,
  DISTANCE_OPTIONS,
  FREE_TIMES,
  SKILLS,
  type Cause,
  type DistanceOption,
  type FreeTime,
  type Skill,
} from '@love/shared';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import {
  clearFilters,
  DATE_OPTIONS,
  SORT_OPTIONS,
  type FeedDate,
  type FeedFilters,
  type FeedSort,
} from '@/lib/feed-filters';
import { cn } from '@/lib/utils';

type FilterPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: FeedFilters;
  onChange: (value: FeedFilters) => void;
  resultCount: number;
  towns: string[]; // the towns that have events
  onCloseAutoFocus?: (event: Event) => void;
};

export function FilterPanel({
  open,
  onOpenChange,
  value,
  onChange,
  resultCount,
  towns,
  onCloseAutoFocus,
}: FilterPanelProps) {
  const searchId = useId();
  const set = <K extends keyof FeedFilters>(key: K, next: FeedFilters[K]) =>
    onChange({ ...value, [key]: next });
  const toggle = <T extends string>(list: T[], item: T) =>
    list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        onCloseAutoFocus={onCloseAutoFocus}
        className="w-full gap-0 p-0 sm:max-w-md"
      >
        <div className="border-b border-border px-6 pt-6 pb-4">
          <SheetTitle className="text-3xl">Search and filter</SheetTitle>
          <SheetDescription className="mt-1">
            Changes apply as you go. The number on the button is how many events match.
          </SheetDescription>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <div className="space-y-2">
            <label htmlFor={searchId} className="font-medium">
              Search
            </label>
            <input
              id={searchId}
              type="search"
              value={value.query}
              onChange={(changeEvent) => set('query', changeEvent.target.value)}
              placeholder="Events, nonprofits or roles"
              autoComplete="off"
              className="h-12 w-full rounded-lg border border-input bg-background px-4 placeholder:text-muted-foreground focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none"
            />
          </div>

          <OptionGroup legend="Sort by">
            {SORT_OPTIONS.map((option) => (
              <ChoicePill
                key={option.value}
                type="radio"
                name="sort"
                label={option.label}
                checked={value.sort === option.value}
                onChange={() => set('sort', option.value as FeedSort)}
              />
            ))}
          </OptionGroup>

          <div className="divide-y divide-border border-y border-border">
            <FilterSection title="Causes" count={value.causes.length}>
              {CAUSES.map((cause) => (
                <ChoicePill
                  key={cause.value}
                  type="checkbox"
                  label={cause.label}
                  checked={value.causes.includes(cause.value)}
                  onChange={() => set('causes', toggle<Cause>(value.causes, cause.value))}
                />
              ))}
            </FilterSection>

            <FilterSection title="Skills" count={value.skills.length}>
              {SKILLS.map((skill) => (
                <ChoicePill
                  key={skill.value}
                  type="checkbox"
                  label={skill.label}
                  checked={value.skills.includes(skill.value)}
                  onChange={() => set('skills', toggle<Skill>(value.skills, skill.value))}
                />
              ))}
            </FilterSection>

            <FilterSection title="Distance" count={value.distance === 'anywhere' ? 0 : 1}>
              {DISTANCE_OPTIONS.map((option) => (
                <ChoicePill
                  key={option.value}
                  type="radio"
                  name="distance"
                  label={option.value === 'anywhere' ? 'Anywhere' : `Within ${option.label}`}
                  checked={value.distance === option.value}
                  onChange={() => set('distance', option.value as DistanceOption)}
                />
              ))}
            </FilterSection>

            <FilterSection title="Date" count={value.date === 'any' ? 0 : 1}>
              {DATE_OPTIONS.map((option) => (
                <ChoicePill
                  key={option.value}
                  type="radio"
                  name="date"
                  label={option.label}
                  checked={value.date === option.value}
                  onChange={() => set('date', option.value as FeedDate)}
                />
              ))}
            </FilterSection>

            <FilterSection title="Time of day" count={value.times.length}>
              {FREE_TIMES.map((time) => (
                <ChoicePill
                  key={time.value}
                  type="checkbox"
                  label={time.label}
                  checked={value.times.includes(time.value)}
                  onChange={() => set('times', toggle<FreeTime>(value.times, time.value))}
                />
              ))}
            </FilterSection>

            <FilterSection title="Town" count={value.towns.length}>
              {towns.map((town) => (
                <ChoicePill
                  key={town}
                  type="checkbox"
                  label={town}
                  checked={value.towns.includes(town)}
                  onChange={() => set('towns', toggle(value.towns, town))}
                />
              ))}
            </FilterSection>
          </div>
        </div>

        <div className="flex gap-3 border-t border-border bg-background px-6 py-4">
          <Button variant="outline" className="flex-1" onClick={() => onChange(clearFilters())}>
            Clear filters
          </Button>
          <Button className="flex-1" onClick={() => onOpenChange(false)}>
            {resultCount === 0
              ? 'No events match'
              : `See ${resultCount} ${resultCount === 1 ? 'event' : 'events'}`}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// A collapsible section. Native <details>, so it opens with Enter or Space and needs no script.
function FilterSection({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: ReactNode;
}) {
  return (
    <details className="group py-1">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 [&::-webkit-details-marker]:hidden">
        <span className="font-serif text-xl">{title}</span>
        <span className="flex items-center gap-2">
          {count > 0 && (
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-sm text-brand">
              {count} selected
            </span>
          )}
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-muted-foreground group-open:rotate-180 motion-safe:transition-transform"
          />
        </span>
      </summary>
      <fieldset className="pb-4">
        <legend className="sr-only">{title}</legend>
        <div className="flex flex-wrap gap-2">{children}</div>
      </fieldset>
    </details>
  );
}

function OptionGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

// A real checkbox or radio, drawn as a pill. The input is visually hidden but still focusable,
// and the pill shows its focus ring and checked state.
function ChoicePill({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: 'checkbox' | 'radio';
  name?: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 has-focus-visible:ring-[3px] has-focus-visible:ring-ring',
        checked
          ? 'border-brand bg-brand-soft text-brand'
          : 'border-control bg-background hover:bg-accent'
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      {checked && <Check aria-hidden="true" className="mr-1.5 -ml-1 size-4" />}
      {label}
    </label>
  );
}
