import { ChevronsDownIcon, ChevronsUpIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';

import { NATURE_STAT_LABELS, type NatureStat } from '../config/nature';

// 배지 공통 틀. 카드 안 2열 격자 칸을 채우고 글자는 가운데
const BADGE_CLASS_NAME = cn(
  'inline-flex items-center gap-0.5 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium justify-center',
);

// 방향별 읽기 글자·화살표·색 (라이트는 -50 배경 + -700 글자, 다크는 -950 배경 + -200 글자)
const DIRECTIONS = {
  up: {
    label: '상승',
    Icon: ChevronsUpIcon,
    className: cn('bg-red-50 text-red-700 dark:text-red-200 dark:bg-red-950'),
  },
  down: {
    label: '하락',
    Icon: ChevronsDownIcon,
    className: cn(
      'bg-blue-50 text-blue-700 dark:text-blue-200 dark:bg-blue-950',
    ),
  },
} as const;

interface NatureStatBadgeProps {
  stat: NatureStat;
  direction: keyof typeof DIRECTIONS;
}

// 모바일 목록의 상승·하락 배지 [공격 ⇈] / [방어 ⇊].
// 방향은 색·화살표로만 보이므로 보조기술에는 '상승'·'하락'을 글자로 붙인다 ('공격 상승')
export function NatureStatBadge({ stat, direction }: NatureStatBadgeProps) {
  const { label, Icon, className } = DIRECTIONS[direction];

  return (
    <span className={cn(BADGE_CLASS_NAME, className)}>
      {NATURE_STAT_LABELS[stat]}
      <span className="sr-only"> {label}</span>
      <Icon aria-hidden className="size-4 shrink-0" />
    </span>
  );
}

// 무보정 배지 (색 없이 회색)
export function NatureNeutralBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        BADGE_CLASS_NAME,
        'bg-secondary text-secondary-foreground',
        className,
      )}
    >
      무보정
    </span>
  );
}
