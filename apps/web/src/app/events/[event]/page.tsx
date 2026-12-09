// Page: /events/[event]: event page, limited when logged out, full when logged in
// Spec: docs/product/pages.md and docs/product/user-flows.md (Part 1.2 and Part 5)
// Layout: full-width video hero, then details on the left and a sticky "when / where /
// host" card on the right (wide screens). On phones the card comes right after the hero.
//
// Uses FAKE data from lib/fixtures/events.ts until the Convex backend exists
// (that file lists one URL per page state to preview).

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchQuery, preloadQuery, preloadedQueryResult } from 'convex/nextjs';
import { getPublicEnv } from '@love/config';
import { api } from '@/convex/_generated/api';
import { EventPageContent } from '@/components/events/event-page-content';
import { AppNavbar } from '@/components/global/app-navbar';

const convexOptions = () => ({ url: getPublicEnv().CONVEX_URL });

export async function generateMetadata({
  params,
}: PageProps<'/events/[event]'>): Promise<Metadata> {
  const { event: slug } = await params;
  const event = await fetchQuery(api.events.getBySlug, { slug }, convexOptions());
  return { title: event ? event.name : 'Event not found' };
}

export default async function EventPage({ params }: PageProps<'/events/[event]'>) {
  const { event: slug } = await params;
  const preloaded = await preloadQuery(api.events.getBySlug, { slug }, convexOptions());
  if (preloadedQueryResult(preloaded) === null) notFound();

  return (
    <>
      <AppNavbar signedIn={false} />
      <main id="main-content">
        <EventPageContent preloaded={preloaded} />
      </main>
    </>
  );
}
