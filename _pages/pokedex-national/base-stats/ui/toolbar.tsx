'use client';

import { useCallback, useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  AllFilter,
  FilterChipGroup,
  FilterPopovers,
} from '@/_shared/ui/filter';
import {
  ListToolbar,
  ListToolbarChips,
  ListToolbarCount,
  ListToolbarDivider,
  ListToolbarFilterGroups,
  ListToolbarFilters,
  ListToolbarSearch,
  ListToolbarSummary,
} from '@/_shared/ui/list-toolbar';
import { SortPanel } from '@/_shared/ui/sort-menu';

import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  type PokeSort,
  type SortKey,
  type SortOrder,
} from '../model/sort';
import { usePokeFilterView } from './use-poke-filter-view';

// 정렬 상태와 바꾸기 (useSortParam 값을 그대로 넘긴다)
interface ToolbarSort {
  sortState: PokeSort;
  onSelectKey: (key: SortKey) => void;
  onSelectOrder: (order: SortOrder) => void;
}

interface ToolbarProps {
  // 지금 결과 수 (개수 줄 · 필터 시트의 'N마리 보기')
  resultCount: number;
  sort: ToolbarSort;
}

// 전국도감 종족값 툴바: 공용 배치(ListToolbar)에 도감 필터·정렬·칩을 넣는다
export default function Toolbar({ resultCount, sort }: ToolbarProps) {
  const count = resultCount.toLocaleString('ko-KR');
  const sortLabel = getSortLabel(sort.sortState);
  const filter = usePokeFilterView();
  const { keyword, setKeyword } = useKeywordParam();

  const rootRef = useRef<HTMLDivElement>(null);
  const getFocusRoot = useCallback(() => rootRef.current, []);

  return (
    <ListToolbar ref={rootRef}>
      <ListToolbarSearch
        value={keyword}
        onCommit={setKeyword}
        placeholder={'이\u200B름·도감번호 검색'}
        label="포켓몬 검색 (이름·도감번호)"
      />
      <ListToolbarFilters>
        <AllFilter filter={filter} resultLabel={`${count}마리 보기`} />
        <ListToolbarFilterGroups>
          <FilterPopovers filter={filter} />
        </ListToolbarFilterGroups>
      </ListToolbarFilters>
      <ListToolbarSummary>
        <ListToolbarCount
          subject="포켓몬"
          value={`${count}마리`}
          srSuffix={sortLabel}
        />
        <ListToolbarDivider />
        <SortPanel
          {...sort}
          options={SORT_OPTIONS}
          getOrderOptions={getOrderOptions}
          sortLabel={sortLabel}
        />
      </ListToolbarSummary>
      <ListToolbarChips hidden={filter.selectedItems.length === 0}>
        <FilterChipGroup filter={filter} getFocusRoot={getFocusRoot} />
      </ListToolbarChips>
    </ListToolbar>
  );
}
