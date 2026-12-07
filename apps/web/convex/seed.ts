import { internalMutation } from './_generated/server';
import { v } from 'convex/values';
import type { Id, TableNames } from './_generated/dataModel';
import { countyTime } from '@love/shared';

// A county wall-clock time ("2026-10-24", "09:00") as a timestamp, with daylight saving time
// handled (a fixed -05:00 offset put October events an hour late).
const at = countyTime;

function pick<T>(ids: T[], index: number, what: string): T {
  const id = ids[index];
  if (id === undefined) {
    throw new Error(`The seed data refers to ${what} #${index}, which does not exist.`);
  }
  return id;
}

const USERS = [
  {
    name: 'Avery Example',
    causes: ['food_hunger', 'seniors'],
    skills: ['cooking', 'driving'],
    freeTimes: ['weekends'],
    distance: '15' as const,
  },
  {
    name: 'Blake Sample',
    causes: ['animals'],
    skills: ['happy_to_help'],
    freeTimes: ['weekday_evenings', 'weekends'],
    distance: 'anywhere' as const,
  },
  {
    name: 'Casey Example',
    causes: ['animals', 'outdoors'],
    skills: ['photography'],
    freeTimes: ['weekends'],
    distance: '5' as const,
  },
  {
    name: 'Devon Sample',
    causes: ['seniors'],
    skills: ['teaching', 'office_computer'],
    freeTimes: ['weekday_mornings'],
    distance: '15' as const,
  },
  {
    name: 'Emery Example',
    causes: ['seniors', 'community_events'],
    skills: ['music_arts'],
    freeTimes: ['weekday_afternoons'],
    distance: 'anywhere' as const,
  },
  {
    name: 'Finley Sample',
    causes: ['food_hunger'],
    skills: ['cooking'],
    freeTimes: ['weekday_mornings', 'weekends'],
    distance: '15' as const,
  },
  {
    name: 'Gray Example',
    causes: ['outdoors', 'housing_repair'],
    skills: ['building_repair', 'setup_lifting'],
    freeTimes: ['weekends'],
    distance: 'anywhere' as const,
  },
  {
    name: 'Harper Sample',
    causes: ['kids_education', 'outdoors'],
    skills: ['gardening', 'driving'],
    freeTimes: ['weekday_evenings'],
    distance: '5' as const,
  },
  {
    name: 'Indigo Example',
    causes: ['community_events'],
    skills: ['spanish', 'happy_to_help'],
    freeTimes: ['weekends'],
    distance: '15' as const,
  },
  { name: 'Jules Sample', causes: [], skills: [], freeTimes: [], distance: undefined },
];

const TOWNS = {
  'Blue Ridge': { zip: '30513', lat: 34.864, lng: -84.3241 },
  McCaysville: { zip: '30555', lat: 34.9862, lng: -84.3713 },
  Morganton: { zip: '30560', lat: 34.8773, lng: -84.2461 },
  'Mineral Bluff': { zip: '30559', lat: 34.9137, lng: -84.2774 },
  Epworth: { zip: '30541', lat: 34.9473, lng: -84.4441 },
};
type Town = keyof typeof TOWNS;

const NONPROFITS: {
  ein: string;
  slug: string;
  name: string;
  street: string;
  town: Town;
  description: string;
}[] = [
  {
    ein: '000000101',
    slug: 'blue-ridge-example-food-pantry',
    name: 'Blue Ridge Example Food Pantry',
    street: '100 Example Street',
    town: 'Blue Ridge',
    description: 'A made-up food pantry that hands out groceries every week.',
  },
  {
    ein: '000000102',
    slug: 'mccaysville-sample-animal-rescue',
    name: 'McCaysville Sample Animal Rescue',
    street: '200 Sample Road',
    town: 'McCaysville',
    description: 'A made-up shelter that finds homes for dogs and cats.',
  },
  {
    ein: '000000103',
    slug: 'morganton-example-seniors-network',
    name: 'Morganton Example Seniors Network',
    street: '300 Example Avenue',
    town: 'Morganton',
    description: 'A made-up group that keeps older neighbors company and connected.',
  },
  {
    ein: '000000104',
    slug: 'mineral-bluff-sample-trail-club',
    name: 'Mineral Bluff Sample Trail Club',
    street: '400 Sample Lane',
    town: 'Mineral Bluff',
    description: 'A made-up club that builds and cleans local trails.',
  },
];

const MEMBERSHIPS: [number, number, 'owner' | 'member'][] = [
  [0, 0, 'owner'],
  [1, 0, 'member'],
  [2, 1, 'owner'],
  [3, 1, 'member'],
  [4, 2, 'owner'],
  [6, 3, 'owner'],
  [7, 3, 'member'],
];
const FOLLOWS: [number, number][] = [
  [5, 0],
  [5, 1],
  [8, 1],
  [9, 3],
  [1, 2],
  [3, 0],
];

type SeedSignup = { user: number; sharePhone: boolean; notes?: string };
type SeedShift = { date: string; start: string; end: string; spots: number; signups: SeedSignup[] };
type SeedRole = {
  name: string;
  description: string;
  skills: string[];
  timeNeeded: number;
  shifts: SeedShift[];
};
type SeedEvent = {
  slug: string;
  nonprofit: number;
  name: string;
  description: string;
  street: string;
  town: Town;
  causes: string[];
  coordinator?: { name: string; phone?: string; email?: string };
  savedBy: number[];
  roles: SeedRole[];
};

const EVENTS: SeedEvent[] = [
  // past ones
  {
    slug: 'fall-pantry-sort',
    nonprofit: 0,
    name: 'Fall pantry sort',
    description: 'Sort the fall food drive donations before they go on the shelves.',
    street: '100 Example Street',
    town: 'Blue Ridge',
    causes: ['food_hunger'],
    savedBy: [0, 1, 2],
    roles: [
      {
        name: 'Sorter',
        description: 'Check dates and sort donated food into bins. You can sit for most of it.',
        skills: ['setup_lifting', 'happy_to_help'],
        timeNeeded: 180,
        shifts: [
          {
            date: '2026-10-24',
            start: '09:00',
            end: '12:00',
            spots: 4,
            signups: [
              { user: 0, sharePhone: true },
              { user: 1, sharePhone: false },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'october-dog-walk',
    nonprofit: 1,
    name: 'Shelter dog walk',
    description: 'Take the shelter dogs out for a walk around town.',
    street: '200 Sample Road',
    town: 'McCaysville',
    causes: ['animals'],
    savedBy: [3],
    roles: [
      {
        name: 'Dog walker',
        description:
          'Walk the dogs on leash along a flat loop. Staff will match you with a calm dog.',
        skills: ['happy_to_help'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2026-11-07',
            start: '10:00',
            end: '12:00',
            spots: 6,
            signups: [{ user: 2, sharePhone: true }],
          },
        ],
      },
    ],
  },
  {
    slug: 'senior-tech-help-november',
    nonprofit: 2,
    name: 'Phone and tablet help',
    description: 'Help older neighbors with their phones and tablets.',
    street: '300 Example Avenue',
    town: 'Morganton',
    causes: ['seniors'],
    savedBy: [],
    roles: [
      {
        name: 'Tech helper',
        description:
          'Sit with one person at a time and help with texting, photos, and video calls.',
        skills: ['office_computer', 'teaching'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2026-11-14',
            start: '13:00',
            end: '15:00',
            spots: 3,
            signups: [{ user: 4, sharePhone: false }],
          },
        ],
      },
    ],
  },

  // future examples
  {
    slug: 'thanksgiving-meal-prep',
    nonprofit: 0,
    name: 'Thanksgiving meal prep',
    description: 'Cook and deliver Thanksgiving meals for families and older neighbors.',
    street: '100 Example Street',
    town: 'Blue Ridge',
    causes: ['food_hunger', 'seniors'],
    coordinator: { name: 'Sam Sample', phone: '(706) 555-0150', email: 'pantry@example.org' },
    savedBy: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    roles: [
      {
        name: 'Cook',
        description: 'Work in the kitchen with our lead cook. Aprons and gloves provided.',
        skills: ['cooking'],
        timeNeeded: 180,
        shifts: [
          {
            date: '2026-11-24',
            start: '08:00',
            end: '11:00',
            spots: 3,
            signups: [
              { user: 0, sharePhone: true },
              { user: 2, sharePhone: true },
              { user: 5, sharePhone: false, notes: 'I can bring my own roasting pan.' },
            ],
          },
          {
            date: '2026-11-24',
            start: '11:00',
            end: '14:00',
            spots: 3,
            signups: [{ user: 6, sharePhone: true }],
          },
        ],
      },
      {
        name: 'Delivery driver',
        description: 'Use your own car to deliver packed meals. We give you a route and a map.',
        skills: ['driving'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2026-11-24',
            start: '14:00',
            end: '16:00',
            spots: 2,
            signups: [{ user: 7, sharePhone: true }],
          },
        ],
      },
    ],
  },
  {
    slug: 'shelter-kennel-cleanup',
    nonprofit: 1,
    name: 'Kennel cleanup',
    description: 'Deep-clean the kennels before winter.',
    street: '200 Sample Road',
    town: 'McCaysville',
    causes: ['animals'],
    savedBy: [1, 4],
    roles: [
      {
        name: 'Kennel cleaner',
        description: 'Hose down kennels, scrub floors, and run the washing machines.',
        skills: ['happy_to_help', 'setup_lifting'],
        timeNeeded: 180,
        shifts: [
          {
            date: '2026-11-22',
            start: '09:00',
            end: '12:00',
            spots: 2,
            signups: [
              { user: 3, sharePhone: true },
              { user: 8, sharePhone: false },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'creekside-trail-cleanup',
    nonprofit: 3,
    name: 'Creekside trail cleanup',
    description: 'Pick up litter along the creekside trail.',
    street: '400 Sample Lane',
    town: 'Mineral Bluff',
    causes: ['outdoors'],
    savedBy: [2, 9],
    roles: [
      {
        name: 'Litter crew',
        description: 'Grabbers, gloves, and bags provided. The trail is mostly flat.',
        skills: ['happy_to_help', 'setup_lifting'],
        timeNeeded: 240,
        shifts: [
          {
            date: '2026-11-27',
            start: '09:00',
            end: '13:00',
            spots: 8,
            signups: [{ user: 9, sharePhone: false }],
          },
        ],
      },
      {
        name: 'Photographer',
        description: 'Photograph the trail before and after for our newsletter.',
        skills: ['photography'],
        timeNeeded: 120,
        shifts: [{ date: '2026-11-27', start: '10:00', end: '12:00', spots: 1, signups: [] }],
      },
    ],
  },

  // more future data
  {
    slug: 'winter-coat-drive',
    nonprofit: 0,
    name: 'Winter coat drive',
    description: 'Collect and hand out warm coats for the winter.',
    street: '100 Example Street',
    town: 'Blue Ridge',
    causes: ['community_events'],
    savedBy: [7],
    roles: [
      {
        name: 'Greeter',
        description: 'Greet people at the door and walk them to the right size rack.',
        skills: ['spanish', 'happy_to_help'],
        timeNeeded: 120,
        shifts: [
          { date: '2026-12-05', start: '10:00', end: '12:00', spots: 2, signups: [] },
          { date: '2026-12-05', start: '12:00', end: '14:00', spots: 2, signups: [] },
        ],
      },
      {
        name: 'Coat sorter',
        description: 'Sort and hang donated coats. Stay as long as you like.',
        skills: ['setup_lifting'],
        timeNeeded: 240,
        shifts: [
          {
            date: '2026-12-05',
            start: '10:00',
            end: '14:00',
            spots: 4,
            signups: [{ user: 8, sharePhone: true }],
          },
        ],
      },
    ],
  },
  {
    slug: 'holiday-gift-wrap',
    nonprofit: 2,
    name: 'Holiday gift wrapping',
    description: 'Wrap and deliver holiday gifts for older neighbors.',
    street: '300 Example Avenue',
    town: 'Morganton',
    causes: ['seniors', 'community_events'],
    savedBy: [5, 6],
    roles: [
      {
        name: 'Gift wrapper',
        description: 'Wrap gifts at a table and add a handwritten card.',
        skills: ['music_arts', 'happy_to_help'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2026-12-12',
            start: '10:00',
            end: '12:00',
            spots: 5,
            signups: [{ user: 1, sharePhone: true }],
          },
          { date: '2026-12-12', start: '13:00', end: '15:00', spots: 5, signups: [] },
        ],
      },
      {
        name: 'Gift driver',
        description: 'Drive wrapped gifts to homes in and around Morganton.',
        skills: ['driving'],
        timeNeeded: 180,
        shifts: [
          {
            date: '2026-12-12',
            start: '15:00',
            end: '18:00',
            spots: 2,
            signups: [{ user: 5, sharePhone: true }],
          },
        ],
      },
    ],
  },
  {
    slug: 'january-adoption-day',
    nonprofit: 1,
    name: 'Adoption day',
    description: 'Help dogs and cats meet their new families.',
    street: '200 Sample Road',
    town: 'McCaysville',
    causes: ['animals', 'community_events'],
    coordinator: { name: 'Robin Sample', email: 'rescue@example.org' },
    savedBy: [0, 3, 6, 8],
    roles: [
      {
        name: 'Adoption helper',
        description: 'Help visitors meet the animals and fill out forms.',
        skills: ['happy_to_help'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2027-01-09',
            start: '11:00',
            end: '13:00',
            spots: 4,
            signups: [{ user: 0, sharePhone: true }],
          },
          { date: '2027-01-09', start: '13:00', end: '15:00', spots: 4, signups: [] },
        ],
      },
      {
        name: 'Photographer',
        description: 'Take photos of each animal with its new family.',
        skills: ['photography'],
        timeNeeded: 240,
        shifts: [
          {
            date: '2027-01-09',
            start: '11:00',
            end: '15:00',
            spots: 1,
            signups: [{ user: 2, sharePhone: false }],
          },
        ],
      },
    ],
  },
  {
    slug: 'senior-lunch-buddies',
    nonprofit: 2,
    name: 'Lunch buddies',
    description: 'Share a meal and a conversation with older neighbors.',
    street: '300 Example Avenue',
    town: 'Morganton',
    causes: ['seniors', 'food_hunger'],
    savedBy: [4],
    roles: [
      {
        name: 'Lunch buddy',
        description: 'Sit at a table, share lunch, and keep people company.',
        skills: ['happy_to_help'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2027-01-20',
            start: '11:30',
            end: '13:30',
            spots: 6,
            signups: [{ user: 3, sharePhone: true }],
          },
        ],
      },
      {
        name: 'Kitchen helper',
        description: 'Set tables, serve food, and clean up afterward.',
        skills: ['cooking', 'first_aid'],
        timeNeeded: 150,
        shifts: [{ date: '2027-01-20', start: '10:30', end: '13:00', spots: 2, signups: [] }],
      },
    ],
  },
  {
    slug: 'trail-bridge-repair',
    nonprofit: 3,
    name: 'Trail bridge repair',
    description: 'Replace boards on a small footbridge.',
    street: '400 Sample Lane',
    town: 'Mineral Bluff',
    causes: ['outdoors', 'housing_repair'],
    savedBy: [1, 9],
    roles: [
      {
        name: 'Builder',
        description:
          'Work with our crew lead to measure, cut, and screw in new boards. Tools provided.',
        skills: ['building_repair', 'setup_lifting'],
        timeNeeded: 360,
        shifts: [
          {
            date: '2027-02-06',
            start: '08:00',
            end: '14:00',
            spots: 5,
            signups: [
              { user: 6, sharePhone: true },
              { user: 9, sharePhone: false },
            ],
          },
        ],
      },
      {
        name: 'Lunch crew',
        description: 'Pick up sandwiches in town and bring them to the trailhead.',
        skills: ['cooking', 'driving'],
        timeNeeded: 120,
        shifts: [{ date: '2027-02-06', start: '11:00', end: '13:00', spots: 2, signups: [] }],
      },
    ],
  },
  {
    slug: 'garden-planning-night',
    nonprofit: 3,
    name: 'Community garden planning night',
    description: 'Plan this spring’s community garden with local families.',
    street: '500 Example Court',
    town: 'Epworth',
    causes: ['outdoors', 'kids_education'],
    savedBy: [],
    roles: [
      {
        name: 'Garden planner',
        description: 'Share gardening tips and help families plan their plots.',
        skills: ['gardening'],
        timeNeeded: 120,
        shifts: [
          {
            date: '2027-02-18',
            start: '18:00',
            end: '20:00',
            spots: 10,
            signups: [{ user: 7, sharePhone: true }],
          },
        ],
      },
      {
        name: 'Note taker',
        description: 'Take notes on a laptop and email them out afterward.',
        skills: ['office_computer'],
        timeNeeded: 120,
        shifts: [{ date: '2027-02-18', start: '18:00', end: '20:00', spots: 1, signups: [] }],
      },
    ],
  },
];

export const run = internalMutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const existing = await ctx.db.query('nonprofits').first();
    if (existing !== null) {
      throw new Error('The database already has nonprofits. Run seed:clear first.');
    }

    const userIds: Id<'users'>[] = [];
    for (const [i, user] of USERS.entries()) {
      const number = String(i + 1).padStart(2, '0');
      const answeredOnboarding = user.distance !== undefined;
      const town = i % 2 === 0 ? TOWNS['Blue Ridge'] : null; // half the users gave an address
      const userId = await ctx.db.insert('users', {
        name: user.name,
        email: `volunteer${number}@example.org`,
        phone: `(706) 555-01${number}`, // 555-0100 to 555-0199 are reserved for fiction
        isOver13: true,
        onboarded: true,
        ...(answeredOnboarding && {
          causes: user.causes,
          skills: user.skills,
          freeTimes: user.freeTimes,
          distance: user.distance,
        }),
        ...(town && {
          address: `${i + 1}0 Example Way, Blue Ridge, GA`,
          lat: town.lat,
          lng: town.lng,
        }),
      });
      userIds.push(userId);
    }

    const nonprofitIds: Id<'nonprofits'>[] = [];
    for (const nonprofit of NONPROFITS) {
      const town = TOWNS[nonprofit.town];
      const nonprofitId = await ctx.db.insert('nonprofits', {
        ein: nonprofit.ein,
        slug: nonprofit.slug,
        name: nonprofit.name,
        street: nonprofit.street,
        city: nonprofit.town,
        state: 'GA',
        zip: town.zip,
        lat: town.lat,
        lng: town.lng,
        description: nonprofit.description,
        email: `${nonprofit.slug}@example.org`,
      });
      nonprofitIds.push(nonprofitId);
    }

    for (const [user, nonprofit, role] of MEMBERSHIPS) {
      await ctx.db.insert('memberships', {
        userId: pick(userIds, user, 'user'),
        nonprofitId: pick(nonprofitIds, nonprofit, 'nonprofit'),
        role,
      });
    }
    await ctx.db.insert('invites', {
      nonprofitId: pick(nonprofitIds, 0, 'nonprofit'),
      token: 'seed-invite-food-pantry',
      createdBy: pick(userIds, 0, 'user'),
    });
    await ctx.db.insert('invites', {
      nonprofitId: pick(nonprofitIds, 3, 'nonprofit'),
      token: 'seed-invite-trail-club',
      createdBy: pick(userIds, 6, 'user'),
    });
    for (const [user, nonprofit] of FOLLOWS) {
      await ctx.db.insert('follows', {
        userId: pick(userIds, user, 'user'),
        nonprofitId: pick(nonprofitIds, nonprofit, 'nonprofit'),
      });
    }

    const eventIds = new Map<string, Id<'events'>>();
    for (const event of EVENTS) {
      const shifts = event.roles.flatMap((role) => role.shifts);
      const startTime = Math.min(...shifts.map((s) => at(s.date, s.start)));
      const endTime = Math.max(...shifts.map((s) => at(s.date, s.end)));
      const town = TOWNS[event.town];

      const eventId = await ctx.db.insert('events', {
        nonprofitId: pick(nonprofitIds, event.nonprofit, 'nonprofit'),
        slug: event.slug,
        name: event.name,
        description: event.description,
        address: `${event.street}, ${event.town}, GA ${town.zip}`,
        town: event.town,
        lat: town.lat,
        lng: town.lng,
        causes: event.causes,
        ...(event.coordinator && { coordinator: event.coordinator }),
        startTime,
        endTime,
        saveCount: event.savedBy.length,
      });
      eventIds.set(event.slug, eventId);

      for (const role of event.roles) {
        const roleId = await ctx.db.insert('roles', {
          eventId,
          name: role.name,
          description: role.description,
          skills: role.skills,
          timeNeeded: role.timeNeeded,
        });

        for (const shift of role.shifts) {
          const shiftId = await ctx.db.insert('shifts', {
            roleId,
            eventId,
            start: at(shift.date, shift.start),
            end: at(shift.date, shift.end),
            spots: shift.spots,
            taken: shift.signups.length, // matches the sign-ups inserted below
          });

          for (const signup of shift.signups) {
            await ctx.db.insert('signups', {
              userId: pick(userIds, signup.user, 'user'),
              eventId,
              shiftId,
              sharePhone: signup.sharePhone,
              ...(signup.notes && { notes: signup.notes }),
            });
          }
        }
      }

      for (const user of event.savedBy) {
        await ctx.db.insert('saves', { userId: pick(userIds, user, 'user'), eventId });
      }
    }

    await ctx.db.insert('notifications', {
      userId: pick(userIds, 5, 'user'),
      type: 'event_changed',
      message: 'Blue Ridge Example Food Pantry changed Thanksgiving meal prep.',
      eventId: eventIds.get('thanksgiving-meal-prep'),
      read: false,
    });
    await ctx.db.insert('notifications', {
      userId: pick(userIds, 0, 'user'),
      type: 'volunteer_cancelled',
      message: 'Casey Example cancelled their sign-up for Winter coat drive.',
      eventId: eventIds.get('winter-coat-drive'),
      read: false,
    });
    await ctx.db.insert('notifications', {
      userId: pick(userIds, 8, 'user'),
      type: 'event_cancelled',
      message: 'Mineral Bluff Sample Trail Club cancelled Moonlight hike.', // event already deleted: no eventId
      read: true,
    });

    return null;
  },
});

const TABLES: TableNames[] = [
  'notifications',
  'saves',
  'signups',
  'shifts',
  'roles',
  'events',
  'follows',
  'invites',
  'memberships',
  'nonprofits',
  'users',
];

export const clear = internalMutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    let deleted = 0;
    for (const table of TABLES) {
      for await (const doc of ctx.db.query(table)) {
        await ctx.db.delete(table, doc._id);
        deleted += 1;
      }
    }
    return deleted;
  },
});
