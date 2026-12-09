const TIME_ZONE = 'America/New_York';

const hourFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  hourCycle: 'h23',
  timeZone: TIME_ZONE,
});

// "Good morning" / "Good afternoon" / "Good evening", by local time in the county
export function greetingFor(date: Date) {
  const hour = Number(hourFormat.format(date));
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const datePartsFormat = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  weekday: 'long',
  timeZone: TIME_ZONE,
});

// For date-first cards: { day: '23', month: 'Jan', weekday: 'Saturday' }, in county time
export function dateParts(iso: string) {
  const parts = datePartsFormat.formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return { day: get('day'), month: get('month'), weekday: get('weekday') };
}

const dayFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  timeZone: TIME_ZONE,
});

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: TIME_ZONE,
});

const dateTimeFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: TIME_ZONE,
});

// "Sat, Nov 8 · 9:00 – 11:00 AM"
export function formatShift(start: string, end: string) {
  const startDate = new Date(start);
  return `${dayFormat.format(startDate)} · ${timeFormat.formatRange(startDate, new Date(end))}`;
}

// Time only, for cards that already show the date: "9:00 – 11:00 AM"
export function formatTimeRange(start: string, end: string) {
  return timeFormat.formatRange(new Date(start), new Date(end));
}

// Whole event, from its first shift's start to its last shift's end:
// "Sat, Jan 16, 9:00 AM – 3:00 PM" or "Sat, Jan 16, 9:00 AM – Sun, Jan 17, 1:00 PM"
export function formatEventRange(shifts: readonly { start: string; end: string }[]) {
  if (shifts.length === 0) return '';
  const starts = shifts.map((shift) => new Date(shift.start).getTime());
  const ends = shifts.map((shift) => new Date(shift.end).getTime());
  return dateTimeFormat.formatRange(Math.min(...starts), Math.max(...ends));
}

export function formatDuration(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);
  return parts.join(' ');
}
