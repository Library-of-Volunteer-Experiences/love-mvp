// RoleCard: one role on the event page (name, summary, time needed, shifts, skills, actions)
// Used on: /events/[event]
// Spec: docs/product/design-inventory.md, "Role block"
// Decided: shifts are listed right on the block (time + spots left), so people can see
// when to come without opening a popup. "Learn more" still has the full description.

import { Clock } from 'lucide-react';
import type { RoleData } from '@/components/events/event-types';
import {
  EventStatusBadge,
  shiftBadgeStatus,
  type EventBadgeStatus,
} from '@/components/events/event-status-badge';
import { TagChip } from '@/components/global/tag-chip';
import { Button } from '@/components/ui/button';
import { roleHasEnded, roleOpenSpots } from '@/lib/event-status';
import { formatShift } from '@/lib/format-shift';
import { skillLabel } from '@/lib/tags';

type RoleCardProps = {
  role: RoleData;
  now: number;
  signedUpHere?: boolean;
  onLearnMore?: () => void; // omitted on the logged-out page
  onSignUp?: () => void; // omitted when signing up for this role isn't possible
};

export function roleBadgeStatus(
  role: RoleData,
  now: number,
  signedUpHere: boolean
): EventBadgeStatus {
  if (signedUpHere) return { kind: 'signed-up' };
  if (roleHasEnded(role, now)) return { kind: 'ended' };
  const spots = roleOpenSpots(role, now);
  return spots === 0 ? { kind: 'full' } : { kind: 'spots', count: spots };
}

export function RoleCard({
  role,
  now,
  signedUpHere = false,
  onLearnMore,
  onSignUp,
}: RoleCardProps) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="font-serif text-xl font-normal">{role.name}</h3>
          <p>{role.summary}</p>
        </div>
        <EventStatusBadge status={roleBadgeStatus(role, now, signedUpHere)} />
      </div>

      {role.timeNeeded && (
        <p className="mt-3 flex items-center gap-2 text-muted-foreground">
          <Clock aria-hidden="true" className="size-5 shrink-0" />
          {role.timeNeeded}
        </p>
      )}

      <ul
        className="mt-4 divide-y divide-border border-y border-border"
        aria-label={`Shifts for ${role.name}`}
      >
        {role.shifts.map((shift) => (
          <li key={shift.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <time dateTime={shift.start}>{formatShift(shift.start, shift.end)}</time>
            <EventStatusBadge status={shiftBadgeStatus(shift, now)} />
          </li>
        ))}
      </ul>

      {role.skillTags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Skills for ${role.name}`}>
          {role.skillTags.map((skill) => (
            <li key={skill}>
              <TagChip label={skillLabel(skill)} />
            </li>
          ))}
        </ul>
      )}

      {(onSignUp || onLearnMore) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {onSignUp && (
            <Button onClick={onSignUp}>
              Sign up<span className="sr-only"> as {role.name}</span>
            </Button>
          )}
          {onLearnMore && (
            <Button variant="outline" onClick={onLearnMore}>
              Learn more<span className="sr-only"> about {role.name}</span>
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
