// TagChip: display-only cause or skill tag
// Used on: event cards, event page, nonprofit page
// Spec: docs/product/design-inventory.md, "Shared feedback pieces"
// Calm theme: a quiet pill (secondary fill, regular weight). Pills stay round in the theme.

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function TagChip({ label, className }: { label: string; className?: string }) {
  return (
    <Badge variant="secondary" className={cn('px-3 text-base font-normal', className)}>
      {label}
    </Badge>
  );
}
