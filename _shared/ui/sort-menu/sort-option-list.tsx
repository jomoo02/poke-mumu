import { CheckIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

import { getSortItems, selectSortItem } from './sort-items';
import type { SortPanelProps } from './sort-props';

/**
 * 드로어의 정렬 선택지 (1열 버튼):
 *   이름
 *   위력                    ✓     ← 고른 줄: 이름 아래 작은 글자로 지금 방향
 *   높은 순
 * 방향은 이름 아래(왼쪽)에 둔다: 모바일에서 줄 오른쪽을 엄지로 누르면 오른쪽 글자가 가려서
 */
export default function SortOptionList<K extends string>(
  props: SortPanelProps<K>,
) {
  return (
    <div className="flex flex-col">
      {getSortItems(props).map(
        ({ key, label, isSelected, orderLabel, accessibleLabel }) => (
          <Button
            key={key}
            variant="ghost"
            aria-pressed={isSelected}
            aria-label={accessibleLabel}
            onClick={() => selectSortItem(key, props)}
            className={cn(
              'flex w-full cursor-pointer flex-row items-center justify-between gap-x-3.5 rounded-xl px-3 py-2 text-md transition-none',
              'hover:bg-accent dark:hover:bg-accent active:not-aria-[haspopup]:translate-y-0',
              isSelected ? 'h-16' : 'h-12',
            )}
          >
            <span aria-hidden className="flex min-w-0 flex-col text-left">
              <span className="block truncate">{label}</span>
              {orderLabel && (
                <span className="block truncate text-sm font-medium text-foreground/70">
                  {orderLabel}
                </span>
              )}
            </span>
            {isSelected && (
              <CheckIcon aria-hidden className="size-4.75 shrink-0" />
            )}
          </Button>
        ),
      )}
    </div>
  );
}
