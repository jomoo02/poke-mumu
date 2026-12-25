import { ChevronsDownIcon, ChevronsUpIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';

import { getNatureStatLabel, type NatureStat } from '../model/nature';

// 보조기술이 읽는 방향 글자. 화살표는 모양·색뿐이라 '공격 상승'처럼 글자로 붙인다
const DIRECTION_LABELS = { up: '상승', down: '하락' } as const;

// 화살표 색
const DIRECTION_COLOR_CLASS_NAMES = {
  up: cn('text-red-600 dark:text-red-400'),
  down: cn('text-blue-600 dark:text-blue-400'),
} as const;

interface NatureStatDirectionProps {
  stat: NatureStat;
  direction: 'up' | 'down';
}

// 능력치와 방향 [공격 ⇈] / [방어 ⇊].
// 글자를 크게 써서 칸이 모자라면 화살표가 아랫줄로 내려가고, 낱말은 칸보다 길 때만 쪼개진다 (break-keep + wrap-anywhere)
export default function NatureStatDirection({
  stat,
  direction,
}: NatureStatDirectionProps) {
  const Icon = direction === 'up' ? ChevronsUpIcon : ChevronsDownIcon;

  return (
    <span className="pl-0.5 break-keep wrap-anywhere">
      {getNatureStatLabel(stat)}
      <span className="sr-only">{DIRECTION_LABELS[direction]}</span>
      <Icon
        aria-hidden
        className={cn(
          'ml-0.5 inline-block size-4.5 align-text-bottom',
          DIRECTION_COLOR_CLASS_NAMES[direction],
        )}
      />
    </span>
  );
}
