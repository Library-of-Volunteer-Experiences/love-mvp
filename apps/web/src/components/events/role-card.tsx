// RoleCard: one role on the event page, laid out as a "role sheet"
// Used on: /events/[event]
// Spec: docs/product/design-inventory.md, "Role block"
// Decided (calm theme): the role on the left (name, what you'll do, time needed, skills), its
// shifts on the right as time tiles. Each tile shows its spots as a row of small squares (filled =
// open) plus the same thing in words. Tapping an open tile starts signing up for that exact
// shift. On the logged-out page the tiles are shown but can't be tapped.

import { Check, Clock } from 'lucide-react';
import type { RoleData, ShiftData } from '@/components/events/event-types';
import { TagChip } from '@/components/global/tag-chip';
import { Button } from '@/components/ui/button';
import { hasShiftStarted, isShiftOpen, shiftSpotsLeft } from '@/lib/event-status';
import { dateParts, formatTimeRange } from '@/lib/format-shift';
import { skillLabel } from '@/lib/tags';
import { cn } from '@/lib/utils';

type RoleCardProps = {
  role: RoleData;
  index: number; // 1-based, for the "Role 01" label
  now: number;
  signedUpShiftId?: string | null; // the viewer's shift, if it's one of this role's
  onLearnMore?: () => void; // omitted on the logged-out page
  onPickShift?: (shiftId: string) => void; // omitted when signing up isn't possible
};

export function RoleCard({
  role,
  index,
  now,
  signedUpShiftId = null,
  onLearnMore,
  onPickShift,
}: RoleCardProps) {
  return (
    <article
      aria-labelledby={`role-${role.id}`}
      className="grid overflow-hidden rounded-lg bg-card md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:p-6 md:border-r md:border-b-0">
        <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
          Role {String(index).padStart(2, '0')}
        </p>
        <h3 id={`role-${role.id}`} className="font-serif text-3xl leading-tight">
          {role.name}
        </h3>
        <p>{role.summary}</p>
        {role.timeNeeded && (
          <p className="flex items-center gap-2 text-muted-foreground">
            <Clock aria-hidden="true" className="size-5 shrink-0" />
            {role.timeNeeded}
          </p>
        )}
        {role.skillTags.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={`Helpful skills for ${role.name}`}>
            {role.skillTags.map((skill) => (
              <li key={skill}>
                <TagChip label={skillLabel(skill)} className="bg-background" />
              </li>
            ))}
          </ul>
        )}
        {onLearnMore && (
          <Button variant="link" className="mt-auto h-11 w-fit px-0" onClick={onLearnMore}>
            More about this role<span className="sr-only">: {role.name}</span>
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
          {onPickShift ? 'Pick a time' : 'Times'}
        </p>
        <ul className="grid gap-2" aria-label={`Times for ${role.name}`}>
          {role.shifts.map((shift) => (
            <li key={shift.id}>
              <ShiftTile
                shift={shift}
                roleName={role.name}
                now={now}
                mine={shift.id === signedUpShiftId}
                onPick={
                  onPickShift && isShiftOpen(shift, now) ? () => onPickShift(shift.id) : undefined
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function shiftState(shift: ShiftData, now: number) {
  if (new Date(shift.end).getTime() <= now) return 'Ended';
  if (hasShiftStarted(shift, now)) return 'Started';
  const left = shiftSpotsLeft(shift);
  if (left === 0) return 'Full';
  return `${left} of ${shift.spotsTotal} ${shift.spotsTotal === 1 ? 'spot' : 'spots'} open`;
}

function ShiftTile({
  shift,
  roleName,
  now,
  mine,
  onPick,
}: {
  shift: ShiftData;
  roleName: string;
  now: number;
  mine: boolean;
  onPick?: () => void;
}) {
  const date = dateParts(shift.start);
  const time = formatTimeRange(shift.start, shift.end);
  const state = mine ? 'Your shift' : shiftState(shift, now);
  const unavailable = !mine && !isShiftOpen(shift, now);

  const body = (
    <>
      <span className="flex min-w-0 flex-col items-start">
        <span className="font-mono text-sm tracking-label text-muted-foreground uppercase">
          {date.weekday.slice(0, 3)}, {date.month} {date.day}
        </span>
        <span className="font-serif text-2xl leading-tight">{time}</span>
      </span>
      <span className="flex flex-col items-end gap-1.5 text-right">
        <SpotPips shift={shift} />
        <span className={cn('inline-flex items-center gap-1.5', mine && 'font-medium text-brand')}>
          {mine && <Check aria-hidden="true" className="size-4" />}
          {state}
        </span>
      </span>
    </>
  );

  const base =
    'flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left';

  if (onPick) {
    return (
      <button
        type="button"
        onClick={onPick}
        className={cn(
          base,
          'min-h-11 border-control bg-background transition-colors hover:border-brand hover:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none'
        )}
      >
        <span className="sr-only">Sign up as {roleName}: </span>
        {body}
      </button>
    );
  }

  return (
    <div
      className={cn(
        base,
        mine ? 'border-brand bg-brand-soft' : 'border-transparent bg-secondary',
        unavailable && 'text-muted-foreground'
      )}
    >
      {body}
    </div>
  );
}

// A row of small squares, one per spot: filled = open, outlined = taken. Decoration only:
// the words next to it say the same thing. Skipped for big shifts, where it would be noise.
const MAX_PIPS = 12;

function SpotPips({ shift }: { shift: ShiftData }) {
  if (shift.spotsTotal > MAX_PIPS) return null;
  const open = shiftSpotsLeft(shift);
  return (
    <span aria-hidden="true" className="flex gap-1">
      {Array.from({ length: shift.spotsTotal }, (_, i) => (
        <span key={i} className={cn('size-2.5', i < open ? 'bg-brand' : 'border border-control')} />
      ))}
    </span>
  );
}
