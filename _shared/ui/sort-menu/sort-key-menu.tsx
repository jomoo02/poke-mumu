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

import type { SortKeyPanelProps } from './sort-props';
import SortKeyTrigger from './sort-key-trigger';

// 메뉴 트리거가 보이는 구간: md 이상 ~ lg 미만 (lg 이상은 정렬 줄이 숨고 표 머리글로 정렬한다)
const MD_TO_LG_QUERY = '(min-width: 768px) and (max-width: 1023px)';

/**
 * md~lg: 버튼 아래 메뉴 (정렬 줄 왼쪽 끝 버튼이라 왼쪽에 맞춘다). 항목은 ↑↓로 옮기고 Tab은 닫고 나간다.
 * 고르면 닫는다 (방향은 정렬 줄에서 따로 고른다)
 */
export default function SortKeyMenu<K extends string>({
  value,
  options,
  label,
  onSelect,
}: SortKeyPanelProps<K>) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(MD_TO_LG_QUERY, open, () => setOpen(false));

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={<SortKeyTrigger label={label} className="max-md:hidden" />}
      />
      <DropdownMenuContent
        align="start"
        aria-label="정렬 기준"
        className="w-56 px-2 py-2.5"
      >
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            // 메뉴 값은 타입을 잃어 기준 목록에서 다시 찾는다
            const option = options.find(({ key }) => key === next);

            if (option) {
              onSelect(option.key);
            }

            setOpen(false);
          }}
        >
          {options.map(({ key, label: optionLabel }) => (
            <DropdownMenuRadioItem
              key={key}
              value={key}
              label={optionLabel}
              className={cn(
                'h-11 cursor-pointer rounded-xl py-2 pr-11 pl-3 text-md',
                '**:data-[slot=dropdown-menu-radio-item-indicator]:right-3 [&_svg]:size-4.75!',
              )}
            >
              <span className="block min-w-0 truncate text-left">
                {optionLabel}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
