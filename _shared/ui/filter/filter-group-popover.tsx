'use client';

import { useState, type ReactNode } from 'react';

import { MD_QUERY } from '@/_shared/lib/breakpoint';
import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import { Popover, PopoverContent, PopoverTrigger } from '@/_shared/ui/popover';

import { FilterChoicePlaceContext } from './filter-choice';
import { FilterGroupTrigger } from './filter-trigger';

interface FilterGroupPopoverProps {
  // 그룹 이름 ('타입'). 버튼 글자·팝오버 접근 이름
  title: string;
  selectedCount: number;
  // 그 그룹의 선택지 (FilterChoiceGrid · FilterChoiceWrap)
  children: ReactNode;
}

/**
 * md 이상 [타입 ⌄] 버튼 아래 팝오버 (그 그룹 선택지만, 제목·초기화 없음. 바깥을 누르거나 Esc로 닫는다).
 * 폭은 안의 선택지 배열이 정한다. md 미만에서는 트리거를 숨기고, 열린 채로 md 미만이 되면 닫는다.
 * modal: 열린 동안 페이지 스크롤·바깥 조작을 막는다 (정렬 메뉴와 같다)
 */
export function FilterGroupPopover({
  title,
  selectedCount,
  children,
}: FilterGroupPopoverProps) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(MD_QUERY, open, () => setOpen(false));

  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger
        render={
          <FilterGroupTrigger
            title={title}
            selectedCount={selectedCount}
            className="max-md:hidden"
          />
        }
      />
      <PopoverContent aria-label={title} className="w-auto p-4">
        <FilterChoicePlaceContext value="popover">
          {children}
        </FilterChoicePlaceContext>
      </PopoverContent>
    </Popover>
  );
}
