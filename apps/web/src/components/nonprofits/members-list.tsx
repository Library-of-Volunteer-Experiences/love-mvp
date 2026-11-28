'use client';

import { LogOut, UserMinus } from 'lucide-react';
import { ConfirmDialog } from '@/components/global/confirm-dialog';
import type { NonprofitMember } from '@/components/nonprofits/dashboard-types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type MembersListProps = {
  members: readonly NonprofitMember[];
  currentMemberId: string;
  nonprofitName: string;
  isOwner: boolean;
  onRemove: (member: NonprofitMember) => void;
  onLeave: () => void;
};

export function MembersList({
  members,
  currentMemberId,
  nonprofitName,
  isOwner,
  onRemove,
  onLeave,
}: MembersListProps) {
  return (
    <div className="space-y-5">
      <ul className="divide-y divide-border rounded-xl border border-border px-5">
        {members.map((member) => (
          <li key={member.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className="font-medium wrap-anywhere">{member.name}</span>
              {member.isOwner && <Badge variant="secondary">Owner</Badge>}
              {member.id === currentMemberId && <Badge variant="outline">You</Badge>}
            </div>
            {isOwner && !member.isOwner && member.id !== currentMemberId && (
              <ConfirmDialog
                trigger={
                  <Button variant="outline" aria-label={`Remove ${member.name}`}>
                    <UserMinus aria-hidden="true" />
                    Remove
                  </Button>
                }
                title={`Remove ${member.name}?`}
                description={`They will no longer be able to manage ${nonprofitName} or see its sign-ups.`}
                confirmLabel="Remove member"
                cancelLabel="Keep member"
                onConfirm={() => onRemove(member)}
              />
            )}
          </li>
        ))}
      </ul>
      {!isOwner && (
        <ConfirmDialog
          trigger={
            <Button variant="outline">
              <LogOut aria-hidden="true" />
              Leave nonprofit
            </Button>
          }
          title={`Leave ${nonprofitName}?`}
          description="You will no longer be able to manage its events or see its sign-ups. You will need a new invite to join again."
          confirmLabel="Leave nonprofit"
          cancelLabel="Stay in nonprofit"
          onConfirm={onLeave}
        />
      )}
    </div>
  );
}
