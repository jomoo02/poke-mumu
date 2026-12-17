import { ChevronsDownIcon, ChevronsUpIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';

import { NATURE_STAT_LABELS, type NatureStat } from '../config/nature';

// 보조기술이 읽는 방향 글자. 화살표는 모양·색뿐이라 '공격 상승'처럼 글자로 붙인다
const DIRECTION_LABELS = { up: '상승', down: '하락' } as const;

// 화살표 색
const DIRECTION_COLOR_CLASS_NAMES = {
  up: cn('text-red-600 dark:text-red-400'),
  down: cn('text-blue-600 dark:text-blue-400'),
} as const;

interface NatureStatChangeProps {
  stat: NatureStat | null;
  direction: 'up' | 'down';
}

// 상승·하락 칸 [공격 ⇈] / [방어 ⇊]. 넓은 표(5열)와 좁은 표(3열)가 함께 쓴다. 무보정이면 '—'
export function NatureStatChange({ stat, direction }: NatureStatChangeProps) {
  if (!stat) {
    return (
      <span className="text-muted-foreground">
        <span aria-hidden>—</span>
        <span className="sr-only">{DIRECTION_LABELS[direction]} 없음</span>
      </span>
    );
  }

  const Icon = direction === 'up' ? ChevronsUpIcon : ChevronsDownIcon;

  return (
    <span className="inline-flex items-center gap-0.5 whitespace-nowrap">
      {NATURE_STAT_LABELS[stat]}
      <span className="sr-only"> {DIRECTION_LABELS[direction]}</span>
      <Icon
        aria-hidden
        className={cn(
          'size-4.5 shrink-0',
          DIRECTION_COLOR_CLASS_NAMES[direction],
        )}
      />
    </span>
  );
}
