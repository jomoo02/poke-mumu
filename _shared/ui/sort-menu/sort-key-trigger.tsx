import type { ComponentProps } from 'react';
import { ArrowUpDownIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

interface SortKeyTriggerProps extends Omit<
  ComponentProps<typeof Button>,
  'children'
> {
  // 지금 기준 이름 ('도감번호'). 접근 이름은 '정렬 기준: 도감번호'
  label: string;
}

/**
 * 정렬 기준 트리거 [⇅ 도감번호]: 앞의 정렬 아이콘으로 정렬 버튼임을 알린다 (기준 이름만으로는 정렬인지 헷갈려서).
 * Drawer·DropdownMenuTrigger가 render로 넘기는 props(onClick·ref·aria-*)까지 받는다
 */
export default function SortKeyTrigger({
  label,
  className,
  ...props
}: SortKeyTriggerProps) {
  return (
    <Button
      // size="xs"
      // variant="ghost"
      aria-label={`정렬 기준: ${label}`}
      className={cn(
        'shrink-0 cursor-pointer',
        'bg-input/50 dark:bg-input/70 text-foreground hover:bg-input/80 dark:hover:bg-input aria-expanded:bg-input/80 dark:aria-expanded:bg-input',
        className,
      )}
      {...props}
    >
      <ArrowUpDownIcon
        aria-hidden
        data-icon="inline-start"
        className={cn('size-4 text-foreground/70')}
      />
      <span aria-hidden>{label}</span>
    </Button>
  );
}
