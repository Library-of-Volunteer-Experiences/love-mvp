'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function InviteLinkBox({ invitePath }: { invitePath: string }) {
  const fallbackId = useId();
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState<string | null>(null);

  async function copyInvite() {
    const link = new URL(invitePath, window.location.origin).href;
    setCopied(false);
    try {
      await navigator.clipboard.writeText(link);
      setManualLink(null);
      setCopied(true);
    } catch {
      // Clipboard access can be unavailable or denied. Keep a selectable full
      // URL available instead of leaving the owner with a button that fails.
      setManualLink(link);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-border bg-muted/40 p-5">
      <h3 className="text-lg font-semibold">Invite someone to help</h3>
      <p className="text-muted-foreground">
        Send this link to people you want to add. They will be able to create and manage events and
        see volunteer sign-ups.
      </p>
      <Link
        href={invitePath}
        className="inline-flex min-h-11 max-w-full items-center wrap-anywhere text-primary underline underline-offset-4"
      >
        {invitePath}
      </Link>
      <div>
        <Button variant="outline" onClick={copyInvite}>
          <Copy aria-hidden="true" />
          Copy invite link
        </Button>
      </div>
      <p role="status" className="text-muted-foreground">
        {copied ? 'Invite link copied. You can now paste it into a message.' : ''}
        {manualLink ? 'We could not copy the link. Select it below and copy it.' : ''}
      </p>
      {manualLink && (
        <div className="space-y-2">
          <Label htmlFor={fallbackId}>Invite link to copy</Label>
          <Input
            id={fallbackId}
            value={manualLink}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
          />
        </div>
      )}
    </div>
  );
}
