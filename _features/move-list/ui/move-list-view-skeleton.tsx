import { cn } from '@/_shared/lib/cn';
import {
  FilterGroupTriggerSkeleton,
  FilterTriggerSkeleton,
} from '@/_shared/ui/filter';
import {
  ListToolbar,
  ListToolbarCountSkeleton,
  ListToolbarDivider,
  ListToolbarFilterGroups,
  ListToolbarFilters,
  ListToolbarSearchSkeleton,
  ListToolbarSortSkeleton,
  ListToolbarSummary,
} from '@/_shared/ui/list-toolbar';

import { MoveResultViewSkeleton } from './move-result-view';
// 필터 그룹·이름만 (훅이 없는 파일에서 읽는다: 서버에서 그리는 로딩 화면)
import {
  MOVE_FILTER_GROUPS,
  MOVE_FILTER_GROUP_TITLE,
} from '../model/filter/filter-option';

interface MoveListViewSkeletonProps {
  showDescription?: boolean;
}

/**
 * MoveListView와 같은 구조·간격으로 자리를 잡는다 (App Shell에 들어가는 로딩 화면).
 * 툴바·결과는 각각 실제 컴포넌트와 같은 배치 상수·열 설정을 쓰는 스켈레톤
 */
export default function MoveListViewSkeleton({
  showDescription = true,
}: MoveListViewSkeletonProps) {
  return (
    <div className={cn('flex flex-col gap-y-3 md:gap-y-6')}>
      <span role="status" className={cn('sr-only')}>
        기술 목록을 불러오는 중
      </span>
      {/* 툴바: 검색 + 필터 줄 / 개수 · 정렬 (ListToolbar와 같은 부품으로 조립). 칩 줄은 고른 필터가 있을 때만이라 그리지 않는다 */}
      <ListToolbar aria-hidden>
        <ListToolbarSearchSkeleton />
        <ListToolbarFilters>
          <FilterTriggerSkeleton />
          <ListToolbarFilterGroups>
            {MOVE_FILTER_GROUPS.map((group) => (
              <FilterGroupTriggerSkeleton
                key={group}
                title={MOVE_FILTER_GROUP_TITLE[group]}
              />
            ))}
          </ListToolbarFilterGroups>
        </ListToolbarFilters>
        <ListToolbarSummary>
          <ListToolbarCountSkeleton />
          <ListToolbarDivider />
          <ListToolbarSortSkeleton />
        </ListToolbarSummary>
      </ListToolbar>
      <MoveResultViewSkeleton showDescription={showDescription} />
    </div>
  );
}
