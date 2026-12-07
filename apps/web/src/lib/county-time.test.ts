// County time: every event time is US Eastern time, whatever the device or server is set to.
// Helpers live in @love/shared (so Convex, web and mobile agree); display formatting in format-shift.

import { describe, expect, it } from 'vitest';
import {
  TIME_ZONE,
  countyCalendarDay,
  countyOffsetHours,
  countyTime,
  countyTimeFromParts,
} from '@love/shared';
import { formatShift, greetingFor } from './format-shift';

const HOUR = 60 * 60 * 1000;

// Intl's own America/New_York data, to check our rules against.
const offsetFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  timeZoneName: 'shortOffset',
});
const wallFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
});

function intlOffsetHours(ms: number) {
  const name = offsetFormat.formatToParts(ms).find((part) => part.type === 'timeZoneName')?.value;
  return Number(name?.replace('GMT', '')); // "GMT-4" → -4
}

function intlWallClock(ms: number) {
  const parts = wallFormat.formatToParts(ms);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
  };
}

// Intl separates times with thin and narrow no-break spaces; compare with plain spaces.
const plain = (text: string) => text.replace(/\s/g, ' ');

describe('countyOffsetHours', () => {
  it('matches the America/New_York time zone data for every hour from 2024 to 2032', () => {
    const mismatches: string[] = [];
    for (let ms = Date.UTC(2024, 0, 1); ms < Date.UTC(2033, 0, 1); ms += HOUR) {
      if (countyOffsetHours(ms) !== intlOffsetHours(ms))
        mismatches.push(new Date(ms).toISOString());
    }
    expect(mismatches).toEqual([]);
  });
});

describe('countyTime', () => {
  it('reads a winter time as standard time (UTC−5)', () => {
    expect(countyTime('2027-01-16', '09:00')).toBe(Date.UTC(2027, 0, 16, 14));
  });

  it('reads a summer or early-fall time as daylight time (UTC−4)', () => {
    expect(countyTime('2026-10-24', '09:00')).toBe(Date.UTC(2026, 9, 24, 13));
    expect(countyTime('2026-07-04', '18:30')).toBe(Date.UTC(2026, 6, 4, 22, 30));
  });

  it('gets the days the clocks change right', () => {
    expect(countyTime('2026-03-08', '09:00')).toBe(Date.UTC(2026, 2, 8, 13)); // daylight time began
    expect(countyTime('2026-11-01', '09:00')).toBe(Date.UTC(2026, 10, 1, 14)); // daylight time ended
  });

  it('round-trips every hour of a year back to the same moment', () => {
    const mismatches: string[] = [];
    for (let ms = Date.UTC(2026, 0, 1); ms < Date.UTC(2027, 0, 1); ms += HOUR) {
      const wall = intlWallClock(ms);
      // 1:00 AM happens twice when the clocks go back; skip the first one (see countyTimeFromParts).
      if (intlWallClock(ms + HOUR).hour === wall.hour) continue;
      const back = countyTimeFromParts(wall.year, wall.month, wall.day, wall.hour, wall.minute);
      if (back !== ms) mismatches.push(new Date(ms).toISOString());
    }
    expect(mismatches).toEqual([]);
  });

  it('rejects text that is not a real date and time', () => {
    expect(() => countyTime('2027-1-16', '09:00')).toThrow();
    expect(() => countyTime('2027-01-16', '9am')).toThrow();
    expect(() => countyTime('2027-02-30', '09:00')).toThrow();
    expect(() => countyTime('2027-01-16', '24:00')).toThrow();
  });
});

describe('countyCalendarDay', () => {
  it('is still the previous day in the county late in the evening', () => {
    // 04:30 UTC on Jan 16 is 11:30 PM on Friday, Jan 15 in the county.
    expect(countyCalendarDay(Date.UTC(2027, 0, 16, 4, 30))).toEqual({
      year: 2027,
      month: 1,
      day: 15,
      weekday: 5,
    });
    // 03:30 UTC on Oct 24 is 11:30 PM on Friday, Oct 23 (daylight time).
    expect(countyCalendarDay(Date.UTC(2026, 9, 24, 3, 30)).day).toBe(23);
  });
});

describe('format-shift shows county time', () => {
  it('formats a shift in Eastern time whatever the machine is set to', () => {
    const start = new Date(countyTime('2026-10-24', '09:00')).toISOString();
    const end = new Date(countyTime('2026-10-24', '11:00')).toISOString();
    expect(plain(formatShift(start, end))).toBe('Sat, Oct 24 · 9:00 – 11:00 AM');
  });

  it('greets by the time of day in the county', () => {
    expect(greetingFor(new Date(countyTime('2026-10-24', '09:00')))).toBe('Good morning');
    expect(greetingFor(new Date(countyTime('2027-01-16', '13:00')))).toBe('Good afternoon');
    expect(greetingFor(new Date(countyTime('2027-01-16', '19:00')))).toBe('Good evening');
  });
});
