import type { Metadata } from 'next';
import { NonprofitSidebar, type NonprofitLink } from '@/components/feed/nonprofit-sidebar';
import { FeedGreeting } from '@/components/feed/feed-greeting';
import { FeedVideoBand } from '@/components/feed/feed-video-band';
import { NextShiftCard } from '@/components/feed/next-shift-card';
import { SearchableFeed } from '@/components/feed/searchable-feed';
import { FeedRail } from '@/components/feed/feed-rail';
import { AppNavbar } from '@/components/global/app-navbar';
import { HOME_GRID_COLUMNS } from '@/components/global/home-grid';
import { loadUpcomingEvents } from '@/lib/upcoming-events';

// Fake NonprofitLink data
const memberOf: NonprofitLink[] = [{ slug: 'example-food-pantry', name: 'Example Food Pantry' }];

const volunteeringWith: NonprofitLink[] = [
  { slug: 'sample-literacy-project', name: 'Sample Literacy Project' },
  { slug: 'test-animal-rescue', name: 'Test Animal Rescue' },
];

// Fake viewer name until a "current user" Convex query exists
const viewerFirstName = 'Alex';

export const metadata: Metadata = { title: 'Home' };

export default async function HomepagePage() {
  const { events: feedEvents, now } = await loadUpcomingEvents();
  // Fake: the feed's events stand in for the viewer's sign-ups (soonest first).
  const upcoming = [...feedEvents].sort((a, b) =>
    a.nextShift.start.localeCompare(b.nextShift.start)
  );
  const nextShift = upcoming[0];

  return (
    <div>
      <AppNavbar />
      <div className={`grid min-h-[calc(100dvh-4rem)] grid-cols-1 ${HOME_GRID_COLUMNS}`}>
        {/* Left: full-height panel with a visible divider */}
        <nav
          aria-label="Your nonprofits"
          className="hidden border-r border-border bg-muted/40 px-6 py-8 lg:block"
        >
          <div className="sticky top-8">
            <NonprofitSidebar memberOf={memberOf} volunteeringWith={volunteeringWith} />
          </div>
        </nav>

        {/* Middle: the feed */}
        <main id="main-content" className="px-4 py-8 sm:px-6 lg:px-10">
          {/* Centered in its column; wide enough that the margins beside it stay small.
              One even gap between every block. */}
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
            <SearchableFeed
              events={feedEvents}
              now={now}
              intro={<FeedGreeting firstName={viewerFirstName} now={new Date(now)} />}
            >
              {nextShift && <NextShiftCard event={nextShift} className="xl:hidden" />}
              <FeedVideoBand />
            </SearchableFeed>
          </div>
        </main>

        {/* Right: no border, separated only by the gap */}
        <aside
          aria-label="Important events"
          className="px-4 pb-8 sm:px-6 lg:col-start-2 lg:px-10 xl:col-start-auto xl:px-0 xl:py-8 xl:pr-10 xl:pl-0"
        >
          {/* Stays in view beside the feed on xl, so the column never sits empty. */}
          <div className="mx-auto w-full max-w-2xl xl:sticky xl:top-8 xl:max-w-none">
            <FeedRail events={upcoming.slice(0, 4)} />
          </div>
        </aside>
      </div>
    </div>
  );
}
