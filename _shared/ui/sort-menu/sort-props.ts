import type { SortOrder, SortState } from '@/_shared/ui/data-table';

// 정렬 기준 하나 (배열 순서 = 화면 순서)
interface SortKeyOption<K extends string> {
  key: K;
  label: string;
}

// 기준 하나의 방향 (첫 항목 = 기준을 새로 고를 때의 방향)
interface SortOrderOption {
  order: SortOrder;
  label: string;
}

/**
 * 정렬 패널(드로어·메뉴)이 받는 값. 정렬 규칙(기준·방향 문구·첫 방향)은 쓰는 쪽 모델이 정하고 여기는 그리기만 한다
 */
interface SortPanelProps<K extends string> {
  sortState: SortState<K>;
  options: readonly SortKeyOption<K>[];
  getOrderOptions: (key: K) => readonly SortOrderOption[];
  // 지금 정렬 전체 이름 ('이름순', '위력 높은 순'). 트리거 글자·접근 이름
  sortLabel: string;
  // 다른 기준을 고름: 그 기준의 첫 방향부터
  onSelectKey: (key: K) => void;
  // 고른 기준을 다시 누름: 방향만 바꾼다
  onSelectOrder: (order: SortOrder) => void;
}

export type { SortKeyOption, SortOrderOption, SortPanelProps };
