'use client';

import { useState, type ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import { Popover, PopoverContent, PopoverTrigger } from '@/_shared/ui/popover';

import { FilterGroupTrigger } from './filter-trigger';

interface FilterGroupPopoverProps {
  // 그룹 이름 ('타입'). 버튼 글자·팝오버 접근 이름
  title: string;
  selectedCount: number;
  // 이 팝오버를 쓰는 화면 구간. 벗어나면 닫는다 (트리거가 숨으므로)
  media: string;
  // 트리거 숨김 (예: 'max-md:hidden')
  triggerClassName?: string;
  // 팝오버 폭 (w-N)
  className?: string;
  children: ReactNode;
}

/**
 * [타입 ⌄] 버튼 아래 팝오버 (그 그룹 선택지만, 제목·초기화 없음. 바깥을 누르거나 Esc로 닫는다).
 * modal: 열린 동안 페이지 스크롤·바깥 조작을 막는다 (정렬 팝오버와 같다)
 */
export function FilterGroupPopover({
  title,
  selectedCount,
  media,
  triggerClassName,
  className,
  children,
}: FilterGroupPopoverProps) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(media, open, () => setOpen(false));

  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger
        render={
          <FilterGroupTrigger
            title={title}
            selectedCount={selectedCount}
            className={triggerClassName}
          />
        }
      />
      <PopoverContent aria-label={title} className={cn('p-2.5', className)}>
        {children}
      </PopoverContent>
    </Popover>
  );
}
