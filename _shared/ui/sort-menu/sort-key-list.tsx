import { CheckIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

import type { SortKeySelectProps } from './sort-props';

/**
 * 드로어의 기준 목록 (1열 버튼). 고른 줄은 오른쪽 ✓.
 * 방향은 정렬 줄의 [오름차순 | 내림차순]에서 고르므로 여기에는 없다
 */
export default function SortKeyList<K extends string>({
  value,
  options,
  onSelect,
}: SortKeySelectProps<K>) {
  return (
    <div className="flex flex-col">
      {options.map(({ key, label }) => {
        const isSelected = key === value;

        return (
          <Button
            key={key}
            variant="ghost"
            aria-pressed={isSelected}
            onClick={() => onSelect(key)}
            className={cn(
              'flex h-12 w-full cursor-pointer flex-row items-center justify-between gap-x-3.5 rounded-xl px-3 py-2 text-md transition-none',
              'hover:bg-accent dark:hover:bg-accent active:not-aria-[haspopup]:translate-y-0',
            )}
          >
            <span className="block min-w-0 truncate text-left">{label}</span>
            {isSelected && (
              <CheckIcon aria-hidden className="size-4.75 shrink-0" />
            )}
          </Button>
        );
      })}
    </div>
  );
}
