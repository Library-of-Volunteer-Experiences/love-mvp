/// <reference types="vite/client" />
// The seed script fills a dev deployment with fake data. These tests run it in an in-memory
// Convex backend and check that what it writes is consistent, so pages built on it can trust it.

import { convexTest } from 'convex-test';
import { describe, expect, test } from 'vitest';
import { internal } from './_generated/api';
import schema from './schema';

const modules = import.meta.glob('./**/*.ts');

async function seeded() {
  const t = convexTest(schema, modules);
  await t.mutation(internal.seed.run, {});
  return t;
}

describe('seed.run', () => {
  test('stored counters match the rows they count', async () => {
    const t = await seeded();
    await t.run(async (ctx) => {
      for (const event of await ctx.db.query('events').collect()) {
        const saves = await ctx.db
          .query('saves')
          .withIndex('by_event', (q) => q.eq('eventId', event._id))
          .collect();
        expect(event.saveCount, `${event.slug} saveCount`).toBe(saves.length);
      }
      for (const shift of await ctx.db.query('shifts').collect()) {
        const signups = await ctx.db
          .query('signups')
          .withIndex('by_shift', (q) => q.eq('shiftId', shift._id))
          .collect();
        expect(shift.taken).toBe(signups.length);
        expect(shift.taken).toBeLessThanOrEqual(shift.spots);
      }
    });
  });

  test("an event's start and end match its earliest and latest shifts", async () => {
    const t = await seeded();
    await t.run(async (ctx) => {
      for (const event of await ctx.db.query('events').collect()) {
        const shifts = await ctx.db
          .query('shifts')
          .withIndex('by_event', (q) => q.eq('eventId', event._id))
          .collect();
        expect(shifts.length, event.slug).toBeGreaterThan(0);
        expect(event.startTime, event.slug).toBe(Math.min(...shifts.map((s) => s.start)));
        expect(event.endTime, event.slug).toBe(Math.max(...shifts.map((s) => s.end)));
      }
    });
  });

  test('times are county wall-clock times, in and out of daylight saving time', async () => {
    const t = await seeded();
    const startOf = (slug: string) =>
      t.run(async (ctx) => {
        const event = await ctx.db
          .query('events')
          .withIndex('by_slug', (q) => q.eq('slug', slug))
          .unique();
        return event?.startTime;
      });
    // 9:00 AM on Oct 24, 2026 (daylight time, UTC−4) and 11:00 AM on Jan 9, 2027 (UTC−5).
    expect(await startOf('fall-pantry-sort')).toBe(Date.UTC(2026, 9, 24, 13));
    expect(await startOf('january-adoption-day')).toBe(Date.UTC(2027, 0, 9, 16));
  });

  test('refuses to seed a database that already has data', async () => {
    const t = await seeded();
    await expect(t.mutation(internal.seed.run, {})).rejects.toThrow('Run seed:clear first');
  });
});

describe('seed.clear', () => {
  test('empties every table', async () => {
    const t = await seeded();
    const deleted = await t.mutation(internal.seed.clear, {});
    expect(deleted).toBeGreaterThan(0);
    await t.run(async (ctx) => {
      for (const table of Object.keys(schema.tables) as (keyof typeof schema.tables)[]) {
        expect(await ctx.db.query(table).first(), table).toBeNull();
      }
    });
  });
});
