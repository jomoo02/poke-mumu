import { cn } from '@/_shared/lib/cn';

import type { Nature } from '../config/nature';
import { NatureStatChange } from './nature-stat-change';

interface NatureListProps {
  // 검색으로 거른 성격
  natures: readonly Nature[];
  className?: string;
}

/**
 * lg 미만 성격 목록: 3열 [이름 / 영어 · 일본어] [상승] [하락] (무보정은 상승·하락 두 칸을 합친다)
 * 행마다 subgrid로 목록의 열을 나눠 써서, 상승·하락 열 폭이 모든 행에서 같다.
 * 상승·하락 열은 가장 긴 글자(특수공격 ⇊, 약 72px)보다 8px 넓은 5rem부터 시작해 하락이 오른쪽 끝에 붙지 않게 하고,
 * 화면이 넓어지면 최소 폭과 간격을 늘린다
 */
export default function NatureList({ natures, className }: NatureListProps) {
  return (
    <ul
      className={cn(
        'grid divide-y gap-x-4 sm:gap-x-12',
        'grid-cols-[minmax(0,1fr)_minmax(5rem,auto)_minmax(5rem,auto)]',
        'md:grid-cols-[minmax(0,1fr)_minmax(7rem,auto)_minmax(7rem,auto)]',
        className,
      )}
    >
      {natures.map((nature) => (
        <li
          key={nature.identifier}
          className="col-span-full grid grid-cols-subgrid items-center py-4 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="truncate font-medium">{nature.ko}</div>
            <div className="truncate text-md text-foreground/70">
              {`${nature.en} · ${nature.ja}`}
            </div>
          </div>

          {nature.up === null ? (
            <span className="col-span-2 text-md">무보정</span>
          ) : (
            <>
              <NatureStatChange
                stat={nature.up}
                direction="up"
                className="text-md"
              />
              <NatureStatChange
                stat={nature.down}
                direction="down"
                className="text-md"
              />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
