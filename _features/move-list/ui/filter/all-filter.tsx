'use client';

import { MAX_MD_QUERY, MD_QUERY } from '@/_shared/lib/breakpoint';
import { useFilterParam } from '../../model/filter';
import AllFilterBody from './all-filter-body';
import { FilterDialog, FilterDrawer } from './base';

interface AllFilterProps {
  // 아래 닫기 버튼 문구 ('120개 보기')
  resultLabel: string;
}

/**
 * 기술 통합 필터 [⚙]: 타입·분류 그룹을 모두 펼친 패널. md 미만은 드로어, md 이상은 다이얼로그.
 * 둘 다 그리고 트리거를 CSS로 하나만 보인다 (첫 화면부터 맞는 트리거). 닫힌 패널은 트리거만 그린다
 */
export default function AllFilter({ resultLabel }: AllFilterProps) {
  const { selectedItems, resetFilters, isFilterActive } = useFilterParam();

  const filterProps = {
    title: '필터',
    selectedCount: selectedItems.length,
    resultLabel,
    canReset: isFilterActive,
    onReset: resetFilters,
  };

  return (
    <>
      <FilterDrawer
        {...filterProps}
        media={MAX_MD_QUERY}
        // 툴바 첫 줄에서 검색창(44px) 옆에 놓이므로 같은 높이
        triggerClassName="size-11 md:hidden"
      >
        <AllFilterBody />
      </FilterDrawer>
      <FilterDialog
        {...filterProps}
        media={MD_QUERY}
        triggerClassName="max-md:hidden"
      >
        <AllFilterBody />
      </FilterDialog>
    </>
  );
}
