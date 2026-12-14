import {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from '@/_shared/ui/data-table';
import {
  FilterToggleButtonSkeleton,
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

import AbilityListSkeleton from './ability-list/skeleton';
import { ABILITY_TABLE_COLUMNS } from './ability-table-columns';

// 화면을 채울 만큼만 그린다 (실제 한 페이지는 PAGE_SIZE개)
const LIST_ROW_COUNT = 10;
const TABLE_ROW_COUNT = 10;

/**
 * PageView와 같은 구조·크기로 자리를 잡는다 (App Shell에 들어가는 로딩 화면).
 * - 툴바: 검색 + 필터(챔피언스에서 처음 등장 토글) / 개수 · 정렬
 * - lg 미만 카드 / lg 이상 표 (머리글은 진짜로)
 */
export default function PageViewSkeleton() {
  return (
    <div className="flex flex-col gap-y-3 md:gap-y-6">
      <span role="status" className="sr-only">
        특성 목록을 불러오는 중
      </span>
      {/* 툴바: 검색 + ⚙·토글 / 개수 · 정렬 (ListToolbar와 같은 부품으로 조립) */}
      <ListToolbar aria-hidden>
        <ListToolbarSearchSkeleton />
        <ListToolbarFilters>
          <FilterTriggerSkeleton />
          <ListToolbarFilterGroups>
            <FilterToggleButtonSkeleton label="챔피언스에서 처음 등장" />
          </ListToolbarFilterGroups>
        </ListToolbarFilters>
        <ListToolbarSummary>
          <ListToolbarCountSkeleton />
          <ListToolbarDivider />
          <ListToolbarSortSkeleton />
        </ListToolbarSummary>
      </ListToolbar>
      <div aria-hidden className="lg:hidden">
        <AbilityListSkeleton count={LIST_ROW_COUNT} />
      </div>
      <div className="hidden lg:block">
        <TableSkeleton columns={ABILITY_TABLE_COLUMNS}>
          <TableHeaderSkeleton columns={ABILITY_TABLE_COLUMNS} />
          <TableRowsSkeleton
            columns={ABILITY_TABLE_COLUMNS}
            rowCount={TABLE_ROW_COUNT}
          />
        </TableSkeleton>
      </div>
    </div>
  );
}
