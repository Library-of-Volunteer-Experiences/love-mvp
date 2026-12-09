# LOVE: MVP issues (5 weeks)

The full list of work for the MVP, one week at a time. Each issue below is written so it can be
copied straight into GitHub: the heading is the issue title, and everything under it is the issue
body.

**How it works**

- One issue is one person's work for one week.
- If an issue says "Start after …", those issues must be **merged** first.
- The event page (`/events/[event]`) isn't listed. Apurva is building it.

**Rules for every issue**

- Branch from the latest `main`: `git switch main && git pull && git switch -c <branch>`.
- Before opening the PR, run `npm run lint`, `npx turbo run type-check --concurrency=1`, and
  `npm run build:web`.
- Put `Closes #<issue number>` in the PR description.
- Every Convex function has an `args` validator and gets the caller on the server. Never accept a
  user ID as an argument. See `docs/product/plan.md` §4.
- Many component files already exist as empty stubs. Fill those in rather than creating new ones.

---

## Changes since the product docs were written

Where this section disagrees with `docs/product/`, **this section is correct**.

| Topic                 | Current decision                                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Scope                 | Full MVP in 5 weeks.                                                                                                                           |
| Default page          | Logged-in users who open `/` go to **`/feed`**. Logged-out users see the landing page.                                                         |
| `/homepage`           | Renamed to **`/feed`**.                                                                                                                        |
| Home page             | New page, **`/home`**: the user's sign-ups, their nonprofits, the nonprofits they follow, and their saved events.                              |
| `/my-signups`         | Removed. It is now a section of `/home`.                                                                                                       |
| `/following`          | Removed. It is now a section of `/home`.                                                                                                       |
| Saved events          | Saved events are the events a user has **loved** (the heart button). There is no separate bookmark.                                            |
| Search and filters    | Clicking the search bar opens a **Filter & Sort panel** from the right. There is no permanent sidebar and no `/search` page.                   |
| Age                   | Sign-up requires **"I am 13 or older"**. It replaces the 18+ checkbox. Every event is open to everyone on LOVE; there are no 18+ events.       |
| Sign-up form          | The "I want to volunteer as" dropdown is removed. There is one account type.                                                                   |
| `/sign_up`, `/log_in` | These routes keep their current names.                                                                                                         |
| Role skills           | Each role has one list of **skills** from the shared `SKILLS` list. (Required and desired skills were merged.)                                 |
| Role fields           | A role has a name, description, skills, and **time needed** (`timeNeeded`). There is no separate summary; the role card shows the description. |
| Time needed           | **Required.** How long volunteers in that role are expected to stay. Entered as hours and minutes, stored as **minutes** (2h 30m = 150).       |
| Missing skills        | A role's skills are only shown to volunteers. Missing one never blocks signing up.                                                             |
| Popular bonus         | Removed. The number of loves on an event does not change its place in the feed.                                                                |
| Travel distance       | Stored as `'5'`, `'15'`, or `'anywhere'`, the same values as `DISTANCE_OPTIONS`.                                                               |
| Members and owners    | Stored in the `memberships` table. Every member can manage events. Only the owner manages members or deletes the nonprofit.                    |

## Still undecided

Each issue uses the default in this table unless the team decides otherwise.

| Question                                                 | Default                                                     |
| -------------------------------------------------------- | ----------------------------------------------------------- |
| Does Fannin County approve volunteers aged 13–17?        | Assumed yes. **Confirm with the client before launch.**     |
| Ask about task comfort (sitting, lifting, and so on)?    | Not in the MVP                                              |
| Times for morning / afternoon / evening                  | 6am–12pm, 12–5pm, 5–10pm. Weekends are all of Sat and Sun.  |
| Size of the "soon" bonus                                 | +1 if within 7 days.                                        |
| Removing a role or shift that has sign-ups               | Blocked, with a message. Changing times is allowed.         |
| Can members sign up for their own nonprofit's events?    | Yes                                                         |
| Can a volunteer sign up for events at overlapping times? | Yes, with a warning                                         |
| Forgot-password note                                     | "Contact the LOVE team at <team email>." Team email needed. |
| What logged-out preview cards show                       | Town only: no street address and no ZIP                     |
| Account deletion                                         | Not in the MVP                                              |

---

## Week 1

### Convex schema

Create the Convex schema: finish `apps/web/convex/schema.ts` and merge it with its regenerated
`convex/_generated` files. Owner: Apurva (already created as #34).

**Acceptance criteria**

- [ ] `npx convex dev` accepts the schema
- [ ] Every table shows in the dashboard
- [ ] Build passes

---

### Move the feed to /feed and add the /home page shell

Rename `app/homepage` to `app/feed`, and create `app/home/page.tsx` with four empty headed sections:
My sign-ups, My nonprofits, Following, Saved events. Delete `app/my-signups`, `app/following`, and
`app/search`. Replace every `/homepage` link with `/feed` (in `global/app-navbar.tsx`,
`global/navbar.tsx`, `app/nonprofits/[nonprofit]/page.tsx`, and `onboarding/onboarding-flow.tsx`).
The navbar links become **Feed** and **Home**.

**Acceptance criteria**

- [ ] `/feed` shows the current feed
- [ ] `/home` shows the four section headings
- [ ] `/homepage`, `/my-signups`, `/following`, and `/search` show the not-found page
- [ ] No `/homepage` link is left in the code

---

### Clean up the sign-up and log-in forms

In `app/sign_up/page.tsx`, remove the "I want to volunteer as" dropdown and add a required **"I am
13 or older"** checkbox. Show errors next to each field: empty name, invalid email, password under
12 characters, and "You must be 13 or older to use LOVE." In `app/log_in/page.tsx`, add a short
"Forgot your password?" note. No backend work: the forms still don't create accounts.

**Acceptance criteria**

- [ ] The dropdown is gone
- [ ] The form can't continue while the 13+ box is unticked
- [ ] Each error appears under/above to the field it belongs to
- [ ] The log-in page shows the forgot-password note
- [ ] Both forms work with only a keyboard, and every field has a label

---

### Shared UI: footer, confirm dialog, empty state

Fill in three stub components used across the app:

- `global/footer.tsx`: "Built for Fannin County", a contact link, and the current year. Add it to
  `app/layout.tsx`.
- `global/confirm-dialog.tsx`: props `title`, `message`, `confirmLabel`, `onConfirm`, `destructive?`.
- `global/empty-state.tsx`: props `title`, `message`, and optional `action`.

Add a temporary demo at `/playground/shared-ui`.

**Acceptance criteria**

- [ ] The footer shows on every page
- [ ] The confirm button is red when `destructive` is true
- [ ] The dialog closes with Escape and returns focus to the button that opened it
- [ ] The PR includes screenshots of all three

---

### EIN lookup action

In `convex/nonprofits.ts`, add a `lookupEin` action with `args: { ein: v.string() }`. It strips
non-digits, requires exactly 9 digits, and fetches
`https://projects.propublica.org/nonprofits/api/v2/organizations/<ein>.json`. It returns
`{ status: 'not_found' }`, `{ status: 'not_501c3', name }`, or
`{ status: 'ok', ein, name, street, city, state, zip }`. Use the response's 501(c) subsection code (3
means 501(c)(3)), and name that field in a code comment.

**Acceptance criteria**

- [ ] A known 501(c)(3) EIN returns `ok` when run from the Convex dashboard
- [ ] A random 9-digit number returns `not_found`
- [ ] Fewer than 9 digits is rejected
- [ ] The PR lists the EINs you tested

---

### Address to coordinates action

Distance filtering needs latitude and longitude. In `convex/geocode.ts`, add a `geocodeAddress`
action that calls the free US Census "onelineaddress" geocoder (benchmark `Public_AR_Current`, JSON
format) and returns `{ lat, lng }`, or `null` if there's no match. In `convex/lib/distance.ts`,
export `milesBetween(a, b)` using the haversine formula.

**Acceptance criteria**

- [ ] A real Blue Ridge, GA address returns coordinates
- [ ] A nonsense address returns `null`
- [ ] `milesBetween` has a comment with one worked example

---

### Sign-up popup UI (fake data)

Build `events/signup-dialog.tsx` with the shadcn `Dialog`. It has shift choice as radio buttons
(full shifts disabled and labelled "Full"), an optional "Anything the organizers should know?" text
box, a "Share my phone number with this nonprofit" checkbox, and a **Confirm sign-up** button. Props:
`roleName`, `shifts: { id, start, end, spotsLeft }[]`, and `onConfirm({ shiftId, notes, sharePhone })`.
Add a temporary demo at `/playground/signup-dialog`.

**Acceptance criteria**

- [ ] Full shifts can't be picked
- [ ] `onConfirm` logs the chosen shift, notes, and phone choice
- [ ] It works with only a keyboard, and every field has a label
- [ ] The PR includes a screenshot

---

### Event form UI: roles and shifts (fake data)

Build the form nonprofits use to create and edit events. `events/event-form.tsx` has name,
description, address, town, cause tags, a cover photo (local preview only), and an optional
coordinator (name, phone, email). `events/role-editor.tsx` adds and removes roles; each role has a
name, description, **skills**, and **time needed** (hours and minutes boxes, saved as total minutes).
`events/shift-editor.tsx`, inside
each role, adds shifts with date, start, end, and spots. `EventForm` takes `initialValues?` and
`onSubmit(values)`. Show it on `app/nonprofits/[nonprofit]/events/new/page.tsx`.

**Acceptance criteria**

- [ ] `onSubmit` logs one object holding the event, its roles, and their shifts
- [ ] Time needed is entered as hours and minutes and logged as total minutes
- [ ] Validation: at least 1 role, at least 1 shift per role, end after start, spots at least 1
- [ ] Validation messages appear next to the right fields

---

## Week 2

### Seed script

In `convex/seed.ts`, add an `internalMutation` called `run` that fills the database with fake data:
4 nonprofits (obviously fake names, real Fannin County towns), 12 events with unique slugs (a mix of
past, soon, and full), 1–3 roles per event with skills and time needed, and 1–3 shifts per role.
Add a `clear` `internalMutation` that deletes the seeded documents. Start after the schema is merged.

**Acceptance criteria**

- [ ] `npx convex run seed:run` fills every table in the dashboard
- [ ] Some shifts have `taken === spots`, so they're full
- [ ] `npx convex run seed:clear` empties it again
- [ ] No real people's names or phone numbers are used

---

### Accounts part 1: email and password sign-up

Install and configure `@convex-dev/auth` with the **Password** provider. In `schema.ts`, add
`...authTables` before `users`, then compare our `users` table with `authTables.users` in
`node_modules/@convex-dev/auth` and add any index we're missing. Swap `ConvexProvider` for the
auth-aware provider in `app/providers.tsx` and connect both forms. Save the first and last name
together in `name`, and save `phone`. The provider's `profile` function must refuse sign-up unless
the 13+ box was ticked, then store `isOver13: true`. Add `convex/users.ts` with a `me` query. Start
after the schema and the form cleanup are merged.

**Acceptance criteria**

- [ ] You can create an account, log out, and log back in
- [ ] The new user shows in the dashboard with `isOver13: true`
- [ ] A sign-up request without the 13+ value is refused by the server
- [ ] Passwords under 12 characters are refused by the server
- [ ] A wrong password shows "That email and password don't match."

---

### Filter & Sort panel UI (fake data)

Clicking the search bar on `/feed` opens a panel from the right. Run `npx shadcn@latest add sheet`
from `apps/web`, then build `feed/filter-panel.tsx` with: search text at the top; **Sort** (For you,
Soonest, Most loved, Newest); collapsible filter sections (Causes, Skills, Distance, Date, Time of
day, Town); and **Clear filters** and **See N events** buttons at the bottom. It's controlled by
`value` and `onChange(value)` props. Active filters show as removable chips above the feed. For now
it filters the fake events in the browser. Coordinate the look with the design owner. Start after
the /feed move is merged.

**Acceptance criteria**

- [ ] Each filter and sort changes the fake list
- [ ] The number on **See N events** is correct
- [ ] Clear filters resets everything
- [ ] Escape closes the panel and returns focus to the search bar
- [ ] It fits a 375px-wide screen

---

### /home page UI (fake data)

Fill in the four sections of `app/home/page.tsx` with fake data. **My sign-ups** uses
`account/my-signup-item.tsx` (event, nonprofit, role, shift time, address, and a Cancel button that
opens `ConfirmDialog`), with past sign-ups greyed out below. **My nonprofits** uses
`nonprofits/nonprofit-card.tsx` and links to each dashboard. **Following** uses the same card with
`nonprofits/follow-button.tsx`. **Saved events** shows loved events as `EventCard`s. Start after the
/home shell and shared UI are merged.

**Acceptance criteria**

- [ ] Cancelling a sign-up (after confirming) removes it
- [ ] Unfollowing removes the nonprofit
- [ ] Each section has its own empty state, and each can be shown

---

### "Add a nonprofit" page UI (fake data)

Build the page behind the **+** button. `nonprofits/ein-check.tsx` has an EIN box with format help, a
**Check** button, and four result states: not found, not a 501(c)(3), already on LOVE, and "Is this
your nonprofit?" with the name and address. `nonprofits/nonprofit-details-form.tsx` has description,
phone, email, and website, and `nonprofits/logo-upload.tsx` previews the logo locally. Put them on
`app/nonprofits/new/page.tsx` with a fake `checkEin()`.

**Acceptance criteria**

- [ ] All four result states can be reached by typing different EINs
- [ ] An empty description shows an inline error
- [ ] An invalid email shows an inline error
- [ ] The PR includes screenshots of each state

---

### Notification bell UI (fake data)

Build `notifications/notification-bell.tsx` (a bell with an unread count and a dropdown of recent
notifications) and `notifications/notification-item.tsx` (icon by type, message, "2h ago", and an
unread style). Add the bell to `global/app-navbar.tsx`, with a **See all** link to `/notifications`.

**Acceptance criteria**

- [ ] The badge clears after opening the dropdown
- [ ] Each item links to its event
- [ ] It works with only a keyboard

---

### Nonprofit dashboard UI (fake data)

Build `app/nonprofits/[nonprofit]/manage/page.tsx`. `nonprofits/dashboard-event-list.tsx` shows each
event with date, "12 of 20 spots filled", love count, and **Edit**, **See sign-ups**, and **Delete**
buttons, upcoming first. Add a **+ New event** button, `nonprofits/members-list.tsx` with the owner
marked, `nonprofits/invite-link-box.tsx` with a **Copy invite link** button, and Remove, Leave, and
Delete nonprofit buttons shown according to an `isOwner` prop. Start after shared UI is merged.

**Acceptance criteria**

- [ ] Edit, See sign-ups, and + New event link to the right routes
- [ ] Delete opens a confirmation
- [ ] Owner-only buttons disappear when `isOwner` is false

---

## Week 3

### Accounts part 2: protected pages, redirects, profile menu

Add `convex/lib/auth.ts` with `requireUser(ctx)`, `requireMember(ctx, nonprofitId)`, and
`requireOwner(ctx, nonprofitId)`; every later backend issue uses them. Logged-in users who open `/`
go to `/feed`. Logged-out users are sent to `/log_in` from `/feed`, `/home`, `/onboarding`,
`/settings`, `/notifications`, `/nonprofits/new`, and every manage, edit, and sign-ups page. New
users go to `/onboarding` after sign-up. Build `global/profile-menu.tsx` with the user's name, their
nonprofits, Settings, and Log out. Start after Accounts part 1 is merged.

**Acceptance criteria**

- [ ] Logged out, `/feed` redirects to `/log_in`
- [ ] Logged in, `/` lands on `/feed`
- [ ] The profile menu logs you out
- [ ] Each helper throws a clear error when the check fails

---

### Google sign-in and the age step

Add the Google provider and a **Continue with Google** button on both forms. Google doesn't tell us
a user's age, so a new Google user without `isOver13` must pass a required **"I am 13 or older"**
step before onboarding. Add a `users.confirmOver13` mutation that updates only the caller. Start
after Accounts part 1 is merged.

**Acceptance criteria**

- [ ] A new Google account must pass the age step before reaching onboarding or `/feed`
- [ ] An existing account goes straight in
- [ ] The PR explains how to set the Google keys for a dev deployment

---

### Upcoming events query and the feed

In `convex/events.ts`, add a `listUpcoming` query with `args: { now: v.number() }` (queries can't call
`Date.now()`). It uses an index and `.take(50)` and returns `EventCardData[]` (the type in
`events/event-card.tsx`), built from the event, nonprofit, roles, and shifts. `spotsLeft` is the sum
of `spots - taken` across shifts. Replace the fake events in `app/feed/page.tsx` with
`useQuery(api.events.listUpcoming, { now })`. Start after the seed script is merged.

**Acceptance criteria**

- [ ] `/feed` shows the seeded upcoming events
- [ ] Past events don't appear
- [ ] Editing an event's name in the dashboard updates the page without a refresh

---

### Save onboarding answers

In `convex/users.ts`, add a `savePreferences` mutation with args `causes`, `skills`, `freeTimes`,
`distance`, and `address`. It uses `requireUser`, rejects values not in the shared lists, and sets
`onboarded: true`. If an address was given, it schedules the geocode action to store `lat` and
`lng`. Replace the `TODO` in `onboarding/onboarding-flow.tsx`. Users who haven't finished onboarding
are sent back to `/onboarding`. Start after Accounts part 1 and the geocode action are merged.

**Acceptance criteria**

- [ ] Finishing onboarding saves your answers to your user in the dashboard
- [ ] Giving an address also saves coordinates
- [ ] Skipping every step still sets `onboarded: true`
- [ ] You land on `/feed` at the end

---

### Loves: toggle, live count, and Saved events

In `convex/loves.ts`, add `toggle({ eventId })`: `requireUser`, insert or delete in `loves`, and
change the event's `loveCount` by 1 **in the same mutation**. Add `listMine()` for Saved events.
Make `listUpcoming` fill `lovedByMe`. Connect `events/love-button.tsx` and the Saved events section of
`/home`. Start after Accounts part 1, the /home UI, and the feed query are merged.

**Acceptance criteria**

- [ ] Loving an event in one window updates the count in a second window
- [ ] The loved event appears under Saved events on `/home`
- [ ] Unloving removes it and lowers the count

---

### Follows and the Following section

In `convex/follows.ts`, add `toggle({ nonprofitId })`, `isFollowing({ nonprofitId })`, and
`listMine()`. Connect `nonprofits/follow-button.tsx` and the Following section of `/home`. Start
after Accounts part 1 and the /home UI are merged.

**Acceptance criteria**

- [ ] Following a nonprofit shows it on `/home`
- [ ] Unfollowing removes it
- [ ] Following the same nonprofit twice doesn't create two rows

---

### Create a nonprofit and the My nonprofits section

Connect the **+** page. Don't trust the browser to send the IRS name: create the nonprofit through an
action that runs the EIN lookup on the server, then calls an internal mutation. The mutation
re-checks that the EIN isn't already on LOVE, stores the IRS name and address, makes a unique `slug`,
and inserts a `memberships` row with `role: 'owner'` in the same mutation. Add `generateUploadUrl`
for the logo, plus `listMine()` for the My nonprofits section of `/home`. Start after the EIN lookup,
the "Add a nonprofit" UI, the /home UI, and Accounts part 2 are merged.

**Acceptance criteria**

- [ ] A real 501(c)(3) EIN creates a nonprofit and lands you on its dashboard
- [ ] Entering the same EIN again shows "already on LOVE"
- [ ] The uploaded logo shows on the nonprofit
- [ ] The nonprofit appears under My nonprofits on `/home`

---

### Nonprofit public page from Convex

Replace the hard-coded `nonprofitDirectory` in `app/nonprofits/[nonprofit]/page.tsx` with a
`nonprofits.getBySlug` query. Fill in `nonprofits/nonprofit-header.tsx` (logo, name, verified badge,
Follow) and `nonprofits/nonprofit-info.tsx`. Show upcoming events as `EventCard`s, with past events
greyed out below. Members also see **Manage** and **+ New event**. Start after the seed script is
merged.

**Acceptance criteria**

- [ ] Each seeded nonprofit shows its own info and events
- [ ] An unknown slug shows the not-found page
- [ ] The hard-coded phone numbers are gone from the code

---

## Week 4

### Sign up for a shift and cancel (backend)

In `convex/signups.ts`, add `create({ shiftId, notes?, sharePhone })`. It uses `requireUser` and
refuses if the user already signed up for this event, the shift has ended, or `taken >= spots`
("That shift is full"). It inserts the sign-up and adds 1 to `taken` in the same mutation. Add
`cancel({ signupId })` (only the sign-up's owner; deletes it and subtracts 1 from `taken`) and
`listMine({ now })`. Start after the seed script and Accounts part 2 are merged.

**Acceptance criteria**

- [ ] Signing up for a full shift throws "That shift is full"
- [ ] Signing up twice for the same event throws
- [ ] Cancelling frees the spot
- [ ] Another user can't cancel your sign-up

---

### Connect the sign-up popup and My sign-ups

Use `SignupDialog` on the event page to call `signups.create`. Warn if the chosen shift overlaps
another of the user's sign-ups. Show "You're signed up for X" with Cancel using
`events/signed-up-banner.tsx`, and "Sorry, that shift just filled up" if the shift fills while the
popup is open. Connect the My sign-ups section of `/home` to `signups.listMine`. Start after the
sign-up backend, the popup UI, the /home UI, and the event page are merged.

**Acceptance criteria**

- [ ] You can sign up from the event page and see it on `/home`
- [ ] Cancelling from either place makes "spots left" go back up
- [ ] The overlap warning appears when times overlap

---

### Create an event (connected)

In `convex/events.ts`, add `create`. It uses `requireMember` and inserts the event, roles (with
their skills and time needed), and shifts **in one mutation**. `startTime` is the earliest shift
start and `endTime` the latest shift end; `taken` and `loveCount` start at 0. It makes a unique
`slug`, schedules geocoding, and stores the cover photo the same way as the logo. Connect the event
form. Start after the geocode action, the event form UI, and Create a nonprofit are merged.

**Acceptance criteria**

- [ ] A created event appears in the feed and on its nonprofit's page
- [ ] Its roles, skills, and shifts are all saved correctly
- [ ] A non-member is refused

---

### Nonprofit dashboard connected

Add `nonprofits.myDashboard({ nonprofitId, now })` for members only. It returns the nonprofit's
events with filled and total spots and love counts, the member list, and `isOwner`. Connect the
dashboard UI. Non-members see "You don't have access to this page." Start after the dashboard UI and
Create a nonprofit are merged.

**Acceptance criteria**

- [ ] A member sees real numbers
- [ ] A non-member gets no data in the network response
- [ ] Owner-only buttons show only for the owner

---

### Feed scoring part 1

In `convex/feed.ts`, add a `forMe({ now })` query. It removes events that are full, already signed up
for, or beyond the user's distance (only when the user has coordinates and distance isn't
`'anywhere'`). It scores the rest: +3 per matching cause, +2 per matching skill (on any
role), +2 if the user follows the nonprofit, +1 if within distance. It sorts by score, with
the sooner event first on a tie. Switch `/feed` to `feed.forMe`. Start after the feed query,
onboarding, and follows are merged.

**Acceptance criteria**

- [ ] Two test accounts with different onboarding answers see a different order
- [ ] Full and signed-up events don't appear
- [ ] The PR shows both accounts' feeds

---

### Connect the Filter & Sort panel

Pass the panel's sort and filters into `feed.forMe` as optional args and apply them on the server.
Filters remove events first; then the chosen sort orders what's left (For you uses the score, Soonest
uses `startTime`, Most loved uses `loveCount`, Newest uses `_creationTime`). Search text uses the
`search_name` indexes on events and nonprofits, and matching nonprofits appear in a short row above
the events. Start after the panel UI and Feed scoring part 1 are merged.

**Acceptance criteria**

- [ ] Each filter and each sort changes the live results
- [ ] Searching finds events and nonprofits by name
- [ ] **See N events** shows the right number

---

### Settings page

Build `app/settings/page.tsx` with `account/profile-form.tsx`. The profile section edits name, phone,
and address (a new address is geocoded again); email is shown read-only. The interests section reuses
the onboarding pickers for causes, skills, free times, and distance. Add Log out. Add a
`users.updateProfile` mutation that only changes the caller's own document. Start after onboarding is
merged.

**Acceptance criteria**

- [ ] Changes are still there after a refresh
- [ ] Changing interests changes the feed
- [ ] Every field has a label and works with a keyboard

---

### Landing page preview cards

Build `events/event-preview-card.tsx` for logged-out visitors: name, nonprofit, date, town, cause
tags, and love count. Tapping the heart shows "Sign up to love events". Add a **public**
`events.listPreview({ now })` query that doesn't require login and doesn't return street addresses.
Add a section of these cards to `app/page.tsx`. Start after the feed query is merged.

**Acceptance criteria**

- [ ] `/` shows seeded events while logged out
- [ ] No street address appears in the query's response (check the browser's Network tab)
- [ ] Clicking a card opens the event page

---

## Week 5

### Edit and delete an event

Build `app/events/[event]/edit/page.tsx`, reusing `EventForm` with `initialValues` and warning "X
people are signed up. They'll be notified of your changes." Add `events.update` (members only), which
refuses to remove a role or shift that has sign-ups ("People are signed up for this shift"). Add
`events.remove` (members only, with a confirmation), which also deletes the event's roles, shifts,
sign-ups, and loves. Start after Create an event is merged.

**Acceptance criteria**

- [ ] Edits show everywhere without a refresh
- [ ] Removing a shift with sign-ups is refused
- [ ] Deleting an event leaves no related documents behind
- [ ] A non-member can't edit or delete

---

### Who signed up and who loved it

Build `events/signups-table.tsx` (grouped by role, then shift) and `events/loved-by-list.tsx` on
`app/events/[event]/signups/page.tsx`. Add `signups.forEvent({ eventId })` for members only: it
includes a volunteer's phone **only when `sharePhone` is true**, and otherwise leaves the field out
of the response entirely. Add `loves.forEvent({ eventId })` for members only. Start after the sign-up
backend and the connected dashboard are merged.

**Acceptance criteria**

- [ ] A volunteer who didn't share their phone shows "Not shared"
- [ ] Their phone is never in the network response (the PR shows this)
- [ ] Non-members are refused

---

### Notifications connected

Create notifications inside existing mutations: `events.update` sends `event_changed` and
`events.remove` sends `event_cancelled` to signed-up volunteers; `signups.cancel` sends
`volunteer_cancelled` to the nonprofit's members. Add `notifications.listMine`, `unreadCount`,
`markRead`, and `markAllRead`, each limited to the caller. Connect the bell and build
`app/notifications/page.tsx`. Start after the bell UI, the sign-up backend, and Edit and delete an
event are merged.

**Acceptance criteria**

- [ ] Editing an event lights up the bell for a signed-up account in another window
- [ ] Cancelling a sign-up notifies the nonprofit's members
- [ ] Opening a notification marks it read

---

### Invite links and member management

Add `invites.create` (owner only, with a long random token), `invites.accept({ token })` (adds the
caller as a `member`), `memberships.remove` (owner only), and `memberships.leave` (the owner can't
leave). Build `app/invite/[token]/page.tsx` with `nonprofits/accept-invite-card.tsx`; a logged-out
visitor logs in first and comes back to the invite. Connect the copy-link box and member list. Start
after the connected dashboard is merged.

**Acceptance criteria**

- [ ] A second account can join through the link
- [ ] An invalid link shows a clear message
- [ ] A non-owner can't create invites or remove members
- [ ] A member can leave

---

### Edit and delete a nonprofit

Add `nonprofits.update` (members only) for description, phone, email, website, and logo; the IRS name
and address can't change. Add `nonprofits.remove` (owner only, with a strong confirmation). It
deletes the nonprofit's events and their roles, shifts, sign-ups, and loves, plus its memberships,
invites, and follows, and notifies signed-up volunteers. If there's too much to delete in one
mutation, finish with a scheduled function. Start after the connected dashboard is merged.

**Acceptance criteria**

- [ ] Edits show on the nonprofit page
- [ ] A non-owner can't delete
- [ ] Deleting leaves no related documents behind

---

### Feed scoring part 2

Add the rest of the scoring rules to `feed.forMe`: +2 if a shift falls in the user's free times, +1
if they've loved this nonprofit's events before, and +1 if the event starts within 7 days. Show no more than 2 events in a row from one nonprofit. Users who skipped
onboarding get the soonest and most-loved events. Start after Feed scoring part 1 and Loves are
merged.

**Acceptance criteria**

- [ ] All weights are listed in one code comment
- [ ] No more than 2 events in a row come from one nonprofit
- [ ] An account that skipped onboarding still gets a sensible feed

---

### Accessibility and phone-width pass

Go through every MVP page with only a keyboard, with a screen reader (Narrator or VoiceOver), and in a
375px-wide window. Check that text is at least 18px and buttons at least 44px, and fix what you find.
Start once most UI issues are merged.

**Acceptance criteria**

- [ ] Every page can be used with only a keyboard
- [ ] Nothing scrolls sideways at 375px
- [ ] The PR has a checklist for each page

---

### Production deploy and cleanup

Create the Convex production deployment and the Vercel project (root directory `apps/web`, env vars,
and the `CONVEX_DEPLOY_KEY` build command). Fill in the custom 404 page, delete every
`/playground/*` page, and remove `packages/backend` and the legacy RBAC in `packages/auth` if nothing
imports them. Start once most of the above is merged.

**Acceptance criteria**

- [ ] The live URL works end to end with a fresh account
- [ ] No `/playground` pages remain
- [ ] CI passes after the cleanup

---

## After the MVP (not scheduled)

- Task-comfort question in onboarding
- Account deletion
- Return to the previous page after log-in
- Dark mode, loading skeletons, toasts
- First-time tutorial, about page, 2FA
