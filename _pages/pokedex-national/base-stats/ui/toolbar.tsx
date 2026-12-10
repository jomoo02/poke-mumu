'use client';

import { useCallback, useRef } from 'react';

import {
  AllFilter,
  FilterChipGroup,
  FilterPopovers,
} from '@/_shared/ui/filter';
import { ListToolbar } from '@/_shared/ui/list-toolbar';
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

  const rootRef = useRef<HTMLDivElement>(null);
  const getFocusRoot = useCallback(() => rootRef.current, []);

  return (
    <ListToolbar
      ref={rootRef}
      searchPlaceholder={'이​름·도감번호 검색'}
      searchLabel="포켓몬 검색 (이름·도감번호)"
      allFilter={
        <AllFilter filter={filter} resultLabel={`${count}마리 보기`} />
      }
      filterGroups={<FilterPopovers filter={filter} />}
      countSubject="포켓몬"
      countValue={`${count}마리`}
      sortLabel={sortLabel}
      sort={
        <SortPanel
          {...sort}
          options={SORT_OPTIONS}
          getOrderOptions={getOrderOptions}
          sortLabel={sortLabel}
        />
      }
      chips={<FilterChipGroup filter={filter} getFocusRoot={getFocusRoot} />}
      hasChips={filter.selectedItems.length > 0}
    />
  );
}
