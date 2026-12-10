import { cn } from '@/_shared/lib/cn';
import { Skeleton, SkeletonLine } from '@/_shared/ui/skeleton';

import {
  COUNT_SORT_CLASS_NAME,
  SEARCH_BAR_SIZE_CLASS_NAME,
  getToolbarGridClassName,
} from './list-toolbar-layout';

interface ListToolbarSkeletonProps {
  // md 이상 그룹 버튼 수. 넘기지 않으면 필터 줄이 없는 툴바 (⚙도 없다)
  filterGroupCount?: number;
}

/**
 * ListToolbar와 같은 grid로 자리를 잡는다. 칩 줄은 고른 필터가 있을 때만이라 그리지 않는다.
 *   md 미만: [검색 ······][⚙] / 개수 ······ 정렬
 *   md 이상: [검색][⚙][타입][분류] ······ 개수(두 줄) | 정렬
 */
export default function ListToolbarSkeleton({
  filterGroupCount,
}: ListToolbarSkeletonProps) {
  const hasFilters = filterGroupCount !== undefined;

  return (
    <div aria-hidden className={getToolbarGridClassName(hasFilters)}>
      <Skeleton className={cn(SEARCH_BAR_SIZE_CLASS_NAME, 'rounded-4xl')} />
      {hasFilters && (
        // 필터 줄: ⚙ (md 미만 44px · md 이상 40px) + md 이상 그룹 버튼
        <div className={cn('flex min-w-0 items-center gap-2')}>
          <Skeleton
            className={cn('size-11 shrink-0 rounded-full md:size-10')}
          />
          {/* 그룹 버튼: 넘치면 잘라 낸다 (실제 툴바는 이 자리만 가로 스크롤) */}
          <div className="flex min-w-0 gap-2 overflow-hidden max-md:hidden">
            {Array.from({ length: filterGroupCount }, (_, index) => (
              <Skeleton
                key={index}
                className={cn('h-10 w-19.5 shrink-0 rounded-full')}
              />
            ))}
          </div>
        </div>
      )}
      {/* 개수 · 정렬: md 미만 정렬 트리거 높이 h-8.5, md 이상 두 줄 개수 높이 h-10 */}
      <div className={cn(COUNT_SORT_CLASS_NAME, 'h-8.5 text-sm md:h-10')}>
        {/* 개수: 대상 · 값. md 미만 한 줄, md 이상 두 줄 오른쪽 정렬 (ListToolbar와 같은 모양) */}
        <div className="flex gap-1 md:flex-col md:items-end md:gap-0">
          <SkeletonLine className={cn('w-8')} />
          <SkeletonLine className={cn('w-12')} />
        </div>
        <div aria-hidden className={cn('h-7 w-px bg-border max-md:hidden')} />
        <SkeletonLine className={cn('w-16')} />
      </div>
    </div>
  );
}
