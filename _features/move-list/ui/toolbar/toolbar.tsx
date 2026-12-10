'use client';

import { useCallback, useRef } from 'react';

import { ListToolbar } from '@/_shared/ui/list-toolbar';
import { SortPanel } from '@/_shared/ui/sort-menu';

import { MOVE_FILTER_GROUPS, useFilterParam } from '../../model/filter';
import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  type MoveSort,
  type SortKey,
  type SortOrder,
} from '../../model/sort';
import FilterChipGroup from '../filter-chip-group';
import { AllFilter, FilterPopover } from '../filter';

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
  const { selectedItems } = useFilterParam();

  const rootRef = useRef<HTMLDivElement>(null);
  const getFocusRoot = useCallback(() => rootRef.current, []);

  return (
    <ListToolbar
      ref={rootRef}
      searchPlaceholder={'기술 이​름으로 검색'}
      searchLabel="기술 검색"
      filters={
        <>
          <AllFilter resultLabel={`${count}개 보기`} />
          {MOVE_FILTER_GROUPS.map((group) => (
            <FilterPopover key={group} group={group} />
          ))}
        </>
      }
      countLabel={`기술 ${count}개`}
      sortLabel={sortLabel}
      sort={
        <SortPanel
          {...sort}
          options={SORT_OPTIONS}
          getOrderOptions={getOrderOptions}
          sortLabel={sortLabel}
        />
      }
      chips={<FilterChipGroup getFocusRoot={getFocusRoot} />}
      hasChips={selectedItems.length > 0}
    />
  );
}
