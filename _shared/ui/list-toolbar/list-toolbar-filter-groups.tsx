'use client';

import { useRef, type ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import {
  SCROLL_FADE_CLASS_NAME,
  useScrollEdges,
} from '@/_shared/lib/use-scroll-edges';

/**
 * 필터 줄의 그룹 버튼 자리 (md 이상). 넘치면 이 자리만 가로 스크롤하고 ⚙는 고정이다.
 * p-1 -m-1: 포커스 링이 스크롤 영역에 잘리지 않게
 */
export function ListToolbarFilterGroups({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const edges = useScrollEdges(ref);

  return (
    <div
      ref={ref}
      data-slot="list-toolbar-filter-groups"
      data-fade-start={edges.start || undefined}
      data-fade-end={edges.end || undefined}
      className={cn(
        '-m-1 flex min-w-0 items-center gap-2 overflow-x-auto p-1 no-scrollbar max-md:hidden',
        SCROLL_FADE_CLASS_NAME,
      )}
    >
      {children}
    </div>
  );
}
