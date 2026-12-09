import { fetchQuery } from 'convex/nextjs';
import { getPublicEnv } from '@love/config';
import { api } from '@/convex/_generated/api';
import type { EventCardData } from '@/components/events/event-card';
import { isCause, isSkill } from '@/lib/tags';

export async function loadUpcomingEvents(): Promise<{ events: EventCardData[]; now: number }> {
  const now = Date.now();
  const rows = await fetchQuery(
    api.events.listUpcoming,
    { now },
    { url: getPublicEnv().CONVEX_URL }
  );

  const events: EventCardData[] = rows.map((row) => ({
    id: row.id,
    name: row.name,
    summary: row.description,
    nonprofit: row.nonprofit,
    coverUrl: row.coverUrl,
    town: row.town,
    nextShift: row.nextShift,
    moreShiftCount: row.moreShiftCount,
    roles: row.roles,
    lovedByMe: false,
    causeTags: row.causeTags.filter(isCause),
    skillTags: row.skillTags.filter(isSkill),
    distanceMiles: 0,
    saveCount: row.loveCount,
    postedAt: row.postedAt,
  }));

  return { events, now };
}
