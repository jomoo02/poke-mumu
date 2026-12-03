'use client';

import { useState, type ReactNode } from 'react';

import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/_shared/ui/drawer';

import { FilterActions, type FilterActionsProps } from './filter-actions';
import { FilterTrigger } from './filter-trigger';

interface FilterDrawerProps extends FilterActionsProps {
  // 제목·트리거 접근 이름 ('필터')
  title: string;
  selectedCount: number;
  // 이 드로어를 쓰는 화면 구간. 벗어나면 닫는다 (트리거가 숨으므로)
  media: string;
  // 트리거 크기·숨김 (예: 'size-11 md:hidden')
  triggerClassName?: string;
  // 스크롤 영역 안 내용
  children: ReactNode;
}

// 아래 드로어 (높이는 내용만큼, 화면 85%까지, 안에서 스크롤. 끌어 내려 닫기) + [⚙] 트리거
export function FilterDrawer({
  title,
  selectedCount,
  media,
  triggerClassName,
  children,
  ...actions
}: FilterDrawerProps) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(media, open, () => setOpen(false));

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger
        render={
          <FilterTrigger
            title={title}
            selectedCount={selectedCount}
            className={triggerClassName}
          />
        }
      />
      <DrawerContent className="max-w-160 rounded-t-3xl rounded-b-none [--drawer-inset:0px] data-[swipe-axis=y]:[--drawer-content-max-height:85dvh] sm:mx-auto">
        <DrawerHeader className="pb-4">
          <DrawerTitle className="text-xl font-semibold">{title}</DrawerTitle>
        </DrawerHeader>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar px-6">
          {children}
        </div>
        <DrawerFooter className="flex-row px-6 pt-4">
          <FilterActions
            {...actions}
            renderClose={(button) => <DrawerClose render={button} />}
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
