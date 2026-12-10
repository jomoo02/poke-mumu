import type { ReactNode } from 'react';

/**
 * 그룹 선택지 배열 (팝오버 폭 · 통합 필터 안 배열)
 * - grid: 3열 격자 (팝오버 400px). 타입처럼 선택지가 많고 이름이 짧은 그룹
 * - list: 팝오버는 1열 (148px), 통합 필터 안은 3열 격자. 분류처럼 선택지가 3개 이하
 * - wrap: 이름 길이대로 줄바꿈 (팝오버 400px). 모습처럼 이름 길이가 제각각인 그룹
 */
type FilterGroupLayout = 'grid' | 'list' | 'wrap';

// 선택지 하나 (그리는 데 필요한 값만. 고를 수 있는지·골랐는지는 쓰는 쪽 모델이 정한다)
interface FilterChoiceView {
  value: string;
  label: string;
  selected: boolean;
  // 더 고를 수 없음 (예: 타입은 2개까지)
  disabled?: boolean;
  // 이름 앞 아이콘. 크기는 그리는 곳이 정해 className으로 넘긴다
  renderIcon?: (className: string) => ReactNode;
}

interface FilterGroupView<G extends string> {
  group: G;
  // 그룹 이름 ('타입'). 통합 필터 섹션 제목 · 그룹 버튼 · 접근 이름
  title: string;
  layout: FilterGroupLayout;
  options: readonly FilterChoiceView[];
  selectedCount: number;
}

// 고른 값 하나 (칩). 배열 순서 = 칩 순서
interface SelectedFilterView<G extends string> {
  group: G;
  value: string;
  label: string;
}

/**
 * 필터 UI(통합 필터 · 그룹 팝오버 · 칩)가 받는 값. 필터의 뜻(그룹 안 AND/OR, 최대 개수, URL)은
 * 쓰는 쪽 모델이 정하고 이 모양으로 바꿔 넘긴다
 */
interface FilterView<G extends string> {
  groups: readonly FilterGroupView<G>[];
  selectedItems: readonly SelectedFilterView<G>[];
  // 켜진 필터가 있는지 (통합 필터의 초기화 버튼)
  isActive: boolean;
  onToggle: (group: G, value: string) => void;
  onReset: () => void;
}

export type {
  FilterChoiceView,
  FilterGroupLayout,
  FilterGroupView,
  FilterView,
  SelectedFilterView,
};
