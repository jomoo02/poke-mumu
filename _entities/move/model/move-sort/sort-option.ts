import { MOVE_STAT_LABEL, type MoveStatKey } from '../move-stat';

import type { MoveSort, SortKey, SortOrder } from './sort-moves';

// 기준 종류: 방향을 고르는 순서를 정한다
// - sequence: 순서형(이름) → asc부터
// - amount:   수치형(위력·명중·PP) → desc(높은 순)부터
type SortKind = 'sequence' | 'amount';

interface SortOption {
  key: SortKey;
  label: string;
  kind: SortKind;
  orderLabel: Record<SortOrder, string>;
  sortLabel: Record<SortOrder, string>;
}

const ORDERS_BY_KIND: Record<SortKind, readonly [SortOrder, SortOrder]> = {
  sequence: ['asc', 'desc'],
  amount: ['desc', 'asc'],
};

// 방향 글자는 줄이지 않는다 (2026-12-18 결정: 눈으로 바로 확인하게)
const SEQUENCE_ORDER_LABEL: Record<SortOrder, string> = {
  asc: '오름차순',
  desc: '내림차순',
};

const AMOUNT_ORDER_LABEL: Record<SortOrder, string> = {
  desc: '높은 순',
  asc: '낮은 순',
};

// 수치 기준 (위력·명중·PP). 이름은 move 엔티티의 수치 이름을 쓴다
const amountOption = (key: MoveStatKey): SortOption => {
  const label = MOVE_STAT_LABEL[key];

  return {
    key,
    label,
    kind: 'amount',
    orderLabel: AMOUNT_ORDER_LABEL,
    sortLabel: {
      desc: `${label} ${AMOUNT_ORDER_LABEL.desc}`,
      asc: `${label} ${AMOUNT_ORDER_LABEL.asc}`,
    },
  };
};

const SORT_OPTIONS: readonly SortOption[] = [
  {
    key: 'name',
    label: '이름',
    kind: 'sequence',
    orderLabel: SEQUENCE_ORDER_LABEL,
    sortLabel: {
      asc: `이름 ${SEQUENCE_ORDER_LABEL.asc}`,
      desc: `이름 ${SEQUENCE_ORDER_LABEL.desc}`,
    },
  },
  amountOption('power'),
  amountOption('accuracy'),
  amountOption('pp'),
];

const getSortOption = (key: SortKey): SortOption =>
  SORT_OPTIONS.find((option) => option.key === key) ?? SORT_OPTIONS[0];

// 정렬 전체 이름: '이름 오름차순', '이름 내림차순', '위력 높은 순'
const getSortLabel = ({ sort, order }: MoveSort): string =>
  getSortOption(sort).sortLabel[order];

// 기준을 새로 고를 때의 방향
const getInitialOrder = (key: SortKey): SortOrder =>
  ORDERS_BY_KIND[getSortOption(key).kind][0];

// URL 값 → 정렬. 방향이 없으면 그 기준의 첫 방향 (?sort=power → 높은 순)
const fromSortParams = ({
  sort,
  order,
}: {
  sort: SortKey;
  order: SortOrder | null;
}): MoveSort => ({ sort, order: order ?? getInitialOrder(sort) });

// 정렬 → URL 값. 그 기준의 첫 방향이면 order를 쓰지 않는다
// (기본 기준은 sort도 쓰지 않는다: sort 파서의 기본값이라 nuqs가 지운다)
const toSortParams = ({
  sort,
  order,
}: MoveSort): { sort: SortKey; order: SortOrder | null } => ({
  sort,
  order: order === getInitialOrder(sort) ? null : order,
});

// 표 머리글: 같은 기준이면 방향 반전, 다른 기준이면 그 기준의 첫 방향부터
const getToggledSort = (current: MoveSort, key: SortKey): MoveSort =>
  key === current.sort
    ? { sort: key, order: current.order === 'asc' ? 'desc' : 'asc' }
    : { sort: key, order: getInitialOrder(key) };

// 정렬 줄의 기준 고르기: 같은 기준이면 그대로, 다른 기준이면 그 기준의 첫 방향부터.
// 방향은 옆의 방향 칸에서 따로 고른다
const getKeySelectedSort = (current: MoveSort, key: SortKey): MoveSort =>
  key === current.sort ? current : { sort: key, order: getInitialOrder(key) };

interface OrderOption {
  order: SortOrder;
  label: string;
}

const getOrderOptions = (sort: SortKey): OrderOption[] => {
  const { kind, orderLabel } = getSortOption(sort);

  return ORDERS_BY_KIND[kind].map((order) => ({
    order,
    label: orderLabel[order],
  }));
};

export type { SortOption, OrderOption };

export {
  SORT_OPTIONS,
  getSortLabel,
  getInitialOrder,
  getToggledSort,
  getKeySelectedSort,
  getOrderOptions,
  fromSortParams,
  toSortParams,
};
