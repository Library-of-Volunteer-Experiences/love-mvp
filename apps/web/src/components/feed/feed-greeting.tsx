// FeedGreeting: personal, time-of-day greeting at the top of the feed
// Used on: /homepage (logged in)
// The search bar sits above it (see SearchableFeed).

import { APP_CLIENT } from '@love/shared';
import { greetingFor } from '@/lib/format-shift';

export function FeedGreeting({ firstName, now }: { firstName: string; now: Date }) {
  return (
    <header className="border-b border-border pb-6">
      <h1 className="font-serif text-3xl leading-tight sm:text-4xl">
        {greetingFor(now)}, {firstName}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Here&rsquo;s what&rsquo;s happening around {APP_CLIENT}.
      </p>
    </header>
  );
}
