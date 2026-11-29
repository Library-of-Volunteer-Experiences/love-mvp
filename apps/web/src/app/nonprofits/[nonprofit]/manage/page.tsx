// Fake-data UI for issue #48. Preview URLs are listed in the fixture file.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppNavbar } from '@/components/global/app-navbar';
import { Footer } from '@/components/global/footer';
import { NonprofitDashboard } from '@/components/nonprofits/nonprofit-dashboard';
import { Button } from '@/components/ui/button';
import { loadNonprofitDashboard } from '@/lib/fixtures/nonprofit-dashboard';

export const metadata: Metadata = { title: 'Nonprofit dashboard' };

export default async function ManageNonprofitPage({
  params,
}: PageProps<'/nonprofits/[nonprofit]/manage'>) {
  const { nonprofit } = await params;
  const loaded = loadNonprofitDashboard(nonprofit);
  if (!loaded) notFound();

  return (
    <>
      <AppNavbar />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {loaded.kind === 'no-access' ? (
          <div className="space-y-5">
            <h1 className="font-serif text-3xl font-normal">You don’t have access.</h1>
            <p className="text-muted-foreground">
              Only members can manage this nonprofit. Ask its owner for an invite to join.
            </p>
            <Button variant="outline" asChild>
              <Link href="/homepage">Back to home</Link>
            </Button>
          </div>
        ) : (
          <NonprofitDashboard key={nonprofit} {...loaded.dashboard} />
        )}
      </main>
      <Footer />
    </>
  );
}
