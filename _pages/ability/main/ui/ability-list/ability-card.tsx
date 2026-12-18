import { memo } from 'react';

import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { getAbilityHref } from '@/_entities/ability';

import type { ListAbility } from '../../model/ability';

interface AbilityCardProps {
  ability: ListAbility;
}

function AbilityCard({ ability }: AbilityCardProps) {
  return (
    <IntentPrefetchLink
      href={getAbilityHref(ability)}
      className={cn(
        'flex h-full flex-col gap-y-1 px-5 py-4.5 w-full rounded-3xl ring-1 ring-foreground/5',
        '[@media(hover:hover)]:hover:bg-muted/70 bg-card shadow-sm',
        'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 transition-all',
      )}
    >
      <div className="min-w-0 truncate text-base font-medium">
        {ability.nameKo}
      </div>
      <p className="line-clamp-2 break-keep text-md h-11 text-foreground/70">
        {ability.flavorText}
      </p>
    </IntentPrefetchLink>
  );
}

export default memo(AbilityCard);
