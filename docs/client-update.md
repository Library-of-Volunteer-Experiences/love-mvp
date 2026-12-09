# LOVE: Project Update

LOVE is a website that connects people in Fannin County with local nonprofits that need volunteers.
Volunteers find events that match what they care about and sign up for a time slot. Nonprofits post
events and see who is coming.

---

## 1. Where we are today

The **look and layout** of most of the main screens is built. Right now these screens show **sample
data**. Accounts, sign-ups, and saved information are not connected yet. That is the next step.

### Screens that are designed and built

| Screen                       | What it does                                                                                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home page (logged out)**   | Explains what LOVE is and invites people to join                                                                                                                                   |
| **Sign up and log in**       | The forms people use to create an account and log back in                                                                                                                          |
| **Getting started**          | After signing up, people tap to choose the causes they care about, their skills, when they're free, and how far they'll travel. Every step can be skipped.                         |
| **Event page**               | Shows an event's description, the jobs (roles) available, the time slots, and how many spots are left. Visitors who aren't logged in see a shorter version with no street address. |
| **Sign-up window**           | Lets a volunteer choose a time slot, leave a note for the organizers, and choose whether to share their phone number                                                               |
| **Heart and Follow buttons** | Volunteers can "love" an event and follow a nonprofit                                                                                                                              |
| **Feed**                     | A list of events (sample events for now)                                                                                                                                           |
| **Nonprofit page**           | A nonprofit's public profile (sample for now)                                                                                                                                      |
| **Menu, header, footer**     | Navigation on computer and phone                                                                                                                                                   |

### Behind the scenes

- **Storage for all of the site's information** is set up. That covers people, nonprofits, events,
  jobs, time slots, sign-ups, hearts, follows, invitations, and notifications.
- **Automatic nonprofit check:** when someone adds a nonprofit, LOVE looks up its tax ID (EIN) in
  public IRS records. Only registered 501(c)(3) charities are accepted, and no one has to review them
  by hand.
- **Sample data for testing:** a set of made-up nonprofits, events, and volunteers that lets us test
  every screen with realistic-looking content. This is almost finished.

---

## 2. Goal for the end of Sprint 1

By the end of the first sprint, **every main screen is built and the site has real accounts.**

- People can **create an account, log in, and log out**
- The sign-up form asks people to confirm they are **13 or older**
- The **event page shows real events** from LOVE's own data, not samples
- The site is reorganized around two pages: a **Feed** (events picked for you) and a **Home** page
  (your sign-ups, your nonprofits, the nonprofits you follow, and the events you've loved)
- These screens are built with sample data, ready to connect in Sprint 2:
  - **Add a nonprofit:** enter the tax ID, then confirm "Is this your nonprofit?"
  - **Create an event:** add jobs and time slots
  - **Nonprofit dashboard:** a nonprofit's events, how many spots are filled, and its team members
  - **Search and filter panel**
  - **Notification bell**
- **Address lookup** that turns an address into a location, so we can filter events by distance

---

## 3. The finished first version

### For volunteers

- Create an account with email and password, or with Google
- Pick interests, skills, availability, and distance once. The feed then shows the **best-matching
  events first**.
- Search and filter events by cause, skill, distance, date, time of day, and town
- Sign up for **one time slot per event**, and cancel if plans change
- See all upcoming sign-ups in one place
- Heart events to save them for later, and follow favorite nonprofits
- Get **in-app notifications** when an event they signed up for changes or is cancelled
- Update their profile and interests at any time

### For nonprofits

- Add a nonprofit by tax ID, with an automatic check that it's a registered 501(c)(3)
- Invite team members with a shareable link. Every team member can manage events. Only the owner can
  remove members or delete the nonprofit.
- Create events with several jobs, each with its own time slots, number of spots, and skills
- Edit or cancel events. Signed-up volunteers are notified automatically.
- See who signed up for each time slot, and see a volunteer's phone number **only if they chose to
  share it**
- Get notified when a volunteer cancels

### For everyone

- Works on **phones and computers**
- Built for **older adults**: large text, large buttons, and full keyboard and screen-reader support
- Visitors who aren't logged in can browse events but never see street addresses
- Free to run: no paid services

---

## 4. How we get there

| Stage        | What gets done                                                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sprint 1** | Finish building every main screen. Add real accounts. Connect the event page to real data.                                                    |
| **Sprint 2** | Connect the rest to real data: the feed, saving onboarding answers, hearts, follows, and adding a nonprofit.                                  |
| **Sprint 3** | Signing up for and cancelling time slots. Creating events. The nonprofit dashboard. Personalized feed ordering. Search and filters. Settings. |
| **Sprint 4** | Editing and cancelling events. "Who signed up" lists. Notifications. Team invitations. Editing and deleting a nonprofit.                      |
| **Sprint 5** | Accessibility and phone-size review of every page, final testing, and **launch** on the live website.                                         |

---

## 5. Not in the first version

So everyone knows what to expect. These can come later:

- Posts or comments from nonprofits
- Email or text-message notifications (notifications appear inside the site only)
- Repeating events (for example, "every Tuesday")
- Waitlists for full time slots
- Tracking volunteer hours
- Deleting your own account
- Dark mode

---

## 6. Questions for you

1. **Ages 13–17:** can volunteers aged 13 to 17 use LOVE, or should it be 18+ only?
2. **Contact email:** what email address should we show for "Forgot your password? Contact the LOVE
   team at …"?
