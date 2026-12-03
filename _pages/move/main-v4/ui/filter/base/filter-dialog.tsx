'use client';

import { useState, type ReactNode } from 'react';

import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/_shared/ui/dialog';

import { FilterActions, type FilterActionsProps } from './filter-actions';
import { FilterTrigger } from './filter-trigger';

interface FilterDialogProps extends FilterActionsProps {
  // 제목·트리거 접근 이름 ('필터')
  title: string;
  selectedCount: number;
  // 이 다이얼로그를 쓰는 화면 구간. 벗어나면 닫는다 (트리거가 숨으므로)
  media: string;
  // 트리거 크기·숨김 (예: 'max-md:hidden')
  triggerClassName?: string;
  // 스크롤 영역 안 내용
  children: ReactNode;
}

// 가운데 다이얼로그 (폭 448, 높이는 화면 85%까지, 안에서 스크롤) + [⚙] 트리거
export function FilterDialog({
  title,
  selectedCount,
  media,
  triggerClassName,
  children,
  ...actions
}: FilterDialogProps) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(media, open, () => setOpen(false));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <FilterTrigger
            title={title}
            selectedCount={selectedCount}
            className={triggerClassName}
          />
        }
      />
      <DialogContent className="flex max-h-[85dvh] flex-col sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
        </DialogHeader>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar px-1 -mx-1">
          {children}
        </div>
        <DialogFooter className="flex-row sm:justify-stretch">
          <FilterActions
            {...actions}
            renderClose={(button) => <DialogClose render={button} />}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
