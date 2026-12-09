import { v, type Infer } from 'convex/values';
import { query } from './_generated/server';

const eventPublicValidator = v.object({
  id: v.string(),
  name: v.string(),
  coverUrl: v.union(v.string(), v.null()),
  nonprofit: v.object({
    slug: v.string(),
    name: v.string(),
    logoUrl: v.union(v.string(), v.null()),
  }),
  town: v.string(),
  description: v.string(),
  causeTags: v.array(v.string()),
  loveCount: v.number(),
  roles: v.array(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      timeNeeded: v.number(),
      skillTags: v.array(v.string()),
      shifts: v.array(
        v.object({
          id: v.string(),
          start: v.string(),
          end: v.string(),
          spotsTotal: v.number(),
          spotsTaken: v.number(),
        })
      ),
    })
  ),
});

export const getBySlug = query({
  args: { slug: v.string() },
  returns: v.union(eventPublicValidator, v.null()),
  handler: async (ctx, { slug }) => {
    const event = await ctx.db
      .query('events')
      .withIndex('by_slug', (q) => q.eq('slug', slug))
      .unique();
    if (event === null) return null;

    const nonprofit = await ctx.db.get('nonprofits', event.nonprofitId);
    if (nonprofit === null) return null;

    const roles = await ctx.db
      .query('roles')
      .withIndex('by_event', (q) => q.eq('eventId', event._id))
      .take(20);
    const shifts = await ctx.db
      .query('shifts')
      .withIndex('by_event', (q) => q.eq('eventId', event._id))
      .take(200);

    return {
      id: event.slug,
      name: event.name,
      coverUrl: event.coverId ? await ctx.storage.getUrl(event.coverId) : null,
      nonprofit: {
        slug: nonprofit.slug,
        name: nonprofit.name,
        logoUrl: nonprofit.logoId ? await ctx.storage.getUrl(nonprofit.logoId) : null,
      },
      town: event.town,
      description: event.description,
      causeTags: event.causes,
      loveCount: event.loveCount,
      roles: roles.map((role) => ({
        id: role._id,
        name: role.name,
        description: role.description,
        timeNeeded: role.timeNeeded,
        skillTags: role.skills,
        shifts: shifts
          .filter((shift) => shift.roleId === role._id)
          .sort((a, b) => a.start - b.start)
          .map((shift) => ({
            id: shift._id,
            start: new Date(shift.start).toISOString(),
            end: new Date(shift.end).toISOString(),
            spotsTotal: shift.spots,
            spotsTaken: shift.taken,
          })),
      })),
    };
  },
});

const eventCardValidator = v.object({
  id: v.string(),
  name: v.string(),
  description: v.string(),
  nonprofit: v.object({
    slug: v.string(),
    name: v.string(),
    logoUrl: v.union(v.string(), v.null()),
  }),
  coverUrl: v.union(v.string(), v.null()),
  town: v.string(),
  nextShift: v.object({ start: v.string(), end: v.string() }),
  moreShiftCount: v.number(),
  roles: v.array(v.object({ name: v.string(), spotsLeft: v.number() })),
  causeTags: v.array(v.string()),
  skillTags: v.array(v.string()),
  loveCount: v.number(),
  postedAt: v.string(),
});

export const listUpcoming = query({
  args: { now: v.number() },
  returns: v.array(eventCardValidator),
  handler: async (ctx, { now }) => {
    const events = await ctx.db
      .query('events')
      .withIndex('by_start', (q) => q.gte('startTime', now))
      .take(50);

    const cards: Infer<typeof eventCardValidator>[] = [];

    for (const event of events) {
      const nonprofit = await ctx.db.get('nonprofits', event.nonprofitId);
      if (nonprofit === null) continue;

      const roles = await ctx.db
        .query('roles')
        .withIndex('by_event', (q) => q.eq('eventId', event._id))
        .take(20);
      const shifts = await ctx.db
        .query('shifts')
        .withIndex('by_event', (q) => q.eq('eventId', event._id))
        .take(200);
      shifts.sort((a, b) => a.start - b.start);

      const firstShift = shifts[0];
      if (firstShift === undefined) continue;

      cards.push({
        id: event.slug,
        name: event.name,
        description: event.description,
        nonprofit: {
          slug: nonprofit.slug,
          name: nonprofit.name,
          logoUrl: nonprofit.logoId ? await ctx.storage.getUrl(nonprofit.logoId) : null,
        },
        coverUrl: event.coverId ? await ctx.storage.getUrl(event.coverId) : null,
        town: event.town,
        nextShift: {
          start: new Date(firstShift.start).toISOString(),
          end: new Date(firstShift.end).toISOString(),
        },
        moreShiftCount: shifts.length - 1,
        roles: roles.map((role) => ({
          name: role.name,
          spotsLeft: shifts
            .filter((shift) => shift.roleId === role._id)
            .reduce((left, shift) => left + Math.max(0, shift.spots - shift.taken), 0),
        })),
        causeTags: event.causes,
        skillTags: [...new Set(roles.flatMap((role) => role.skills))],
        loveCount: event.loveCount,
        postedAt: new Date(event._creationTime).toISOString(),
      });
    }

    return cards;
  },
});
