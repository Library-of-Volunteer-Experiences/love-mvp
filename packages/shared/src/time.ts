// ─────────────────────────────────────────────────────────────
// County time
// ─────────────────────────────────────────────────────────────
//
// LOVE serves Fannin County, Georgia. Every event time is entered and shown in US Eastern time,
// whatever time zone the viewer's device or the server is set to. Timestamps are stored as UTC
// milliseconds; these helpers turn a county wall-clock time ("Jan 16, 9:00 AM") into one.
//
// The offset is worked out from the US daylight saving rules (in force since 2007) instead of
// Intl, so it gives the same answer in every runtime, including Convex functions. The tests check
// it against Intl's own America/New_York data hour by hour, so a change in the law shows up there.

/** Use with Intl.DateTimeFormat's `timeZone` option when showing times. */
export const TIME_ZONE = 'America/New_York';

const HOUR_MS = 60 * 60 * 1000;

/** The day of the month of the nth Sunday of a month (month is 0-based, as in Date). */
function nthSunday(year: number, month: number, n: number): number {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  return 1 + ((7 - firstWeekday) % 7) + (n - 1) * 7;
}

/**
 * Eastern time's offset from UTC at a moment, in hours: -4 during daylight saving time (from the
 * second Sunday in March to the first Sunday in November), otherwise -5.
 */
export function countyOffsetHours(utcMs: number): -4 | -5 {
  const year = new Date(utcMs).getUTCFullYear();
  // The change happens at 2:00 AM local time: 07:00 UTC in March, 06:00 UTC in November.
  const dstStart = Date.UTC(year, 2, nthSunday(year, 2, 2), 7);
  const dstEnd = Date.UTC(year, 10, nthSunday(year, 10, 1), 6);
  return utcMs >= dstStart && utcMs < dstEnd ? -4 : -5;
}

/**
 * A county wall-clock time as a UTC timestamp. `month` is 1–12. Days, hours and minutes past the
 * end of their range roll over, so `day + 7` is a week later.
 *
 * Two hours a year are odd: 2:00–2:59 AM on the March change doesn't exist, and 1:00–1:59 AM on
 * the November change happens twice (this returns the second, standard-time one). No volunteer
 * shift should start then.
 */
export function countyTimeFromParts(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute = 0
): number {
  const wallClockAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  const ifStandardTime = wallClockAsUtc + 5 * HOUR_MS;
  return countyOffsetHours(ifStandardTime) === -4 ? wallClockAsUtc + 4 * HOUR_MS : ifStandardTime;
}

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^(\d{2}):(\d{2})$/;

/** `countyTime('2027-01-16', '09:00')`: 9:00 AM on January 16, 2027 in the county, as UTC ms. */
export function countyTime(date: string, time: string): number {
  const d = DATE_PATTERN.exec(date);
  const t = TIME_PATTERN.exec(time);
  if (!d || !t) {
    throw new Error(
      `Expected a date like 2027-01-16 and a time like 09:00, got "${date}" "${time}".`
    );
  }
  const year = Number(d[1]);
  const month = Number(d[2]);
  const day = Number(d[3]);
  const hour = Number(t[1]);
  const minute = Number(t[2]);
  const inRange = (n: number, min: number, max: number) =>
    Number.isInteger(n) && n >= min && n <= max;
  if (
    !inRange(year, 1970, 9999) ||
    !inRange(month, 1, 12) ||
    !inRange(day, 1, 31) ||
    !inRange(hour, 0, 23) ||
    !inRange(minute, 0, 59) ||
    new Date(Date.UTC(year, month - 1, day)).getUTCDate() !== day // e.g. February 30
  ) {
    throw new Error(`"${date} ${time}" is not a real date and time.`);
  }
  return countyTimeFromParts(year, month, day, hour, minute);
}

/** The calendar day it is in the county at a moment. `month` is 1–12; `weekday` 0 = Sunday. */
export function countyCalendarDay(utcMs: number): {
  year: number;
  month: number;
  day: number;
  weekday: number;
} {
  const local = new Date(utcMs + countyOffsetHours(utcMs) * HOUR_MS);
  return {
    year: local.getUTCFullYear(),
    month: local.getUTCMonth() + 1,
    day: local.getUTCDate(),
    weekday: local.getUTCDay(),
  };
}
