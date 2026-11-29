import type { Metadata } from 'next';
import { NonprofitSidebar, type NonprofitLink } from '@/components/feed/nonprofit-sidebar';
import type { EventCardData } from '@/components/events/event-card';
import { FeedGreeting } from '@/components/feed/feed-greeting';
import { FeedList } from '@/components/feed/feed-list';
import { FeedVideoBand } from '@/components/feed/feed-video-band';
import { NextShiftCard } from '@/components/feed/next-shift-card';
import { FeedRail } from '@/components/feed/feed-rail';
import { AppNavbar } from '@/components/global/app-navbar';
import { HOME_GRID_COLUMNS } from '@/components/global/home-grid';

// Fake EventCardData: varied so every card state shows (few spots left, a full role, more roles
// than fit, one event vs. several shifts)
const feedEvents: EventCardData[] = [
  {
    id: 'pantry-restocking',
    name: 'Pantry restocking',
    summary:
      'Unload the delivery truck and stock the shelves so families can shop with dignity. No experience needed.',
    nonprofit: { slug: 'example-food-pantry', name: 'Example Food Pantry', logoUrl: null },
    coverUrl: null,
    town: 'Exampleville',
    nextShift: { start: '2026-11-08T09:00:00-05:00', end: '2026-11-08T11:00:00-05:00' },
    moreShiftCount: 3,
    roles: [
      { name: 'Shelf stocker', spotsLeft: 4 },
      { name: 'Delivery driver', spotsLeft: 0 },
      { name: 'Greeter', spotsLeft: 4 },
      { name: 'Date checker', spotsLeft: 2 },
    ],
    lovedByMe: true,
  },
  {
    id: 'book-drive',
    name: 'Book drive',
    summary: 'Sort and box donated books for school libraries. A sitting job at a table.',
    nonprofit: { slug: 'sample-literacy-project', name: 'Sample Literacy Project', logoUrl: null },
    coverUrl: null,
    town: 'Testburg',
    nextShift: { start: '2026-11-09T13:00:00-05:00', end: '2026-11-09T15:30:00-05:00' },
    moreShiftCount: 0,
    roles: [{ name: 'Book sorter', spotsLeft: 14 }],
    lovedByMe: false,
  },
  {
    id: 'animal-shelter-cleanup',
    name: 'Animal shelter cleanup',
    summary: 'A deep clean of the kennels and play yard before adoption day, plus a few dog walks.',
    nonprofit: { slug: 'test-animal-rescue', name: 'Test Animal Rescue', logoUrl: null },
    coverUrl: null,
    town: 'Sampletown',
    nextShift: { start: '2026-11-10T10:00:00-05:00', end: '2026-11-10T12:00:00-05:00' },
    moreShiftCount: 1,
    roles: [
      { name: 'Kennel cleaner', spotsLeft: 0 },
      { name: 'Dog walker', spotsLeft: 1 },
    ],
    lovedByMe: false,
  },
  {
    id: 'senior-lunch',
    name: 'Community lunch for seniors',
    summary:
      'Serve a warm lunch, then sit down and talk with older neighbors. Most people stay for the stories.',
    nonprofit: { slug: 'example-senior-center', name: 'Example Senior Center', logoUrl: null },
    // A still from /hero.mp4 (fixtures only), so the photo version of the card shows too.
    coverUrl: '/fixtures/senior-lunch-hands.jpg',
    town: 'Testburg',
    nextShift: { start: '2026-11-12T11:00:00-05:00', end: '2026-11-12T13:00:00-05:00' },
    moreShiftCount: 0,
    roles: [
      { name: 'Server', spotsLeft: 5 },
      { name: 'Table host', spotsLeft: 2 },
    ],
    lovedByMe: false,
  },
];

// Fake NonprofitLink data
const memberOf: NonprofitLink[] = [{ slug: 'example-food-pantry', name: 'Example Food Pantry' }];

const volunteeringWith: NonprofitLink[] = [
  { slug: 'sample-literacy-project', name: 'Sample Literacy Project' },
  { slug: 'test-animal-rescue', name: 'Test Animal Rescue' },
];

// Fake viewer name until a "current user" Convex query exists
const viewerFirstName = 'Alex';

// Soonest shift first (fake data: the feed's events stand in for the viewer's sign-ups)
const nextShift = [...feedEvents].sort((a, b) =>
  a.nextShift.start.localeCompare(b.nextShift.start)
)[0];

export const metadata: Metadata = { title: 'Home' };

export default function HomepagePage() {
  return (
    <div>
      <AppNavbar />
      {/*
        --feed-top: the space above the feed and the rail, equal to the gap between the
        nonprofit sidebar and the centered feed. That gap is (feed column width - 48rem) / 2, and
        the feed column is the window minus the sidebar (18rem) and the rail (20rem on xl, 22rem
        on 2xl). Never less than 2rem.
      */}
      <div
        className={`grid min-h-[calc(100dvh-4rem)] grid-cols-1 [--feed-top:2rem] lg:[--feed-top:max(2rem,calc((100vw_-_66rem)/2))] xl:[--feed-top:max(2rem,calc((100vw_-_86rem)/2))] 2xl:[--feed-top:max(2rem,calc((100vw_-_88rem)/2))] ${HOME_GRID_COLUMNS}`}
      >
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
        <main id="main-content" className="px-4 pt-(--feed-top) pb-8 sm:px-6 lg:px-10">
          {/* Centered in its column, so spare width becomes even margin on both sides.
              One even gap between every block. */}
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
            <FeedGreeting firstName={viewerFirstName} now={new Date()} />
            {nextShift && <NextShiftCard event={nextShift} className="xl:hidden" />}
            <FeedVideoBand />
            <FeedList events={feedEvents} />
          </div>
        </main>

        {/* Right: no border, separated only by the gap */}
        <aside
          aria-label="Important events"
          className="px-4 pb-8 sm:px-6 lg:col-start-2 lg:px-10 xl:col-start-auto xl:px-0 xl:pt-(--feed-top) xl:pr-10 xl:pb-8 xl:pl-0"
        >
          {/* Stays in view beside the feed on xl, so the column never sits empty. */}
          <div className="mx-auto w-full max-w-2xl xl:sticky xl:top-8 xl:max-w-none">
            <FeedRail events={feedEvents} />
          </div>
        </aside>
      </div>
    </div>
  );
}
