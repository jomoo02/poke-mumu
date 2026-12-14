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
  type MoveSort,
  type SortKey,
  type SortOrder,
} from '../../model/sort';
import { useMoveFilterView } from '../filter';

// 정렬 상태와 바꾸기 (useSortParam 값을 그대로 넘긴다)
interface ToolbarSort {
  sortState: MoveSort;
  onSelectKey: (key: SortKey) => void;
  onSelectOrder: (order: SortOrder) => void;
}

interface ToolbarProps {
  // 지금 결과 수 (개수 줄 · 패널 아래 버튼 'N개 보기')
  resultCount: number;
  sort: ToolbarSort;
}

/**
 * 기술 목록 툴바: 공용 배치(ListToolbar)에 기술 필터·정렬·칩을 넣는다.
 * [⚙]는 필터 그룹 전부 (md 미만 드로어 · md 이상 다이얼로그), 그룹 버튼은 그 그룹만 (md 이상 팝오버)
 */
export default function Toolbar({ resultCount, sort }: ToolbarProps) {
  const count = resultCount.toLocaleString('ko-KR');
  const sortLabel = getSortLabel(sort.sortState);
  const filter = useMoveFilterView();
  const { keyword, setKeyword } = useKeywordParam();

  const rootRef = useRef<HTMLDivElement>(null);
  const getFocusRoot = useCallback(() => rootRef.current, []);

  return (
    <ListToolbar ref={rootRef}>
      <ListToolbarSearch
        value={keyword}
        onCommit={setKeyword}
        placeholder={'기술 이\u200B름으로 검색'}
        label="기술 검색"
      />
      <ListToolbarFilters>
        <AllFilter filter={filter} resultLabel={`${count}개 보기`} />
        <ListToolbarFilterGroups>
          <FilterPopovers filter={filter} />
        </ListToolbarFilterGroups>
      </ListToolbarFilters>
      <ListToolbarSummary>
        <ListToolbarCount
          subject="기술"
          value={`${count}개`}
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
