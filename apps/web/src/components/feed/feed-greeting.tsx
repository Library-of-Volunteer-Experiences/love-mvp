// FeedGreeting: personal, time-of-day greeting at the top of the feed
// Used on: /homepage (logged in)

import { APP_CLIENT } from '@love/shared';
import { greetingFor } from '@/lib/format-shift';

export function FeedGreeting({ firstName, now }: { firstName: string; now: Date }) {
  return (
    <header className="mb-8">
      <h1 className="font-serif text-4xl leading-none sm:text-5xl xl:flex xl:h-12 xl:items-end">
        {greetingFor(now)}, {firstName}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Here&rsquo;s what&rsquo;s happening around {APP_CLIENT}.
      </p>
    </header>
  );
}
