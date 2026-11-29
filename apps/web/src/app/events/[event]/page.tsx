// Page: /events/[event]: event page, limited when logged out, full when logged in
// Spec: docs/product/pages.md and docs/product/user-flows.md (Part 1.2 and Part 5)
// Layout: full-width video hero, then details on the left and a sticky "when / where /
// host" card on the right (wide screens). On phones the card comes right after the hero.
//
// Uses FAKE data from lib/fixtures/events.ts until the Convex backend exists
// (that file lists one URL per page state to preview).

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EventDetails } from '@/components/events/event-details';
import { EventHero } from '@/components/events/event-hero';
import { EventSidebar } from '@/components/events/event-sidebar';
import { EventSignupSection } from '@/components/events/event-signup-section';
import { EventSuggestionCard } from '@/components/events/event-suggestion-card';
import { LimitedEventNotice } from '@/components/events/limited-event-notice';
import { RoleCard } from '@/components/events/role-card';
import { AppNavbar } from '@/components/global/app-navbar';
import { Breadcrumbs } from '@/components/global/breadcrumbs';
import { loadEventPage, loadNearbyEvents } from '@/lib/fixtures/events';

export async function generateMetadata({
  params,
}: PageProps<'/events/[event]'>): Promise<Metadata> {
  const { event: id } = await params;
  const loaded = loadEventPage(id);
  return { title: loaded ? loaded.view.event.name : 'Event not found' };
}

export default async function EventPage({ params }: PageProps<'/events/[event]'>) {
  const { event: id } = await params;
  const loaded = loadEventPage(id);
  if (!loaded) notFound();

  const { view, now } = loaded;
  const { event } = view;
  const signedIn = view.kind === 'volunteer';
  const nearby = loadNearbyEvents(event.id, now);

  return (
    <>
      <AppNavbar signedIn={signedIn} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: signedIn ? '/homepage' : '/' },
            { label: event.nonprofit.name, href: `/nonprofits/${event.nonprofit.slug}` },
            { label: event.name },
          ]}
        />
      </div>

      <main id="main-content">
        <EventHero event={event} viewer={signedIn ? view.viewer : null} />

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 lg:px-8 lg:py-14">
          <aside
            aria-label="Event information"
            className="space-y-6 lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1 lg:self-start"
          >
            {view.kind === 'volunteer' ? (
              <EventSidebar
                event={view.event}
                now={now}
                address={view.event.address}
                coordinator={view.event.coordinator}
                viewer={view.viewer}
              />
            ) : (
              <>
                <EventSidebar event={event} now={now} address={null} viewer={null} />
                <LimitedEventNotice />
              </>
            )}
          </aside>

          <div className="min-w-0 space-y-12 lg:col-start-1 lg:row-start-1">
            <EventDetails description={event.description} causeTags={event.causeTags} />

            {view.kind === 'volunteer' ? (
              <EventSignupSection
                roles={view.event.roles}
                nonprofitName={view.event.nonprofit.name}
                viewer={view.viewer}
                now={now}
              />
            ) : (
              <section aria-labelledby="roles-heading" className="space-y-4">
                <h2 id="roles-heading" className="scroll-mt-6 font-serif text-4xl leading-tight">
                  Roles and times
                </h2>
                <ul className="space-y-4">
                  {event.roles.map((role, index) => (
                    <li key={role.id}>
                      <RoleCard role={role} index={index + 1} now={now} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {nearby.length > 0 && (
          <section
            aria-labelledby="nearby-heading"
            className="border-t border-border bg-background"
          >
            <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
              <div className="space-y-2">
                <p className="font-mono text-sm tracking-label text-muted-foreground uppercase">
                  Nearby
                </p>
                <h2 id="nearby-heading" className="font-serif text-4xl leading-tight">
                  More ways to help nearby
                </h2>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {nearby.map((item) => (
                  <li key={item.id}>
                    <EventSuggestionCard event={item} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
