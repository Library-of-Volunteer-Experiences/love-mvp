'use client';

// UI preview only: actions update local state and never call a backend. When
// connected, membership/ownership must be checked inside each Convex function;
// hiding a button with isOwner is not an authorization boundary.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '@/components/global/confirm-dialog';
import { DashboardEventList } from '@/components/nonprofits/dashboard-event-list';
import type {
  DashboardEvent,
  NonprofitDashboardData,
  NonprofitMember,
} from '@/components/nonprofits/dashboard-types';
import { InviteLinkBox } from '@/components/nonprofits/invite-link-box';
import { MembersList } from '@/components/nonprofits/members-list';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function NonprofitDashboard({
  nonprofit,
  events: initialEvents,
  members: initialMembers,
  currentMemberId,
  isOwner,
  invitePath,
  now,
}: NonprofitDashboardData) {
  const [events, setEvents] = useState(initialEvents);
  const [members, setMembers] = useState(initialMembers);
  const [notice, setNotice] = useState('');
  const [closed, setClosed] = useState<string | null>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const closedHeadingRef = useRef<HTMLHeadingElement>(null);
  const nonprofitPath = `/nonprofits/${encodeURIComponent(nonprofit.slug)}`;

  // The confirmed action can remove its trigger. Put focus on the result so
  // keyboard and screen-reader users keep their place.
  useEffect(() => {
    if (closed) closedHeadingRef.current?.focus();
    else if (notice) noticeRef.current?.focus();
  }, [closed, notice]);

  function deleteEvent(event: DashboardEvent) {
    setEvents((current) => current.filter((item) => item.id !== event.id));
    setNotice(`${event.name} was deleted from this preview.`);
  }

  function removeMember(member: NonprofitMember) {
    if (!isOwner || member.isOwner || member.id === currentMemberId) return;
    setMembers((current) => current.filter((item) => item.id !== member.id));
    setNotice(`${member.name} was removed from this preview.`);
  }

  if (closed) {
    return (
      <div className="space-y-5">
        <h1 ref={closedHeadingRef} tabIndex={-1} className="font-serif text-3xl font-normal">
          {closed}
        </h1>
        <p className="text-muted-foreground">
          This was a preview. No saved data changed. Reload this page to start again.
        </p>
        <Button variant="outline" asChild>
          <Link href="/homepage">Back to home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <Button variant="link" asChild className="h-auto min-h-11 px-0 whitespace-normal">
          <Link href={nonprofitPath}>
            <ArrowLeft className="shrink-0" aria-hidden="true" />
            View nonprofit page
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="min-w-0 font-serif text-4xl wrap-anywhere">{nonprofit.name}</h1>
          {isOwner && <Badge variant="secondary">Owner</Badge>}
        </div>
        <p className="text-lg text-muted-foreground">Manage your events and your team.</p>
        <p className="rounded-lg border border-border bg-muted p-4">
          Preview with made-up data. Changes last until you reload. No invitations or notifications
          are sent.
        </p>
      </header>

      <p ref={noticeRef} role="status" tabIndex={-1} className="text-muted-foreground">
        {notice}
      </p>

      <section aria-labelledby="dashboard-events-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="dashboard-events-heading" className="font-serif text-2xl font-normal">
            Events
          </h2>
          <Button asChild>
            <Link href={`${nonprofitPath}/events/new`}>
              <Plus aria-hidden="true" />
              New event
            </Link>
          </Button>
        </div>
        <DashboardEventList events={events} now={now} onDelete={deleteEvent} />
      </section>

      <section aria-labelledby="dashboard-members-heading" className="space-y-5">
        <h2 id="dashboard-members-heading" className="font-serif text-2xl font-normal">
          Members
        </h2>
        <p className="text-muted-foreground">
          Everyone on the team can manage events. Only the owner can invite or remove members.
        </p>
        <MembersList
          members={members}
          currentMemberId={currentMemberId}
          nonprofitName={nonprofit.name}
          isOwner={isOwner}
          onRemove={removeMember}
          onLeave={() => {
            if (!isOwner) setClosed(`You left ${nonprofit.name}.`);
          }}
        />
        {isOwner && invitePath && <InviteLinkBox invitePath={invitePath} />}
      </section>

      {isOwner && (
        <section
          aria-labelledby="delete-nonprofit-heading"
          className="space-y-4 border-t border-border pt-6"
        >
          <h2 id="delete-nonprofit-heading" className="font-serif text-2xl font-normal">
            Delete nonprofit
          </h2>
          <p className="text-muted-foreground">
            Deleting your nonprofit also removes all of its events and sign-ups. This cannot be
            undone.
          </p>
          <ConfirmDialog
            trigger={
              <Button variant="destructive">
                <Trash2 aria-hidden="true" />
                Delete nonprofit
              </Button>
            }
            title={`Delete ${nonprofit.name}?`}
            description="This will permanently remove the nonprofit, its events, and all sign-ups. Everyone signed up will be notified. This cannot be undone."
            confirmLabel="Delete nonprofit"
            cancelLabel="Keep nonprofit"
            onConfirm={() => {
              if (isOwner) setClosed(`${nonprofit.name} was deleted.`);
            }}
          />
        </section>
      )}
    </div>
  );
}
