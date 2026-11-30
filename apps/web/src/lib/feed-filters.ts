// Feed search, filters and sort, as pure functions so the panel, the chips and the list agree.
// For now they run in the browser on the fake feed events (GitHub #43). When Convex is ready,
// the same FeedFilters value becomes the arguments of a feed query and this file goes away.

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
import type { EventCardData } from '@/components/events/event-card';

export const SORT_OPTIONS = [
  { value: 'for_you', label: 'For you' },
  { value: 'soonest', label: 'Soonest' },
  { value: 'most_saved', label: 'Most saved' },
  { value: 'newest', label: 'Newest' },
] as const;
export type FeedSort = (typeof SORT_OPTIONS)[number]['value'];

export const DATE_OPTIONS = [
  { value: 'any', label: 'Any date' },
  { value: 'this_week', label: 'Next 7 days' },
  { value: 'this_weekend', label: 'This weekend' },
  { value: 'next_30', label: 'Next 30 days' },
] as const;
export type FeedDate = (typeof DATE_OPTIONS)[number]['value'];

export type FeedFilters = {
  query: string;
  sort: FeedSort;
  causes: Cause[];
  skills: Skill[];
  distance: DistanceOption; // '5' | '15' | 'anywhere'
  date: FeedDate;
  times: FreeTime[]; // when the next shift falls
  towns: string[];
};

export const DEFAULT_FILTERS: FeedFilters = {
  query: '',
  sort: 'for_you',
  causes: [],
  skills: [],
  distance: 'anywhere',
  date: 'any',
  times: [],
  towns: [],
};

const TIME_ZONE = 'America/New_York';
const DAY_MS = 24 * 60 * 60 * 1000;

const partsFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  hour: 'numeric',
  hourCycle: 'h23',
  timeZone: TIME_ZONE,
});

/** Which FREE_TIMES bucket a shift start falls in, in county time. */
export function timeBucket(iso: string): FreeTime {
  const parts = partsFormat.formatToParts(new Date(iso));
  const weekday = parts.find((part) => part.type === 'weekday')?.value;
  const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0);
  if (weekday === 'Sat' || weekday === 'Sun') return 'weekends';
  if (hour < 12) return 'weekday_mornings';
  if (hour < 17) return 'weekday_afternoons';
  return 'weekday_evenings';
}

function matchesQuery(event: EventCardData, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = [
    event.name,
    event.summary,
    event.nonprofit.name,
    event.town,
    ...event.roles.map((role) => role.name),
  ]
    .join(' ')
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
}

function matchesDate(iso: string, date: FeedDate, now: number) {
  if (date === 'any') return true;
  const start = new Date(iso).getTime();
  if (start < now) return false;
  if (date === 'this_week') return start - now <= 7 * DAY_MS;
  if (date === 'next_30') return start - now <= 30 * DAY_MS;
  // This weekend: a Saturday or Sunday within the next 7 days.
  return timeBucket(iso) === 'weekends' && start - now <= 7 * DAY_MS;
}

export function applyFeedFilters(
  events: readonly EventCardData[],
  filters: FeedFilters,
  now: number
): EventCardData[] {
  const maxMiles = filters.distance === 'anywhere' ? Infinity : Number(filters.distance);
  const shown = events.filter(
    (event) =>
      matchesQuery(event, filters.query) &&
      (filters.causes.length === 0 ||
        event.causeTags.some((cause) => filters.causes.includes(cause))) &&
      (filters.skills.length === 0 ||
        event.skillTags.some((skill) => filters.skills.includes(skill))) &&
      event.distanceMiles <= maxMiles &&
      matchesDate(event.nextShift.start, filters.date, now) &&
      (filters.times.length === 0 || filters.times.includes(timeBucket(event.nextShift.start))) &&
      (filters.towns.length === 0 || filters.towns.includes(event.town))
  );

  // "For you" keeps the feed's own ranking (the order the events arrive in).
  if (filters.sort === 'soonest') {
    shown.sort((a, b) => a.nextShift.start.localeCompare(b.nextShift.start));
  } else if (filters.sort === 'most_saved') {
    shown.sort((a, b) => b.saveCount - a.saveCount);
  } else if (filters.sort === 'newest') {
    shown.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  }
  return shown;
}

/** One removable chip per active filter (the search text and sort aren't chips). */
export type FilterChip = {
  key: string;
  label: string;
  remove: (filters: FeedFilters) => FeedFilters;
};

const labelOf = <T extends string>(list: readonly { value: T; label: string }[], value: T) =>
  list.find((item) => item.value === value)?.label ?? value;

export function activeFilterChips(filters: FeedFilters): FilterChip[] {
  const chips: FilterChip[] = [];
  for (const cause of filters.causes) {
    chips.push({
      key: `cause-${cause}`,
      label: labelOf(CAUSES, cause),
      remove: (f) => ({ ...f, causes: f.causes.filter((c) => c !== cause) }),
    });
  }
  for (const skill of filters.skills) {
    chips.push({
      key: `skill-${skill}`,
      label: labelOf(SKILLS, skill),
      remove: (f) => ({ ...f, skills: f.skills.filter((s) => s !== skill) }),
    });
  }
  if (filters.distance !== 'anywhere') {
    chips.push({
      key: 'distance',
      label: `Within ${labelOf(DISTANCE_OPTIONS, filters.distance)}`,
      remove: (f) => ({ ...f, distance: 'anywhere' }),
    });
  }
  if (filters.date !== 'any') {
    chips.push({
      key: 'date',
      label: labelOf(DATE_OPTIONS, filters.date),
      remove: (f) => ({ ...f, date: 'any' }),
    });
  }
  for (const time of filters.times) {
    chips.push({
      key: `time-${time}`,
      label: labelOf(FREE_TIMES, time),
      remove: (f) => ({ ...f, times: f.times.filter((t) => t !== time) }),
    });
  }
  for (const town of filters.towns) {
    chips.push({
      key: `town-${town}`,
      label: town,
      remove: (f) => ({ ...f, towns: f.towns.filter((t) => t !== town) }),
    });
  }
  return chips;
}

/** "Clear filters": everything back to the defaults, search text included. */
export function clearFilters(): FeedFilters {
  return { ...DEFAULT_FILTERS };
}
