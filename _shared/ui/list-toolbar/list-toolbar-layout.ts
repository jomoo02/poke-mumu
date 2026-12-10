import { cn } from '@/_shared/lib/cn';

// 툴바 grid (ListToolbar · 스켈레톤). 필터 줄이 있는지에 따라 열이 다르다
//   필터 있음  md 미만: 2열 [검색 | ⚙]            md 이상: 3열 [검색(고정 폭) | 필터 줄(남는 폭) | 개수·정렬]
//   필터 없음  md 미만: 1열 [검색]                md 이상: 2열 [검색(고정 폭) | 개수·정렬(남는 폭, 오른쪽 끝)]
// 개수·정렬은 md 미만에서 order-last로 맨 아래 줄(목록 바로 위 머리말)
const TOOLBAR_GRID_BASE_CLASS_NAME = cn(
  'grid min-w-0 items-center gap-x-2 gap-y-2.5',
);

const TOOLBAR_GRID_COLS_CLASS_NAME = {
  withFilters: cn(
    'grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[auto_minmax(0,1fr)_auto]',
  ),
  withoutFilters: cn('grid-cols-1 md:grid-cols-[auto_minmax(0,1fr)]'),
};

const getToolbarGridClassName = (hasFilters: boolean) =>
  cn(
    TOOLBAR_GRID_BASE_CLASS_NAME,
    TOOLBAR_GRID_COLS_CLASS_NAME[hasFilters ? 'withFilters' : 'withoutFilters'],
  );

// 검색창 크기: md 미만 44px·남는 폭, md 이상 40px·고정 폭
const SEARCH_BAR_SIZE_CLASS_NAME = cn('h-11 min-w-0 md:h-10 md:w-64 lg:w-80');

// 개수·정렬 줄: md 미만은 맨 아래 머리말 줄(줄 전체), md 이상은 첫 줄 오른쪽 끝
const COUNT_SORT_CLASS_NAME = cn(
  'flex min-w-0 items-center justify-between gap-3 md:justify-end',
  'max-md:order-last max-md:col-span-full',
);

export {
  COUNT_SORT_CLASS_NAME,
  SEARCH_BAR_SIZE_CLASS_NAME,
  getToolbarGridClassName,
};
