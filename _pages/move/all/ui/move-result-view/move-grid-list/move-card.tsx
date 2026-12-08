import { memo } from 'react';

import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { MOVE_STATS, formatMoveStat, getMoveHref } from '@/_entities/move';
import { TypeIcon } from '@/_entities/type';
import { DamageClassIcon } from '@/_entities/damage-class';

import type { ListMove } from '../../../model/move';
import DamageClassEmpty from '../damage-class-empty';
import { MOVE_CARD_FRAME_CLASS_NAME } from './move-grid-list-layout';

interface MoveCardProps {
  move: ListMove;
}

/**
 * 이름 ··········· [타입][분류]
 * 위력 90   명중 100   PP 15
 * 설명 (두 줄까지)
 * 정렬 기준(위력·명중·PP)은 모바일에서도 보여야 해서 수치 줄을 둔다 (정렬 중인 수치를 따로 강조하지 않는다)
 */
function MoveCard({ move }: MoveCardProps) {
  return (
    <IntentPrefetchLink
      href={getMoveHref(move)}
      className={cn(
        MOVE_CARD_FRAME_CLASS_NAME,
        'hover:bg-muted/70',
        'outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
      )}
    >
      <div className="flex gap-3.5">
        {/* min-w-0: 이름이 길면 아이콘을 밀어내지 않고 '…'로 자른다 */}
        <span className="min-w-0 flex-1 truncate text-base font-medium">
          {move.nameKo}
        </span>
        <div className="flex shrink-0 gap-1">
          <TypeIcon type={move.type} />
          {move.damageClass ? (
            <DamageClassIcon damageClass={move.damageClass} />
          ) : (
            // 카드 호버 배경(muted)에 묻히지 않게 글자색을 옅게 깐다
            <DamageClassEmpty className="bg-muted/90 text-foreground/70" />
          )}
        </div>
      </div>
      {/* 수치 줄: 위력 90 · 명중 100 · PP 15. 카드 전체가 링크라 dl 의미는 링크 이름에 묻히므로 span으로 */}
      <div className="flex items-center gap-x-3.5 text-md">
        {MOVE_STATS.map(({ key, label }) => (
          <span key={key} className="flex gap-x-1.5">
            <span className="font-medium text-foreground/70">{label}</span>
            <span className="w-7.25 font-medium tabular-nums">
              {formatMoveStat(move[key])}
            </span>
          </span>
        ))}
      </div>
      <p className="line-clamp-2 break-keep pt-1 text-md text-foreground/70 h-12 max-w-[92%]">
        {move.description}
      </p>
    </IntentPrefetchLink>
  );
}

export default memo(MoveCard);
