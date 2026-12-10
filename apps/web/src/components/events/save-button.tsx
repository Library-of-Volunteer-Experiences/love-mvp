'use client';

// SaveButton: a bookmark icon that saves an event for later. Private to the viewer (no count).
// Used on: event cards, /events/[event]
// Spec: docs/product/design-inventory.md, "Save button"
// Icon only, but still a real <button>: a 44px target, an aria-label naming the event, and
// aria-pressed for the saved state (the filled icon is the visual cue, not color alone).
// Not saved yet: needs a Convex mutation (caller from ctx, args validator, ownership check).

import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SaveButtonProps = {
  eventName: string; // gives each button on the feed a distinct accessible name
  initialSaved: boolean;
  onDark?: boolean; // over a photo or video: white icon
  className?: string;
};

export function SaveButton({
  eventName,
  initialSaved,
  onDark = false,
  className,
}: SaveButtonProps) {
  const [saved, setSaved] = useState(initialSaved);

  function toggle() {
    setSaved(!saved);
    // When the mutation exists: call it here and roll back on failure.
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-pressed={saved}
      aria-label={`Save ${eventName}`}
      title={saved ? 'Saved' : 'Save'}
      onClick={toggle}
      className={cn(
        onDark
          ? 'text-white hover:bg-white/15 hover:text-white focus-visible:ring-white'
          : saved
            ? 'text-brand hover:text-brand'
            : 'text-foreground',
        className
      )}
    >
      <Bookmark aria-hidden="true" className={cn('size-6', saved && 'fill-current')} />
    </Button>
  );
}
