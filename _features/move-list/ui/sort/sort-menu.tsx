'use client';

import { useState } from 'react';

import { cn } from '@/_shared/lib/cn';
import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/_shared/ui/dropdown-menu';

import { MD_QUERY } from '../../lib/breakpoint';
import { getSortLabel } from '../../model/sort';
import { getSortItems, selectSortItem } from './sort-items';
import type { SortProps } from './sort-props';
import SortTrigger from './sort-trigger';

/**
 * md 이상: 버튼 아래 메뉴 (오른쪽 끝 버튼이라 오른쪽에 맞춘다). 항목은 ↑↓로 옮기고 Tab은 닫고 나간다.
 * 골라도 닫지 않는다 (고른 줄을 다시 눌러 방향을 바꿀 수 있게)
 */
export default function SortMenu(props: SortProps) {
  const { sortState } = props;
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(MD_QUERY, open, () => setOpen(false));

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <SortTrigger
            label={getSortLabel(sortState)}
            className="max-md:hidden"
          />
        }
      />
      <DropdownMenuContent
        align="end"
        aria-label="정렬"
        className="w-62 px-2 py-2.5"
      >
        {/* 같은 값을 다시 골라도 onValueChange가 불린다 → 방향 반전 */}
        <DropdownMenuRadioGroup
          value={sortState.sort}
          onValueChange={(key) => selectSortItem(key, props)}
        >
          {getSortItems(sortState).map(
            ({ key, label, isSelected, orderLabel, accessibleLabel }) => (
              <DropdownMenuRadioItem
                key={key}
                value={key}
                // 글자로 찾기(typeahead)는 이름만
                label={label}
                aria-label={accessibleLabel}
                className={cn(
                  'cursor-pointer rounded-xl py-2 pr-11 pl-3 text-md',
                  '**:data-[slot=dropdown-menu-radio-item-indicator]:right-3 [&_svg]:size-4.75!',
                  isSelected ? 'h-15' : 'h-11',
                )}
              >
                <span aria-hidden className="flex min-w-0 flex-col text-left">
                  <span className="block truncate">{label}</span>
                  {orderLabel && (
                    <span className="block truncate text-sm font-medium text-foreground/70!">
                      {orderLabel}
                    </span>
                  )}
                </span>
              </DropdownMenuRadioItem>
            ),
          )}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
