import { cn } from '@/_shared/lib/cn';

import type { Nature } from '../config/nature';
import { NatureNeutralBadge, NatureStatBadge } from './nature-stat-badge';

interface NatureListProps {
  // 검색으로 거른 성격
  natures: readonly Nature[];
  className?: string;
}

/**
 * lg 미만 성격 목록: 카드 3줄 [이름] / [영어 · 일본어] / [상승 배지 · 하락 배지] (무보정은 회색 배지 하나)
 */
export default function NatureList({ natures, className }: NatureListProps) {
  return (
    <ul className={cn('grid md:grid-cols-2 gap-4 md:gap-6', className)}>
      {natures.map((nature) => (
        <li
          key={nature.identifier}
          className="flex flex-col rounded-3xl border bg-card px-5 py-4.5 gap-0.5"
        >
          <div className="truncate font-medium">{nature.ko}</div>
          <div className="truncate text-md text-foreground/70">
            {`${nature.en} · ${nature.ja}`}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2.5">
            {nature.up === null ? (
              <NatureNeutralBadge className="col-span-2" />
            ) : (
              <>
                <NatureStatBadge stat={nature.up} direction="up" />
                <NatureStatBadge stat={nature.down} direction="down" />
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
