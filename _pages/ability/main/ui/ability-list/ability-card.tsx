import { memo } from 'react';

import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { getAbilityHref } from '@/_entities/ability';

import type { ListAbility } from '../../model/ability';

interface AbilityCardProps {
  ability: ListAbility;
}

// [이름]
// [영문 · 일본어 이름]
// [설명 두 줄]
function AbilityCard({ ability }: AbilityCardProps) {
  return (
    <IntentPrefetchLink
      href={getAbilityHref(ability)}
      className={cn(
        'flex h-full flex-col gap-y-1.5 px-5 py-4.5 rounded-3xl bg-card border',
        '[@media(hover:hover)]:hover:bg-muted/70',
        'outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
      )}
    >
      <div className="flex min-w-0 flex-col gap-y-0.5">
        <span className="truncate text-base font-medium">{ability.nameKo}</span>
        {/* 보조 이름 (성격 목록과 같은 모양) */}
        <span className="truncate text-sm text-foreground/70">
          {`${ability.nameEn} · ${ability.nameJa}`}
        </span>
      </div>
      {/* sm 이상(2열·3열): 두 줄 높이를 늘 잡아 같은 줄 카드 높이를 맞춘다. 1열은 내용만큼 */}
      <p className="line-clamp-2 break-keep text-md sm:h-11">
        {ability.flavorText}
      </p>
    </IntentPrefetchLink>
  );
}

export default memo(AbilityCard);
