// FeedGreeting: personal, time-of-day greeting at the top of the feed
// Used on: /homepage (logged in)
// A small name line sits above it ("Library of Volunteer Engagement"), giving the greeting some
// headroom and saying, quietly, whose page this is.

import { APP_CLIENT, APP_FULL_NAME } from '@love/shared';
import { greetingFor } from '@/lib/format-shift';

export function FeedGreeting({ firstName, now }: { firstName: string; now: Date }) {
  return (
    <header className="border-b border-border pb-6">
      <p className="mb-5 font-mono text-sm tracking-label text-muted-foreground uppercase">
        {APP_FULL_NAME}
      </p>
      <h1 className="font-serif text-3xl leading-tight sm:text-4xl">
        {greetingFor(now)}, {firstName}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Here&rsquo;s what&rsquo;s happening around {APP_CLIENT}.
      </p>
    </header>
  );
}
