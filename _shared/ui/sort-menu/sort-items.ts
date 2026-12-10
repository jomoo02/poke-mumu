import type { SortPanelProps } from './sort-props';

interface SortItem<K extends string> {
  key: K;
  label: string;
  isSelected: boolean;
  // 고른 줄만: 지금 방향 ('높은 순')
  orderLabel?: string;
  // 접근 이름. 고른 줄은 다시 누르면 바뀔 방향까지 ('위력, 높은 순. 다시 누르면 낮은 순')
  accessibleLabel: string;
}

// 드로어·메뉴가 함께 쓰는 정렬 줄
const getSortItems = <K extends string>({
  sortState,
  options,
  getOrderOptions,
}: SortPanelProps<K>): SortItem<K>[] => {
  const orderOptions = getOrderOptions(sortState.sort);
  const current = orderOptions.find(({ order }) => order === sortState.order);
  const next = orderOptions.find(({ order }) => order !== sortState.order);

  return options.map(({ key, label }) => {
    const isSelected = key === sortState.sort;

    return {
      key,
      label,
      isSelected,
      orderLabel: isSelected ? current?.label : undefined,
      accessibleLabel:
        isSelected && current && next
          ? `${label}, ${current.label}. 다시 누르면 ${next.label}`
          : label,
    };
  });
};

// 다른 줄은 그 기준의 첫 방향으로, 고른 줄은 반대 방향으로 (표 머리글과 같은 규칙)
const selectSortItem = <K extends string>(
  key: K,
  { sortState, getOrderOptions, onSelectKey, onSelectOrder }: SortPanelProps<K>,
) => {
  if (key !== sortState.sort) {
    onSelectKey(key);
    return;
  }

  const next = getOrderOptions(key).find(
    ({ order }) => order !== sortState.order,
  );

  if (next) {
    onSelectOrder(next.order);
  }
};

export { getSortItems, selectSortItem };
