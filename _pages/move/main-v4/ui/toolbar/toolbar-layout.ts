import { cn } from '@/_shared/lib/cn';

// 툴바 grid (Toolbar · 스켈레톤)
//   md 미만: 2열 [검색 | ⚙], 개수·정렬은 order-last로 맨 아래 줄
//   md 이상: 3열 [검색(고정 폭) | 필터 줄(남는 폭) | 개수·정렬]
export const TOOLBAR_GRID_CLASS_NAME = cn(
  'grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2.5',
  'md:grid-cols-[auto_minmax(0,1fr)_auto] ',
);

// 검색창 크기: md 미만 44px·남는 폭, md 이상 40px·고정 폭
export const SEARCH_BAR_SIZE_CLASS_NAME = cn(
  'h-11 min-w-0 md:h-10 md:w-64 lg:w-80',
);

// 개수·정렬 줄: md 미만은 맨 아래 머리말 줄(2칸 차지), md 이상은 첫 줄 오른쪽 끝
export const COUNT_SORT_CLASS_NAME = cn(
  'flex min-w-0 items-center justify-between gap-3',
  'max-md:order-last max-md:col-span-2',
);
