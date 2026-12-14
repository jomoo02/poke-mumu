'use client';

import { MAX_MD_QUERY, MD_QUERY } from '@/_shared/lib/breakpoint';

import AllFilterBody from './all-filter-body';
import { FilterDialog } from './filter-dialog';
import { FilterDrawer } from './filter-drawer';
import { ALL_FILTER_TRIGGER_CLASS_NAME } from './filter-trigger';
import type { FilterView } from './filter-view';

interface AllFilterProps<G extends string> {
  filter: FilterView<G>;
  // 아래 닫기 버튼 문구 ('120개 보기')
  resultLabel: string;
}

/**
 * 통합 필터 [⚙]: 그룹을 모두 펼친 패널. md 미만은 드로어, md 이상은 다이얼로그.
 * 둘 다 그리고 트리거를 CSS로 하나만 보인다 (첫 화면부터 맞는 트리거). 닫힌 패널은 트리거만 그린다
 */
export default function AllFilter<G extends string>({
  filter,
  resultLabel,
}: AllFilterProps<G>) {
  const filterProps = {
    title: '필터',
    selectedCount: filter.selectedItems.length,
    resultLabel,
    canReset: filter.isActive,
    onReset: filter.onReset,
  };

  return (
    <>
      <FilterDrawer
        {...filterProps}
        media={MAX_MD_QUERY}
        triggerClassName={ALL_FILTER_TRIGGER_CLASS_NAME.drawer}
      >
        <AllFilterBody filter={filter} />
      </FilterDrawer>
      <FilterDialog
        {...filterProps}
        media={MD_QUERY}
        triggerClassName={ALL_FILTER_TRIGGER_CLASS_NAME.dialog}
      >
        <AllFilterBody filter={filter} />
      </FilterDialog>
    </>
  );
}
