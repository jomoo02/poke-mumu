'use client';

import { useRef, type ReactNode, type Ref } from 'react';

import { cn } from '@/_shared/lib/cn';
import {
  SCROLL_FADE_CLASS_NAME,
  useScrollEdges,
} from '@/_shared/lib/use-scroll-edges';

import {
  COUNT_SORT_CLASS_NAME,
  SEARCH_BAR_SIZE_CLASS_NAME,
  getToolbarGridClassName,
} from './list-toolbar-layout';
import ListSearchBar from './list-search-bar';

interface ListToolbarProps {
  // 칩을 모두 지운 뒤 포커스를 ⚙로 옮길 때 찾는 영역 (필터가 있는 쪽만 넘긴다)
  ref?: Ref<HTMLDivElement>;
  // 검색창 안내 글자 · 접근 이름 ('기술 검색')
  searchPlaceholder: string;
  searchLabel: string;
  // 통합 필터 ⚙ (AllFilter). 없으면 필터 줄 없이 검색 · 개수|정렬만
  allFilter?: ReactNode;
  // md 이상 그룹 버튼 (FilterPopovers). 넘치면 이 자리만 가로 스크롤하고 ⚙는 고정
  filterGroups?: ReactNode;
  // 개수: 대상('기술') · 값('902개'). md 미만은 한 줄 '기술 902개', md 이상은 두 줄 오른쪽 정렬. 바뀌면 스크린리더가 읽는다
  countSubject: string;
  countValue: string;
  // 지금 정렬 이름. 정렬은 개수를 바꾸지 않아 따로 읽히지 않으므로 개수 알림에 숨김 글자로 붙인다
  sortLabel: string;
  // 정렬 버튼 (SortPanel)
  sort: ReactNode;
  // 고른 필터 칩 줄과 칩이 있는지 (없어도 숨기기만 한다: 마지막 칩을 지운 뒤 포커스를 옮기는 칩 줄이 남아 있어야 해서)
  chips?: ReactNode;
  hasChips?: boolean;
}

/**
 * 목록 페이지 툴바: 검색 + 필터 줄 + 개수·정렬 + 고른 칩. 필터(결과를 줄인다)와 정렬(순서만 바꾼다)을 나눠 둔다.
 *   md 미만                                   md 이상
 *   [🔍 검색 ·····················][⚙²]       [🔍 검색 ······][⚙²][타입 2 ⌄][분류 ⌄ ←스크롤] ···· 기술² | 이름순 ⌄
 *   [불꽃 ✕][물 ✕] ······ 모두 지우기       [불꽃 ✕][물 ✕] 모두 지우기
 *   기술 94개 ··················· 이름순 ⌄
 *   (² md 이상 개수는 두 줄 오른쪽 정렬: '기술' / '94개')
 * 필터가 없으면 [🔍 검색] / 개수 ··· 정렬 (md 이상은 [🔍 검색] ········ 개수 | 정렬).
 * 한 grid로 그린다 (DOM 순서: 검색 → 필터 줄 → 개수·정렬 → 칩). 높이: md 미만 검색·⚙ 44px (손가락), md 이상 검색 40px · 버튼 36px
 */
export default function ListToolbar({
  ref,
  searchPlaceholder,
  searchLabel,
  allFilter,
  filterGroups,
  countSubject,
  countValue,
  sortLabel,
  sort,
  chips,
  hasChips = false,
}: ListToolbarProps) {
  const filterGroupsRef = useRef<HTMLDivElement>(null);
  const filterGroupsEdges = useScrollEdges(filterGroupsRef);

  const hasFilters = allFilter !== undefined;

  return (
    <div ref={ref} className={getToolbarGridClassName(hasFilters)}>
      <ListSearchBar
        placeholder={searchPlaceholder}
        label={searchLabel}
        className={SEARCH_BAR_SIZE_CLASS_NAME}
      />
      {hasFilters && (
        // 필터 줄: ⚙는 고정 (모든 그룹의 입구 · 전체 개수 배지 · 칩을 다 지운 뒤 포커스 자리)
        <div className="flex min-w-0 items-center gap-2">
          {allFilter}
          {filterGroups !== undefined && (
            // 그룹 버튼만 넘치면 가로 스크롤. p-1 -m-1: 포커스 링이 스크롤 영역에 잘리지 않게
            <div
              ref={filterGroupsRef}
              data-fade-start={filterGroupsEdges.start || undefined}
              data-fade-end={filterGroupsEdges.end || undefined}
              className={cn(
                '-m-1 flex min-w-0 items-center gap-2 overflow-x-auto p-1 no-scrollbar max-md:hidden',
                SCROLL_FADE_CLASS_NAME,
              )}
            >
              {filterGroups}
            </div>
          )}
        </div>
      )}
      {/* 개수 · 정렬: md 미만은 맨 아래 머리말 줄, md 이상은 첫 줄 오른쪽 끝 */}
      <div className={COUNT_SORT_CLASS_NAME}>
        {/* md 이상 두 줄(20px × 2)은 검색창 높이 40px과 같아 첫 줄 높이를 늘리지 않는다 */}
        <p
          aria-live="polite"
          className="shrink-0 text-sm md:text-right font-medium md:font-normal text-foreground/70"
        >
          <span className="md:block">{countSubject}</span>{' '}
          <span className="md:block">{countValue}</span>
          {/* 화면에는 정렬 버튼이 이미 보여 주므로 스크린리더에만 */}
          <span className="sr-only">{`, ${sortLabel}`}</span>
        </p>
        <div aria-hidden className={cn('h-7 w-px bg-border max-md:hidden')} />
        {sort}
      </div>
      {chips !== undefined && (
        <div className={cn('col-span-full min-w-0', !hasChips && 'hidden')}>
          {chips}
        </div>
      )}
    </div>
  );
}
