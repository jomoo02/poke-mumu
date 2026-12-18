'use client';

import { useState } from 'react';

import { cn } from '@/_shared/lib/cn';
import { useCloseOutsideMedia } from '@/_shared/lib/use-close-outside-media';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/_shared/ui/drawer';

import { MAX_MD_QUERY } from '@/_shared/lib/breakpoint';

import SortKeyList from './sort-key-list';
import type { SortKeyPanelProps } from './sort-props';
import SortKeyTrigger from './sort-key-trigger';

// md 미만: 기준 드로어. 고르면 닫는다 (방향은 정렬 줄에서 따로 고른다). 끌어 내리기·바깥 누르기로도 닫는다
export default function SortKeyDrawer<K extends string>({
  value,
  options,
  label,
  onSelect,
}: SortKeyPanelProps<K>) {
  const [open, setOpen] = useState(false);

  useCloseOutsideMedia(MAX_MD_QUERY, open, () => setOpen(false));

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger
        render={<SortKeyTrigger label={label} className={cn('md:hidden')} />}
      />
      <DrawerContent
        className={cn(
          'max-w-160 rounded-t-3xl rounded-b-none [--drawer-inset:0px] sm:mx-auto',
        )}
      >
        <DrawerHeader className="pb-4">
          <DrawerTitle className={cn('text-xl font-semibold')}>
            정렬 기준
          </DrawerTitle>
        </DrawerHeader>
        {/* 바닥에 붙으므로 아래 여백에 홈 표시줄 영역을 더한다 */}
        <div
          className={cn(
            'flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar px-3 pt-1 pb-[calc(1rem+env(safe-area-inset-bottom))]',
          )}
        >
          <SortKeyList
            value={value}
            options={options}
            onSelect={(key) => {
              onSelect(key);
              setOpen(false);
            }}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
