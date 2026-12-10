# LOVE: Design Inventory (MVP)

- **Last updated:** 2026-10-18
- **Related:** [Pages](pages.md) · [MVP requirements](mvp-requirements.md)

This file lists **every visual piece that needs designing** in the MVP, with:

- where it lives in the code
- which pages use it
- what design decisions must be made before it's built

**How to use it:** before building a component, settle its "Decisions needed" with the team, then
record the answers here.

**Code location:** components live in `apps/web/src/components/` (the layout follows the
AP-Students repo):

| Folder           | Holds                                                   |
| ---------------- | ------------------------------------------------------- |
| `ui/`            | Generic building blocks: button, card, dialog, input, … |
| `global/`        | Site-wide pieces: navbar, footer, sidebar, …            |
| `auth/`          | Sign-up and log-in                                      |
| `landing/`       | The logged-out landing page                             |
| `feed/`          | The logged-in feed                                      |
| `events/`        | Event cards, event page, sign-up                        |
| `nonprofits/`    | Nonprofit pages and dashboard                           |
| `onboarding/`    | Onboarding steps                                        |
| `notifications/` | Bell and notification list                              |
| `account/`       | My sign-ups items and settings forms                    |

---

## 0. Site-wide decisions (decide these first)

These affect everything below.

| #   | Decision                   | Notes                                                                                            |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------ |
| G1  | **Colors / brand**         | Decided: the calm theme (see "Theme" below).                                                     |
| G2  | **Fonts**                  | Decided: Hedvig Letters Serif + Geist + Geist Mono (see "Theme" below).                          |
| G3  | **Base text size**         | Current standard: 18px minimum, for older users. Keep?                                           |
| G4  | **Logo**                   | Decided: the word "love" in Hedvig Letters Serif.                                                |
| G5  | **Dark mode**              | Tokens exist. Support it in the MVP or light only?                                               |
| G6  | **Icons**                  | Lucide icons are installed. Use those everywhere?                                                |
| G7  | **Overall feel**           | Social-app feel (like Instagram/Facebook cards) vs. clean "civic" feel.                          |
| G8  | **Mobile-width layout**    | Many users will open this on phones. How does each page collapse (sidebar → drawer? bottom nav?) |
| G9  | **Default event cover**    | What to show when an event has no cover photo (nonprofit logo? colored block with icon?)         |
| G10 | **Default nonprofit logo** | What to show when there's no logo (initials? icon?)                                              |

**Decided (2026-11-10):**

- **G1–G3, G6:** 18px base text and Lucide icons everywhere. (Colors and fonts were later
  replaced by the calm theme below.)
- **G4:** the word "love" in Hedvig Letters Serif (upright) is the logo for now.
- **G5:** light mode only for the MVP. A green `--success` / `--success-soft` token pair still exists
  but is no longer used for "You're signed up" (see below).
- **G8:** on phones the signed-in navbar shows a labeled **Menu** button that opens a side sheet of
  large links (`components/global/mobile-menu.tsx`).
- **G9:** no cover → a soft block with the event's first cause icon
  (`components/global/cover-image.tsx`). With the calm theme, cards without a cover lead with the
  date instead; the block may go away.
- **G10:** no logo → a circle with the nonprofit's initials
  (`components/global/nonprofit-avatar.tsx`).
- **Footer:** "Built for Fannin County" line, main page links, and a help email
  (`SUPPORT_EMAIL` in `@love/shared` is a **placeholder** to replace before launch).
- **Confirm dialogs:** destructive buttons are red and say exactly what happens ("Yes, cancel");
  the safe choice ("Keep my spot") is focused first.
- **Event page:** no breadcrumb trail (the navbar covers Home, and the hero links the
  nonprofit, so it was redundant); a full-width
  hero with a muted, looping event video (pause button; hidden with reduced motion), or the cover
  photo, with the name, nonprofit, date and town over a dark gradient. Below it, details sit on the
  left and a sticky "When / Where / Hosted by / coordinator" card on the right on wide screens; on
  phones that card comes right after the hero. "Open in Google Maps" link instead of a map image.
  Shifts are listed on each role block, and "Learn more" opens the full role description. Role and
  sign-up popups are centered dialogs; the shift picker uses large radio cards (full shifts greyed
  and unpickable); after signing up the popup closes and focus moves to the "You're signed
  up" box at the top of the Roles section. Events don't have their own video upload yet (fixtures
  borrow `/hero.mp4`).
- **Type weight:** regular (400) and medium (500) only; no semibold or bold.
- **Theme (2026-11-29, replaces G1–G2 and G4 above):** the "calm + immersive" look from the Round 5
  mockup on the LOVE Blue Directions canvas, made a little earthier. Warm off-white page
  (`#FAF9F6`), warm ink text (`#2A2420`), river-teal pill buttons (`#22625C`; never black),
  off-white panel cards (`#F3F0EA`) with no visible border, thin hairline rules, mostly square
  corners on photos and cards, and flat (almost no shadows). The same teal (`--brand`) marks small
  states like "Saved". The accent is one switch in `globals.css`: `--brand`, `--brand-hover`
  and `--brand-soft` point at a named palette (teal, pine, slate, clay or blue), and everything
  reads `--brand`. `<html data-accent="pine">` previews another palette without editing the file. Hedvig Letters Serif for headings and the "love"
  logo (upright: it has no italic), Geist for body text, Geist Mono for small labels. Events show a
  photo only when the nonprofit provides one; cards without a photo lead with the date. Cards have
  no border and no shadow. Outline buttons use a soft `--control` outline (form fields keep the
  stronger `--input`).
- **Cards (calm theme):** every card is a soft panel (`bg-card`, `rounded-lg`, no border or
  shadow); tags and badges are pills.
  - **Feed event card:** two parts. On the left, a "memento" column: the nonprofit's cover photo
    peeking through if there is one, otherwise a large date set like an illuminated initial (day
    in Hedvig, in the accent color, on the soft accent tint). On the right: the nonprofit (avatar
    - name) and the bookmark, the event name, a one- or two-line **summary** (what you'll do and
      who it helps), the roles in a small hairline grid with spots per role ("Only 2 left", "Full"),
      and a time line with "See the event →". The whole card is one link.
  - **Role sheet** (event page): the role on the left (number, name, what you'll do, time needed,
    skills, "More about this role"); its shifts on the right as **time tiles** with a row of small
    squares for spots (filled = open). Tapping an open tile opens sign-up with that shift already
    picked. Your own shift shows as "Your shift"; full, started and ended shifts can't be tapped.
  - **Event sidebar:** one panel read like a ticket. It opens with "When" on the soft accent
    tint: the day set large in the accent color, the weekday and month, the time, and "N spots
    open across N times". Then "Where" (address, a small dot-grid tile with one marker, "Open in
    Google Maps"), a full-width "Choose a time" button (only while the event is open), "Hosted by"
    with Follow, and the coordinator. Member tools (Edit event, See sign-ups) sit last in a quieter
    "For <nonprofit> members" section.
  - **Suggestion card** ("More ways to help nearby", bottom of the event page): date-first, like
    the mockup's recommendation cards.
  - **Next shift** card and the **signed-out notice** use the soft accent panel (`bg-brand-soft`).
    Dashboard event items are plain panels.
- **Feed search and filters (#43):** a pill search bar at the top of the feed filters as you
  type; a **Filters** button beside it (with a count of active filters) opens a panel from the
  right. Typing stays in the bar rather than opening the panel, so search never takes over the
  page. The panel: search at the top, Sort (For you, Soonest, Most saved, Newest), then folding
  sections for Causes, Skills, Distance, Date, Time of day and Town as pill checkboxes and
  radios (selected = accent pill with a check), and "Clear filters" / "See N events" at the
  bottom. Changes apply right away, so the count is live. Escape or Close returns focus to the
  search bar. Active filters show as removable chips under the bar, with "Clear all". "Most
  loved" became "Most saved".
- **Save, not love (2026-11-29):** the heart "love" button is replaced by a **bookmark icon** button (`components/events/save-button.tsx`). Saving is private: no public count. Saved
  state is a filled bookmark in the brand teal. The data fields are `saveCount` / `savedByMe`, and the
  Convex table is `saves`.
- **Navbar profile button:** labeled "Account", not icon-only.
- **Navbar logo:** sits on the navbar itself, no tinted box behind it, its left edge lined up with
  the feed sidebar's text. On the feed, the sidebar, feed and rail share one top line.
- **Follow button:** "Follow" / "Following ✓", with no hover swap to "Unfollow".

---

## 1. Global (`components/global/`)

### Navbar (logged out)

- **Used on:** every page when logged out.
- **Contains:** logo, Log in, Sign up.
- **Decisions needed:**
  - Is "Sign up" a filled button and "Log in" a plain link?
  - Sticky at the top when scrolling?

### Navbar (logged in)

- **Used on:** every page when logged in.
- **Contains:**
  - logo
  - Home, My sign-ups, Following
  - **+** button (create nonprofit)
  - 🔔 bell with unread count
  - profile menu
- **Decisions needed:**
  - Do the links show icons, text, or both?
  - Should the **+** have a label ("Add nonprofit"), since older users may not guess what a bare
    - means?
  - Profile menu: avatar (initials?) or name?
  - Phone layout: does everything move to a bottom bar or a ☰ menu?

### Profile menu (dropdown)

- **Used in:** the logged-in navbar.
- **Contains:** Settings, my nonprofits (→ dashboards), Log out.
- **Decisions needed:** none beyond styling.

### Footer

- **Used on:** every page.
- **Decisions needed:**
  - What goes in it? Ideas: "Built for Fannin County," contact email, privacy/terms links (do we
    have those pages?), and maybe a "Report a problem" link.

### Sidebar (search + filters)

- **Used on:** the feed, search results.
- **Contains:** search box, distance selector, cause and skill tag filters, "Clear filters."
- **Decisions needed:**
  - Left or right side?
  - On phones, does it become a "Filters" button that opens a drawer?
  - Distance control: buttons (5 / 15 / anywhere) or a slider?
  - How are tag filters shown (chips? checkboxes?), and how many before "Show more"?

### Page layout / container

- **Used on:** every page.
- **Decisions needed:**
  - Maximum content width?
  - Feed column width when the sidebar is shown?

---

## 2. Landing (logged out) (`components/landing/`)

### Hero section

- **Used on:** `/` (logged out).
- **Contains:** headline, one-sentence explanation, **large Sign up button**.
- **Decisions needed:**
  - Headline wording.
  - A photo or illustration? (Real Fannin County photos would be great; whose photos, with what
    permission?)

### About / how-it-works section

- **Used on:** `/` (logged out).
- **Decisions needed:**
  - 3 steps with icons, or a short paragraph?
  - Wording.

### Sign-up prompt banner

- **Used on:** the landing page (repeated), and the limited event page.
- **Decisions needed:**
  - Wording ("Sign up to see the address and volunteer").
  - Visual prominence.

---

## 3. Auth (`components/auth/`)

Draft versions already exist: `login-05`, `signup-05`.

### Sign-up form

- **Used on:** `/signup`.
- **Contains:**
  - full name, email, password
  - **"I am 18 or older"** checkbox
  - Create account button
  - Continue with Google
  - link to log in
- **Decisions needed:**
  - Show the password rules up front?
  - A show/hide password eye toggle? (Recommended for older users.)

### Log-in form

- **Used on:** `/login`.
- **Contains:** email, password, Log in, Continue with Google, link to sign up, the
  forgot-password note.
- **Decisions needed:** forgot-password note wording (no reset email exists in the MVP).

### Google button

- **Used on:** sign-up, log-in.
- **Decisions needed:** follow Google's official button style guidelines (recommended).

### 18+ confirmation step (for Google sign-ups)

- **Used on:** right after a first Google sign-in.
- **Decisions needed:** a separate small screen, or the first step of onboarding?

---

## 4. Onboarding (`components/onboarding/`)

### Step layout + progress indicator

- **Used on:** `/onboarding`.
- **Decisions needed:**
  - Dots, a bar, or "Step 2 of 4" text?
  - Back/Next button placement.

### Cause tile grid

- **Used on:** onboarding step 1, settings.
- **Decisions needed:**
  - An icon or emoji per cause?
  - How large are the tiles?
  - What does "selected" look like (checkmark? filled color?)

### Skill chips

- **Used on:** onboarding step 2, settings, sidebar filters, event form.
- **Decisions needed:** chip size and the selected style. Should it match the cause tiles or look
  different?

### Free-times grid

- **Used on:** onboarding step 3, settings.
- **Decisions needed:** a grid of buttons (mornings / afternoons / evenings × weekdays /
  weekends)?

### Distance picker

- **Used on:** onboarding step 3, settings, sidebar.
- **Decisions needed:** buttons or a slider? Which values?

### Address input

- **Used on:** onboarding step 4, settings.
- **Decisions needed:**
  - One line, or separate street/city/ZIP fields?
  - Address autocomplete? (Often a paid API; skip for the MVP?)

### "Skip this step →" link

- **Used on:** every onboarding step.
- **Decided:** light grey, at the bottom, with an arrow.

### Task-comfort picker (if Q1 is approved)

- **Used on:** onboarding, settings, the role editor.
- **Decisions needed:** icons and wording.

---

## 5. Feed (`components/feed/`)

### Feed list

- **Used on:** `/` (logged in).
- **Decisions needed:**
  - One column, or a grid?
  - Infinite scroll or a "Load more" button? (Load more is easier for older users.)

### Feed empty state

- **Used on:** the feed when nothing matches.
- **Decisions needed:** wording and an illustration.

### Loading skeleton

- **Used on:** the feed, event lists.
- **Decisions needed:** a skeleton card shape that matches the event card.

---

## 6. Events (`components/events/`)

### Event card (logged in)

- **Used on:** the feed, search, nonprofit page.
- **Contains:**
  - **nonprofit name (+ logo?) at the top**
  - cover photo
  - event name
  - date/time
  - location
  - cause tags
  - spots left
  - **Save button** (bookmark)
- **Decisions needed:**
  - **Cover photo** size and shape.
  - Is the nonprofit logo shown next to its name?
  - How many tags are shown before "+2"?
  - Is the spots-left number shown as text or as a bar?
  - What appears when there are **few spots left** (e.g. "3 spots left" in color)?
  - Should the card hint why it was recommended ("Because you like Seniors")?

### Event preview card (logged out)

- **Used on:** the landing page.
- **Contains:** the same as above, but **city only** (no address), and tapping Save prompts
  sign-up.
- **Decisions needed:**
  - Should it look identical to the logged-in card, or simpler?
  - City only, or city + ZIP?

### Event card (past / greyed)

- **Used on:** nonprofit page (past events), My sign-ups (past).
- **Decisions needed:** how "greyed out" looks, and whether an "Ended" badge is shown.

### Save button

- **Used on:** event cards, the event page.
- **Decided:** a bookmark icon (no text, no outline). It is still a real button: 44px target,
  `aria-label` "Save <event>", and `aria-pressed`. Saved = filled icon in the brand teal. No
  public count. Signed-out visitors don't see it on the event page.

### Event page header

- **Used on:** `/events/[event]`.
- **Contains:** cover photo, name, nonprofit (link + Follow), date, address, Save button.
- **Decisions needed:**
  - Is the cover a full-width banner or a contained image?
  - Should there be a map? (Static map images may cost money, so maybe just an "Open in Google
    Maps" link.)

### Event details section

- **Used on:** the event page.
- **Contains:** description, cause tags, coordinator contact.
- **Decisions needed:** none beyond styling.

### Role block

- **Used on:** the event page (one per role).
- **Contains:** role name, short description, skill tags, spots left, **Learn more** button.
- **Decisions needed:**
  - Should shifts be listed directly on the block too, or only in the popup?

### Role details popup ("Learn more")

- **Used on:** the event page.
- **Contains:** full description, time needed, all shifts (time + spots left, "Full" if full),
  skill tags, **Sign up** button.
- **Decisions needed:**
  - Centered dialog, or a sheet sliding up from the bottom (better on phones)?

### Sign-up popup

- **Used on:** the event page.
- **Contains:**
  - **shift picker**
  - notes box
  - **"Share my phone number"** checkbox
  - Confirm button
- **Decisions needed:**
  - Shift picker style: radio list, or cards?
  - Wording for the phone consent.
  - Success state: a message inside the popup, or close it and show a toast?

### "You're signed up" box

- **Used on:** the event page.
- **Contains:** role, shift, **Cancel my sign-up**.
- **Decided:** at the top of the Roles section, as a soft accent panel (`bg-brand-soft`) with a
  check icon in the accent color and an ink heading. The earlier bright green box felt alarming
  next to the calm theme. The "You're signed up" badge uses the same soft accent.

### Status badges

- **Used on:** cards and the event page.
- **Badges:** "Full," "Ended," "X spots left," "You're signed up."
- **Decisions needed:** colors and shapes for each.

### Limited event page box (logged out)

- **Used on:** `/events/[event]` (logged out).
- **Contains:** "Sign up or log in to see the address and volunteer" with buttons.
- **Decisions needed:** wording and how prominent it is.

### Event form (create/edit)

- **Used on:** create event and edit event.
- **Contains:**
  - event fields
  - cover photo upload
  - cause tag picker
  - **role editor**: repeatable; each role has name, description, skill tags, and a **shift
    editor** (repeatable: start, end, spots)
- **Decisions needed:**
  - One long page, or steps (Details → Roles → Review)?
  - Date and time picker style.
  - Image cropping for the cover?
  - Which fields are required ([Q11](mvp-requirements.md#10-open-questions))?

### Cover photo upload

- **Used on:** the event form.
- **Decisions needed:**
  - Aspect ratio.
  - Max file size.
  - Whether to show a preview.

### Sign-ups table (members)

- **Used on:** `/events/[event]/signups`.
- **Contains:** per role/shift: name, email, phone (if consented), notes, signed-up time.
- **Decisions needed:**
  - A table or cards?
  - What to show when there's no phone ("Not shared")?

### ~~"Loved by" list (members)~~: dropped, since saving is private

- **Used on:** the sign-ups page.
- **Decisions needed:** names only, or with avatars/initials?

---

## 7. Nonprofits (`components/nonprofits/`)

### Nonprofit page header

- **Used on:** `/nonprofits/[nonprofit]`.
- **Contains:**
  - logo
  - official name
  - **✓ verified badge**
  - Follow button
  - follower count
  - Manage / + New event (members only)
- **Decisions needed:**
  - Is there a banner image, or just the logo?
  - Is the follower count shown?
  - What the verified badge looks like.

### Nonprofit info section

- **Used on:** the nonprofit page.
- **Contains:** description, phone, email, website, city/state, "Causes and skills we need" tags.
- **Decisions needed:** layout (sidebar next to events, or stacked above them?)

### Nonprofit card

- **Used on:** Following page, search results.
- **Contains:** logo, name, upcoming event count, Follow/Unfollow.
- **Decisions needed:** size, and whether it's a list or a grid.

### Follow button

- **Used on:** nonprofit page, event page, nonprofit card.
- **Decisions needed:** the "Follow" vs. "Following" states (and does it show "Unfollow" on hover?)

### Create-nonprofit flow

- **Used on:** `/nonprofits/new`.
- **Contains:**
  - **EIN input + Check button**
  - result messages (not found / not 501(c)(3) / already exists)
  - **"Is this your nonprofit?" confirmation card** (official name + address)
  - details form (description, phone, email, website, logo upload)
- **Decisions needed:**
  - One page, or steps?
  - Helper text explaining what an EIN is and where to find it.

### Logo upload

- **Used on:** create nonprofit, dashboard.
- **Decisions needed:**
  - Square crop?
  - Max size.

### Nonprofit dashboard

- **Used on:** `/nonprofits/[nonprofit]/manage`.
- **Contains:**
  - events list (with filled / total spots, save count, Edit, See sign-ups, Delete)
  - edit-info form
  - members section
- **Decisions needed:**
  - Tabs (Events / Info / Members) or one long page?

### Members list

- **Used on:** the dashboard.
- **Contains:** names, an "Owner" marker, Remove (owner only), Leave (others).
- **Decisions needed:** none beyond styling.

### Invite link box (owner)

- **Used on:** the dashboard.
- **Contains:** the link, a **Copy** button, and a short "Send this to people you want to add"
  explanation.
- **Decisions needed:**
  - Wording.
  - Can the link be reset (so an old link stops working)?
  - Pending [Q2](mvp-requirements.md#10-open-questions).

### Accept-invite card

- **Used on:** `/invite/[token]`.
- **Contains:** "Join [Nonprofit]?" with a Join button.
- **Decisions needed:** none beyond styling.

---

## 8. Notifications (`components/notifications/`)

### Notification bell + dropdown

- **Used on:** the logged-in navbar.
- **Contains:** bell, unread count, the latest ~5 notifications, "See all."
- **Decisions needed:**
  - Badge style (a number, or just a dot?)

### Notification list item

- **Used on:** the dropdown, `/notifications`.
- **Contains:** icon by type (changed / cancelled / volunteer cancelled), message, time ago,
  read/unread style.
- **Decisions needed:** how unread items look.

---

## 9. Account (`components/account/`)

### My sign-ups list item

- **Used on:** `/my-signups`.
- **Contains:** event, nonprofit, role, shift time, address, Cancel.
- **Decisions needed:** reuse the event card, or a compact row?

### Settings sections

- **Used on:** `/settings`.
- **Contains:** profile form, interests (reusing the onboarding pickers), my nonprofits, log out.
- **Decisions needed:** one page or tabs?

---

## 10. Shared feedback pieces (`components/ui/` or `global/`)

| Component                            | Used on                                                             | Decisions needed                                           |
| ------------------------------------ | ------------------------------------------------------------------- | ---------------------------------------------------------- |
| **Confirm dialog** ("Are you sure?") | cancel sign-up, delete event, remove member, leave/delete nonprofit | Should destructive buttons be red?                         |
| **Toast / snackbar**                 | after save, follow, sign-up                                         | Position, and how long it stays (older users need longer). |
| **Empty state**                      | feed, My sign-ups, Following, search, notifications                 | Illustration style or icon only.                           |
| **Error state / 404**                | errors, unknown pages                                               | Wording, illustration.                                     |
| **Loading spinner / skeletons**      | everywhere data loads                                               | Skeletons vs. spinners.                                    |
| **Tag chip (display only)**          | cards, event page, nonprofit page                                   | Colors per category, or all the same?                      |
| **Avatar / initials**                | profile menu, sign-ups                                              | Color rules.                                               |

---

## Already decided (design)

- **"Skip this step →"** on onboarding: light grey, at the bottom, with an arrow.
- **Event cards:** the nonprofit name is at the top and links to the nonprofit page. Each card has
  a Save button (private, no count).
- **Events** can have a cover photo; **nonprofits** can have a logo.
- **Past events:** sign-up buttons are greyed out.
- **Logged-out cards** don't show the exact address.
