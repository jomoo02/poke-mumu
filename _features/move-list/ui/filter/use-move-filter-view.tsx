'use client';

import type { FilterGroupLayout, FilterView } from '@/_shared/ui/filter';

import {
  MOVE_FILTER_GROUPS,
  MOVE_FILTER_GROUP_TITLE,
  useFilterOptions,
  useFilterParam,
  type MoveFilterGroup,
} from '../../model/filter';
import OptionIcon from './option-icon';

// 그룹별 선택지 배열: 타입은 3열 격자, 분류(3개)는 팝오버에서 1열
const MOVE_FILTER_LAYOUT: Record<MoveFilterGroup, FilterGroupLayout> = {
  type: 'grid',
  damageClass: 'list',
};

// 기술 필터 모델(URL 상태 · 선택지)을 공용 필터 UI가 그리는 값으로 바꾼다
export function useMoveFilterView(): FilterView<MoveFilterGroup> {
  const options = useFilterOptions();
  const { filter, selectedItems, isFilterActive, toggleFilter, resetFilters } =
    useFilterParam();

  return {
    groups: MOVE_FILTER_GROUPS.map((group) => ({
      group,
      title: MOVE_FILTER_GROUP_TITLE[group],
      layout: MOVE_FILTER_LAYOUT[group],
      selectedCount: filter[group].length,
      options: options[group].map((option) => ({
        value: option.value,
        label: option.label,
        selected: filter[group].includes(option.value),
        renderIcon: (className: string) => (
          <OptionIcon option={option} className={className} />
        ),
      })),
    })),
    selectedItems,
    isActive: isFilterActive,
    onToggle: toggleFilter,
    onReset: resetFilters,
  };
}
