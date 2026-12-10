'use client';

import type { FilterGroupLayout, FilterView } from '@/_shared/ui/filter';
import { TypeIcon } from '@/_entities/type';

import {
  POKE_FILTER_GROUPS,
  POKE_FILTER_RULES,
  useFilterOptions,
  useFilterParam,
  type PokeFilterGroup,
} from '../model/filter';

// 그룹 이름 (통합 필터 섹션 제목 · 그룹 버튼 · 접근 이름)
const POKE_FILTER_GROUP_TITLE: Record<PokeFilterGroup, string> = {
  type: '타입',
  form: '모습',
  gen: '세대',
};

// 그룹별 선택지 배열: 타입·세대는 3열 격자, 모습은 이름 길이가 제각각이라 줄바꿈
const POKE_FILTER_LAYOUT: Record<PokeFilterGroup, FilterGroupLayout> = {
  type: 'grid',
  form: 'wrap',
  gen: 'grid',
};

// 도감 필터 모델(URL 상태 · 선택지)을 공용 필터 UI가 그리는 값으로 바꾼다
export function usePokeFilterView(): FilterView<PokeFilterGroup> {
  const options = useFilterOptions();
  const { filter, selectedItems, isFilterActive, toggleFilter, resetFilters } =
    useFilterParam();

  return {
    groups: POKE_FILTER_GROUPS.map((group) => {
      const selected = filter[group];
      // 최대 개수까지 골랐으면 (타입 2개) 나머지는 고를 수 없다: 더 고르면 결과가 항상 빈다
      const max = POKE_FILTER_RULES[group].max;
      const isFull = max !== undefined && selected.length >= max;

      return {
        group,
        title: POKE_FILTER_GROUP_TITLE[group],
        layout: POKE_FILTER_LAYOUT[group],
        selectedCount: selected.length,
        options: options[group].map((option) => {
          const isSelected = selected.includes(option.value);
          const { type } = option;

          return {
            value: option.value,
            label: option.label,
            selected: isSelected,
            disabled: isFull && !isSelected,
            renderIcon: type
              ? (className: string) => (
                  <TypeIcon type={type} decorative className={className} />
                )
              : undefined,
          };
        }),
      };
    }),
    selectedItems,
    isActive: isFilterActive,
    onToggle: toggleFilter,
    onReset: resetFilters,
  };
}
