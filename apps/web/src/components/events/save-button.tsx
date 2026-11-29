'use client';

// SaveButton: bookmark an event for later. Private to the viewer (no public count).
// Used on: event cards, /events/[event]
// Spec: docs/product/design-inventory.md, "Save button"
// Not saved yet: needs a Convex mutation (caller from ctx, args validator, ownership check).

import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SaveButtonProps = {
  eventName: string; // gives each button on the feed a distinct accessible name
  initialSaved: boolean;
  onDark?: boolean; // over a photo or video: light outline and text until saved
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
      variant="outline"
      aria-pressed={saved}
      onClick={toggle}
      className={cn(
        saved
          ? 'border-brand bg-brand-soft text-brand hover:bg-brand-soft hover:text-brand'
          : onDark &&
              'border-white/60 bg-transparent text-white hover:bg-white/15 hover:text-white',
        className
      )}
    >
      <Bookmark aria-hidden="true" className={cn(saved && 'fill-current')} />
      {saved ? 'Saved' : 'Save'}
      <span className="sr-only"> {eventName}</span>
    </Button>
  );
}
