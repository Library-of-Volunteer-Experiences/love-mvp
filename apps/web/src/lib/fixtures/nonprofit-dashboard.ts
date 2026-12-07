// FAKE data only. These fixtures simulate a viewer; they do not authenticate or
// authorize anyone. Replace this loader with a membership-checked Convex query
// before displaying real data. All names are obviously fictional.
//
// Preview URLs (append /manage):
//   /nonprofits/example-food-pantry       owner, unsorted upcoming + past events
//   /nonprofits/sample-literacy-project   member, no owner-only controls
//   /nonprofits/example-empty-nonprofit   owner, no events
//   /nonprofits/example-no-access         nonmember, no dashboard data
// Unknown nonprofit slugs show the existing 404 page.

import type { NonprofitDashboardData } from '@/components/nonprofits/dashboard-types';

type DashboardFixture =
  { kind: 'member'; dashboard: Omit<NonprofitDashboardData, 'now'> } | { kind: 'no-access' };

const members = [
  { id: 'example-owner', name: 'Alex Example', isOwner: true },
  { id: 'sample-member', name: 'Morgan Sample', isOwner: false },
  { id: 'test-member', name: 'Taylor Test', isOwner: false },
];

const ownerDashboard: Omit<NonprofitDashboardData, 'now'> = {
  nonprofit: { slug: 'example-food-pantry', name: 'Example Food Pantry' },
  currentMemberId: 'example-owner',
  isOwner: true,
  invitePath: '/invite/example-food-pantry-demo',
  members,
  events: [
    {
      id: 'example-autumn-food-drive',
      name: 'Example autumn food drive',
      start: '2026-10-10T09:00:00-04:00',
      end: '2026-10-10T12:00:00-04:00',
      spotsTaken: 8,
      spotsTotal: 10,
      saveCount: 6,
    },
    {
      id: 'example-packing-day',
      name: 'Example packing day',
      start: '2027-02-06T09:00:00-05:00',
      end: '2027-02-06T12:00:00-05:00',
      spotsTaken: 0,
      spotsTotal: 12,
      saveCount: 0,
    },
    {
      id: 'pantry-restocking',
      name: 'Pantry restocking',
      start: '2027-01-16T09:00:00-05:00',
      end: '2027-01-16T15:00:00-05:00',
      spotsTaken: 12,
      spotsTotal: 20,
      saveCount: 12,
    },
  ],
};

const fixtures = new Map<string, DashboardFixture>([
  ['example-food-pantry', { kind: 'member', dashboard: ownerDashboard }],
  [
    'sample-literacy-project',
    {
      kind: 'member',
      dashboard: {
        nonprofit: { slug: 'sample-literacy-project', name: 'Sample Literacy Project' },
        currentMemberId: 'sample-member',
        isOwner: false,
        invitePath: null,
        members,
        events: [
          {
            id: 'book-drive',
            name: 'Book drive',
            start: '2027-01-23T13:00:00-05:00',
            end: '2027-01-23T15:30:00-05:00',
            spotsTaken: 1,
            spotsTotal: 15,
            saveCount: 4,
          },
        ],
      },
    },
  ],
  [
    'example-empty-nonprofit',
    {
      kind: 'member',
      dashboard: {
        ...ownerDashboard,
        nonprofit: { slug: 'example-empty-nonprofit', name: 'Example Empty Nonprofit' },
        invitePath: '/invite/example-empty-nonprofit-demo',
        events: [],
      },
    },
  ],
  ['example-no-access', { kind: 'no-access' }],
]);

export function loadNonprofitDashboard(slug: string) {
  const fixture = fixtures.get(slug);
  if (!fixture || fixture.kind === 'no-access') return fixture ?? null;
  return { kind: 'member' as const, dashboard: { ...fixture.dashboard, now: Date.now() } };
}
