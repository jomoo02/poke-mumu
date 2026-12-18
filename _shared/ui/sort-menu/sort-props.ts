import type { SortOrder } from '@/_shared/ui/data-table';

// 정렬 기준 하나 (배열 순서 = 화면 순서)
interface SortKeyOption<K extends string> {
  key: K;
  // 기준 이름 ('도감번호', '특수공격'). 트리거 글자·목록 줄
  label: string;
}

// 지금 기준의 방향 하나 (배열 순서 = 화면 순서. 첫 항목 = 기준을 새로 고를 때의 방향)
interface SortOrderOption {
  order: SortOrder;
  // 방향 칸 글자 ('오름차순', '높은 순')
  label: string;
}

// 기준 고르기 (SortKeySelect)
interface SortKeySelectProps<K extends string> {
  // 지금 기준
  value: K;
  options: readonly SortKeyOption<K>[];
  // 기준을 고름. 방향을 어떻게 할지(그 기준의 첫 방향 등)는 쓰는 쪽 모델이 정한다
  onSelect: (key: K) => void;
}

// 드로어·메뉴: 트리거 글자까지 받는다
interface SortKeyPanelProps<K extends string> extends SortKeySelectProps<K> {
  // 지금 기준 이름 ('도감번호')
  label: string;
}

// 방향 고르기 (SortOrderToggle)
interface SortOrderToggleProps {
  // 지금 방향
  value: SortOrder;
  // 지금 기준의 두 방향 (번호·이름: 오름차순 → 내림차순, 수치: 높은 순 → 낮은 순)
  options: readonly SortOrderOption[];
  onSelect: (order: SortOrder) => void;
  // 그룹 접근 이름 (기본 '정렬 방향')
  label?: string;
}

export type {
  SortKeyOption,
  SortKeyPanelProps,
  SortKeySelectProps,
  SortOrderOption,
  SortOrderToggleProps,
};
