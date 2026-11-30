'use client';

import { useRef, useState } from 'react';

import { cn } from '@/_shared/lib/cn';
import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import { Button } from '@/_shared/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/_shared/ui/dialog';

import { MD_QUERY } from '../../lib/breakpoint';
import { useFilterParam } from '../../model/filter';
import AllFilterBody from './all-filter-body';
import AllFilterTrigger from './all-filter-trigger';
import { ALL_FILTER_TITLE, type AllFilterProps } from './filter-props';

// md 이상: 가운데 다이얼로그 (폭 512, 높이는 화면 85%까지, 안에서 스크롤). 타일 한 줄 5개
export default function AllFilterDialog({
  resultLabel,
  filterCounts,
}: AllFilterProps) {
  const [open, setOpen] = useState(false);
  const { selectedItems, resetFilters, isFilterActive } = useFilterParam();
  // 초기화하면 그 버튼이 막혀 포커스를 잃으므로 '보기'로 옮긴다
  const doneRef = useRef<HTMLButtonElement>(null);

  useCloseOutsideMedia(MD_QUERY, open, () => setOpen(false));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <AllFilterTrigger
            selectedCount={selectedItems.length}
            className="max-md:hidden"
          />
        }
      />
      <DialogContent className={cn('flex max-h-[85dvh] flex-col sm:max-w-lg')}>
        <DialogHeader>
          <DialogTitle className={cn('text-xl font-semibold')}>
            {ALL_FILTER_TITLE}
          </DialogTitle>
        </DialogHeader>
        <AllFilterBody
          filterCounts={filterCounts}
          tileGridClassName={cn('grid-cols-5')}
        />
        {/* [초기화][N개 보기]. 고르는 즉시 반영되므로 '보기'는 닫기만 한다 */}
        <DialogFooter className="flex-row sm:justify-stretch">
          <Button
            variant="secondary"
            disabled={!isFilterActive}
            onClick={() => {
              resetFilters();
              doneRef.current?.focus();
            }}
            className="h-12 cursor-pointer rounded-lg px-6 text-base"
          >
            초기화
          </Button>
          <DialogClose
            render={
              <Button
                ref={doneRef}
                className="h-12 flex-1 cursor-pointer rounded-lg text-base"
              >
                {resultLabel}
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
