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
  className?: string;
}

// 상승·하락 칸 [공격 ⇈] / [방어 ⇊]. 표와 모바일 목록이 함께 쓴다.
// 무보정이면 '—' (표만. 목록은 두 칸을 합쳐 '무보정'을 따로 보인다)
export function NatureStatChange({
  stat,
  direction,
  className,
}: NatureStatChangeProps) {
  if (!stat) {
    return (
      <span className={cn('text-muted-foreground', className)}>
        <span aria-hidden>—</span>
        <span className="sr-only">{DIRECTION_LABELS[direction]} 없음</span>
      </span>
    );
  }

  const Icon = direction === 'up' ? ChevronsUpIcon : ChevronsDownIcon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 whitespace-nowrap',
        className,
      )}
    >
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
