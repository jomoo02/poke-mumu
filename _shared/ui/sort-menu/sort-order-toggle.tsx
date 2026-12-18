'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';

import { cn } from '@/_shared/lib/cn';

import type { SortOrder } from '@/_shared/ui/data-table';

import type { SortOrderToggleProps } from './sort-props';

/**
 * 정렬 방향 2칸 [오름차순 | 내림차순]: 늘 보이고, 글자는 줄이지 않는다.
 * 라디오 그룹이라 ←→로 옮기면 바로 고른다. 켜진 칸은 배경·굵기로 구분한다 (색만으로 구분하지 않는다)
 */
function SortOrderToggle({
  value,
  options,
  onSelect,
  label = '정렬 방향',
}: SortOrderToggleProps) {
  return (
    <RadioGroupPrimitive<SortOrder>
      value={value}
      onValueChange={(next) => onSelect(next)}
      aria-label={label}
      data-slot="sort-order-toggle"
      className={cn('flex h-10 shrink-0 items-center rounded-4xl bg-muted p-1')}
    >
      {options.map(({ order, label: orderLabel }) => (
        <RadioPrimitive.Root
          key={order}
          value={order}
          className={cn(
            'flex h-full cursor-pointer rounded-4xl items-center px-3 text-sm font-medium whitespace-nowrap text-foreground/70 outline-none select-none',
            'focus-visible:ring-3 focus-visible:ring-ring/50',
            'data-checked:bg-background dark:data-checked:bg-input/50 data-checked:font-semibold data-checked:text-foreground data-checked:shadow-xs',
          )}
        >
          {orderLabel}
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  );
}

export { SortOrderToggle };
