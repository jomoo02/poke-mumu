import {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from '@/_shared/ui/data-table';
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

// 필터 그룹·이름만 (훅이 없는 파일에서 읽는다: 서버에서 그리는 로딩 화면)
import {
  POKE_FILTER_GROUPS,
  POKE_FILTER_GROUP_TITLE,
} from '../model/filter/filter-option';
import PokedexCardListSkeleton from './pokedex-card-list/skeleton';
import { POKEDEX_TABLE_COLUMNS } from './pokedex-table-columns';

// 화면을 채울 만큼만 그린다 (실제 한 페이지는 PAGE_SIZE개)
const CARD_COUNT = 4;
const TABLE_ROW_COUNT = 10;

/**
 * PageView와 같은 구조·크기로 자리를 잡는다 (App Shell에 들어가는 로딩 화면).
 * PageView는 검색·필터·정렬·페이지를 URL에서 읽어, 링크마다 다른 그 부분은 shell에 들어갈 수 없다.
 * 그래서 shell은 캐시된 포켓몬 목록(props) + 이 skeleton이고, URL을 읽은 화면은 이동 직후 그 자리에 바뀐다.
 * - 툴바: 검색 + 필터 / 개수 · 정렬. 칩 줄은 고른 필터가 있을 때만이라 그리지 않는다
 * - lg 미만 카드 / lg 이상 표 (머리글은 진짜로)
 */
export default function PageViewSkeleton() {
  return (
    <div className="flex flex-col gap-y-3 md:gap-y-6">
      <span role="status" className="sr-only">
        포켓몬 목록을 불러오는 중
      </span>
      {/* 툴바: 검색 + 필터 줄 / 개수 · 정렬 (ListToolbar와 같은 부품으로 조립). 칩 줄은 고른 필터가 있을 때만이라 그리지 않는다 */}
      <ListToolbar aria-hidden>
        <ListToolbarSearchSkeleton />
        <ListToolbarFilters>
          <FilterTriggerSkeleton />
          <ListToolbarFilterGroups>
            {POKE_FILTER_GROUPS.map((group) => (
              <FilterGroupTriggerSkeleton
                key={group}
                title={POKE_FILTER_GROUP_TITLE[group]}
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
      <div aria-hidden className="contents">
        <div className="lg:hidden">
          <PokedexCardListSkeleton count={CARD_COUNT} />
        </div>
        <div className="hidden lg:block">
          <TableSkeleton columns={POKEDEX_TABLE_COLUMNS}>
            <TableHeaderSkeleton columns={POKEDEX_TABLE_COLUMNS} />
            <TableRowsSkeleton
              columns={POKEDEX_TABLE_COLUMNS}
              rowCount={TABLE_ROW_COUNT}
            />
          </TableSkeleton>
        </div>
      </div>
    </div>
  );
}
