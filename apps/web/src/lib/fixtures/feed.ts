// FAKE data for the signed-in feed (/homepage), until a Convex feed query exists.
// Every name and place here is made up. Dates are set relative to `now`, so the feed's date
// filters ("Next 7 days", "This weekend") always have something to show.
// Varied on purpose so every card and filter state appears: few spots left, a full role, more
// roles than fit, a cover photo, a weekend, an evening, near and far, different causes and skills.

import type { EventCardData } from '@/components/events/event-card';

const DAY_MS = 24 * 60 * 60 * 1000;

// An ISO time `days` from today at `hour:minute` county time. Uses a fixed UTC−5 offset (Eastern
// standard time), so in summer the fake times drift by an hour. Fine for fake data.
function at(now: number, days: number, hour: number, minute = 0) {
  const today = new Date(now - 5 * 60 * 60 * 1000); // today's date in county time
  return new Date(
    Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate() + days,
      hour + 5,
      minute
    )
  ).toISOString();
}

// Days from today to the next Saturday (1–7), in county time.
function daysToSaturday(now: number) {
  const weekday = new Date(now - 5 * 60 * 60 * 1000).getUTCDay(); // 0 = Sunday
  return (6 - weekday + 7) % 7 || 7;
}

/**
 * Stand-in for the future Convex feed query. Returns `now` alongside the events so the page and
 * its client components agree on what "this week" means.
 */
export function loadFeed(): { events: EventCardData[]; now: number } {
  const now = Date.now();
  return { events: feedEvents(now), now };
}

function feedEvents(now: number): EventCardData[] {
  const saturday = daysToSaturday(now);
  const posted = (daysAgo: number) => new Date(now - daysAgo * DAY_MS).toISOString();

  return [
    {
      id: 'pantry-restocking',
      name: 'Pantry restocking',
      summary:
        'Unload the delivery truck and stock the shelves so families can shop with dignity. No experience needed.',
      nonprofit: { slug: 'example-food-pantry', name: 'Example Food Pantry', logoUrl: null },
      coverUrl: null,
      town: 'Exampleville',
      nextShift: { start: at(now, 1, 9), end: at(now, 1, 11) },
      moreShiftCount: 3,
      roles: [
        { name: 'Shelf stocker', spotsLeft: 4 },
        { name: 'Delivery driver', spotsLeft: 0 },
        { name: 'Greeter', spotsLeft: 4 },
        { name: 'Date checker', spotsLeft: 2 },
      ],
      lovedByMe: true,
      causeTags: ['food_hunger', 'seniors'],
      skillTags: ['setup_lifting', 'driving', 'spanish', 'happy_to_help'],
      distanceMiles: 3,
      saveCount: 12,
      postedAt: posted(10),
    },
    {
      id: 'book-drive',
      name: 'Book drive',
      summary: 'Sort and box donated books for school libraries. A sitting job at a table.',
      nonprofit: {
        slug: 'sample-literacy-project',
        name: 'Sample Literacy Project',
        logoUrl: null,
      },
      coverUrl: null,
      town: 'Testburg',
      nextShift: { start: at(now, 2, 13), end: at(now, 2, 15, 30) },
      moreShiftCount: 0,
      roles: [{ name: 'Book sorter', spotsLeft: 14 }],
      lovedByMe: false,
      causeTags: ['kids_education'],
      skillTags: ['office_computer', 'happy_to_help'],
      distanceMiles: 8,
      saveCount: 4,
      postedAt: posted(3),
    },
    {
      id: 'animal-shelter-cleanup',
      name: 'Animal shelter cleanup',
      summary:
        'A deep clean of the kennels and play yard before adoption day, plus a few dog walks.',
      nonprofit: { slug: 'test-animal-rescue', name: 'Test Animal Rescue', logoUrl: null },
      coverUrl: null,
      town: 'Sampletown',
      nextShift: { start: at(now, saturday, 10), end: at(now, saturday, 12) },
      moreShiftCount: 1,
      roles: [
        { name: 'Kennel cleaner', spotsLeft: 0 },
        { name: 'Dog walker', spotsLeft: 1 },
      ],
      lovedByMe: false,
      causeTags: ['animals'],
      skillTags: ['setup_lifting', 'happy_to_help'],
      distanceMiles: 14,
      saveCount: 27,
      postedAt: posted(20),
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
      nextShift: { start: at(now, 5, 11), end: at(now, 5, 13) },
      moreShiftCount: 0,
      roles: [
        { name: 'Server', spotsLeft: 5 },
        { name: 'Table host', spotsLeft: 2 },
      ],
      lovedByMe: false,
      causeTags: ['seniors', 'food_hunger'],
      skillTags: ['cooking', 'happy_to_help'],
      distanceMiles: 6,
      saveCount: 9,
      postedAt: posted(1),
    },
    {
      id: 'river-trail-cleanup',
      name: 'River trail cleanup',
      summary:
        'Pick up litter along the river trail and clear a few fallen branches. Gloves and bags provided.',
      nonprofit: { slug: 'example-trails-club', name: 'Example Trails Club', logoUrl: null },
      coverUrl: null,
      town: 'Exampleville',
      nextShift: { start: at(now, saturday + 1, 8), end: at(now, saturday + 1, 11) },
      moreShiftCount: 0,
      roles: [
        { name: 'Trail crew', spotsLeft: 6 },
        { name: 'Water station', spotsLeft: 2 },
      ],
      lovedByMe: false,
      causeTags: ['outdoors'],
      skillTags: ['gardening', 'setup_lifting'],
      distanceMiles: 22,
      saveCount: 15,
      postedAt: posted(6),
    },
    {
      id: 'homework-help',
      name: 'Evening homework help',
      summary:
        'Help middle schoolers with reading and math after dinner. Spanish speakers especially welcome.',
      nonprofit: {
        slug: 'sample-literacy-project',
        name: 'Sample Literacy Project',
        logoUrl: null,
      },
      coverUrl: null,
      town: 'Sampletown',
      nextShift: { start: at(now, 12, 18), end: at(now, 12, 19, 30) },
      moreShiftCount: 4,
      roles: [{ name: 'Tutor', spotsLeft: 3 }],
      lovedByMe: false,
      causeTags: ['kids_education'],
      skillTags: ['teaching', 'spanish'],
      distanceMiles: 4,
      saveCount: 3,
      postedAt: posted(2),
    },
  ];
}
