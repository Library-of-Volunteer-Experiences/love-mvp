import { v } from 'convex/values';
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
