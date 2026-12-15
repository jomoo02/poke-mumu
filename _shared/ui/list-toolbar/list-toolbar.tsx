import type { ComponentProps } from 'react';

import { cn } from '@/_shared/lib/cn';

import { COUNT_CLASS_NAME } from './list-toolbar-layout';

/**
 * 목록 페이지 툴바 (컴파운드). Root는 줄바꿈하는 flex 그릇일 뿐이고, 폭은 각 부품이 가진다.
 * 순서는 쓰는 쪽이 정한다: 쓴 순서가 곧 화면·키보드·스크린리더 순서다.
 * 흔한 조립 (기술 목록):
 *   <ListToolbar>
 *     <ListToolbarSearch />                      검색 (md 미만 남는 폭 · md 이상 한 줄 전체)
 *     <ListToolbarFilters>⚙ <ListToolbarFilterGroups>…</ListToolbarFilterGroups></ListToolbarFilters>
 *     <ListToolbarSummary><ListToolbarCount /><ListToolbarDivider />정렬</ListToolbarSummary>
 *     <ListToolbarChips>칩</ListToolbarChips>   한 줄 전체
 *   </ListToolbar>
 *   md 미만  [🔍 검색 ·········][⚙] / [칩] / 기술 94개 ······ 이름순 ⌄
 *   md 이상  [🔍 검색 ················] / [⚙][타입 ⌄][분류 ⌄ ←스크롤] ···· 기술/94개 | 이름순 ⌄ / [칩]
 * 필터가 없으면 Filters·Chips를 넣지 않는다 ([🔍 검색 ·····] / ······ 개수 | 정렬).
 * 높이: md 미만 검색·⚙ 44px (손가락), md 이상 40px
 */
function ListToolbar({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="list-toolbar"
      className={cn(
        'flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2.5',
        className,
      )}
      {...props}
    />
  );
}

// 필터 줄: ⚙ (고정) + ListToolbarFilterGroups (md 이상, 넘치면 그 자리만 스크롤).
// md 미만은 ⚙만 보여 검색 옆에 붙고, md 이상은 검색 아래 둘째 줄에서 개수·정렬 앞 남는 폭을 쓴다
function ListToolbarFilters({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="list-toolbar-filters"
      className={cn(
        'flex shrink-0 items-center gap-2 md:min-w-0 md:flex-1',
        className,
      )}
      {...props}
    />
  );
}

// 개수 · 정렬. md 이상은 둘째 줄(필터 줄) 오른쪽 끝.
// md 미만은 칩 아래 맨 끝 줄(목록 바로 위 머리말)로 내린다: 화면 구간마다 순서가 달라 DOM 순서로는 못 정해 order로 둔다
function ListToolbarSummary({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="list-toolbar-summary"
      className={cn(
        'flex min-w-0 items-center justify-between gap-4 md:ml-auto md:shrink-0 md:justify-end',
        'max-md:order-last max-md:basis-full',
        className,
      )}
      {...props}
    />
  );
}

interface ListToolbarCountProps {
  // 대상 ('기술') · 값 ('902개')
  subject: string;
  value: string;
  // 스크린리더에만 붙이는 글자 (지금 정렬 이름: 정렬은 개수를 바꾸지 않아 따로 읽히지 않는다)
  srSuffix?: string;
}

// 결과 개수. 바뀌면 스크린리더가 읽는다 (aria-live)
function ListToolbarCount({ subject, value, srSuffix }: ListToolbarCountProps) {
  return (
    <p
      aria-live="polite"
      data-slot="list-toolbar-count"
      className={cn(
        COUNT_CLASS_NAME,
        'font-medium text-foreground/70 md:font-normal',
      )}
    >
      <span className="md:block">{subject}</span>{' '}
      <span className="md:block">{value}</span>
      {srSuffix !== undefined && (
        <span className="sr-only">{`, ${srSuffix}`}</span>
      )}
    </p>
  );
}

// 개수와 정렬 사이 세로 구분선 (md 이상)
function ListToolbarDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      data-slot="list-toolbar-divider"
      className={cn('h-7 w-px bg-border max-md:hidden', className)}
    />
  );
}

// 고른 필터 칩 줄 (한 줄 전체). 칩이 없을 때는 지우지 말고 hidden으로 숨긴다:
// 마지막 칩을 지운 뒤 포커스를 ⚙로 옮기는 칩 줄이 남아 있어야 해서
function ListToolbarChips({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="list-toolbar-chips"
      className={cn('min-w-0 basis-full', className)}
      {...props}
    />
  );
}

export {
  ListToolbar,
  ListToolbarChips,
  ListToolbarCount,
  ListToolbarDivider,
  ListToolbarFilters,
  ListToolbarSummary,
};
