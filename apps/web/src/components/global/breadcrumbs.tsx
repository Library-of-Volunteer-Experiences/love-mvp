// Breadcrumbs: "Home › Nonprofit › This page" trail, so people can always step back
// Used on: /events/[event]
// The last item is the current page: shown as text with aria-current, not a link.

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1 text-muted-foreground">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-1">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="text-foreground">
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden="true" className="size-4 shrink-0" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
