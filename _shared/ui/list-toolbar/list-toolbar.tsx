import type { ComponentProps } from 'react';

import { cn } from '@/_shared/lib/cn';

/**
 * 목록 페이지 툴바 (컴파운드). Root는 줄바꿈하는 flex 그릇일 뿐이고, 폭은 각 부품이 가진다.
 * 순서는 쓰는 쪽이 정한다: 쓴 순서가 곧 화면·키보드·스크린리더 순서다.
 * 흔한 조립 (기술 목록):
 *   <ListToolbar>
 *     <ListToolbarSearch />                      검색 (md 미만 남는 폭 · md 이상 고정 폭)
 *     <ListToolbarFilters>⚙ <ListToolbarFilterGroups>…</ListToolbarFilterGroups></ListToolbarFilters>
 *     <ListToolbarCount />                       결과 수 알림 (보이지 않음)
 *     <ListToolbarChips>칩</ListToolbarChips>   한 줄 전체
 *     <SortBar>…</SortBar>                       lg 미만 정렬 줄 (sort-menu), 칩 뒤 맨 끝 줄
 *   </ListToolbar>
 *   md 미만  [🔍 검색 ·········][⚙] / [칩] / 이름 ⌄ ······ [오름차순 | 내림차순]
 *   md~lg    [🔍 검색][⚙][타입 ⌄][분류 ⌄ ←스크롤] / [칩] / 이름 ⌄ ······ [오름차순 | 내림차순]
 *   lg 이상  [🔍 검색][⚙][타입 ⌄][분류 ⌄ ←스크롤] / [칩]   (정렬은 표 머리글)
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
// md 미만은 ⚙만 보여 검색 옆에 붙고, md 이상은 검색 뒤 남는 폭을 쓴다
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

interface ListToolbarCountProps {
  // 대상 ('기술') · 값 ('902개')
  subject: string;
  value: string;
  // 뒤에 붙여 읽는 글자 (지금 정렬 이름: 정렬은 개수를 바꾸지 않아 따로 읽히지 않는다)
  suffix?: string;
}

// 결과 수 알림: 화면에는 보이지 않고, 바뀌면 스크린리더가 읽는다 (aria-live).
// 눈에 보이는 개수는 2026-12-18에 없앴다 (docs/decisions/2026-12-18-list-sort-direction.md)
function ListToolbarCount({ subject, value, suffix }: ListToolbarCountProps) {
  return (
    <p aria-live="polite" data-slot="list-toolbar-count" className="sr-only">
      {`${subject} ${value}${suffix === undefined ? '' : `, ${suffix}`}`}
    </p>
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

export { ListToolbar, ListToolbarChips, ListToolbarCount, ListToolbarFilters };
