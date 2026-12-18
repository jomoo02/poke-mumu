import { STAT_KEYS, STAT_LABEL } from '../poke';
import type { PokeSort, SortKey, SortOrder } from './sort-pokes';

// 기준 종류: 방향을 고르는 순서를 정한다
// - sequence: 순서형(번호·이름) → asc부터
// - amount:   수치형(종족값·능력치) → desc(높은 순)부터
type SortKind = 'sequence' | 'amount';

interface SortOption {
  key: SortKey;
  // 기준 이름. 줄이지 않는다 (특수공격·특수방어)
  label: string;
  kind: SortKind;
  // 정렬 줄 방향 칸 글자: 옆에 기준이 있어 방향만 ('오름차순', '높은 순')
  orderLabel: Record<SortOrder, string>;
  // 정렬 전체 이름 (스크린리더 결과 알림): 혼자 읽혀도 무엇의 순서인지 알 수 있게 ('도감번호 오름차순', '특수공격 높은 순')
  sortLabel: Record<SortOrder, string>;
}

// 종류별 방향 순서. 첫 방향이 기준을 새로 고를 때의 방향이다
const ORDERS_BY_KIND: Record<SortKind, readonly [SortOrder, SortOrder]> = {
  sequence: ['asc', 'desc'],
  amount: ['desc', 'asc'],
};

// 방향 글자는 줄이지 않는다 (2026-12-18 결정: 눈으로 바로 확인하게).
// 맞춤법: 꾸미는 말 뒤 '순'은 띄어 쓴다(높은 순)
const SEQUENCE_ORDER_LABEL: Record<SortOrder, string> = {
  asc: '오름차순',
  desc: '내림차순',
};

const AMOUNT_ORDER_LABEL: Record<SortOrder, string> = {
  desc: '높은 순',
  asc: '낮은 순',
};

// 순서형 기준 (이름): 오름차순 / 내림차순
const sequenceOption = (key: SortKey, label: string): SortOption => ({
  key,
  label,
  kind: 'sequence',
  orderLabel: SEQUENCE_ORDER_LABEL,
  sortLabel: {
    asc: `${label} ${SEQUENCE_ORDER_LABEL.asc}`,
    desc: `${label} ${SEQUENCE_ORDER_LABEL.desc}`,
  },
});

// 도감번호는 공식 도감 표현 '번호순 / 번호 반대순' (2026-12-18 사용자 결정: 오름차순·내림차순보다 구체적이게).
// 전체 이름은 기준을 붙인다 ('도감번호 반대순')
const DEX_NUMBER_OPTION: SortOption = {
  key: 'dexNumber',
  label: '도감번호',
  kind: 'sequence',
  orderLabel: { asc: '번호순', desc: '번호 반대순' },
  sortLabel: { asc: '도감번호순', desc: '도감번호 반대순' },
};

// 배열 순서가 기준 목록 순서다: 도감번호 · 이름 · 능력치(게임 표시 순서) · 총합
const SORT_OPTIONS: readonly SortOption[] = [
  DEX_NUMBER_OPTION,
  sequenceOption('name', '이름'),
  ...STAT_KEYS.map((key): SortOption => ({
    key,
    label: STAT_LABEL[key],
    kind: 'amount',
    orderLabel: AMOUNT_ORDER_LABEL,
    sortLabel: {
      desc: `${STAT_LABEL[key]} ${AMOUNT_ORDER_LABEL.desc}`,
      asc: `${STAT_LABEL[key]} ${AMOUNT_ORDER_LABEL.asc}`,
    },
  })),
];

const getSortOption = (key: SortKey): SortOption =>
  SORT_OPTIONS.find((option) => option.key === key) ?? SORT_OPTIONS[0];

// 정렬 전체 이름: '도감번호순', '도감번호 반대순', '이름 내림차순', '스피드 높은 순'
const getSortLabel = ({ sort, order }: PokeSort): string =>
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
}): PokeSort => ({ sort, order: order ?? getInitialOrder(sort) });

// 정렬 → URL 값. 그 기준의 첫 방향이면 order를 쓰지 않는다
// (기본 기준은 sort도 쓰지 않는다: sort 파서의 기본값이라 nuqs가 지운다)
const toSortParams = ({
  sort,
  order,
}: PokeSort): { sort: SortKey; order: SortOrder | null } => ({
  sort,
  order: order === getInitialOrder(sort) ? null : order,
});

// 표 머리글: 같은 기준이면 방향 반전, 다른 기준이면 그 기준의 첫 방향부터
const getToggledSort = (current: PokeSort, key: SortKey): PokeSort =>
  key === current.sort
    ? { sort: key, order: current.order === 'asc' ? 'desc' : 'asc' }
    : { sort: key, order: getInitialOrder(key) };

// 정렬 줄의 기준 고르기: 같은 기준이면 그대로, 다른 기준이면 그 기준의 첫 방향부터.
// 방향은 옆의 방향 칸에서 따로 고른다
const getKeySelectedSort = (current: PokeSort, key: SortKey): PokeSort =>
  key === current.sort ? current : { sort: key, order: getInitialOrder(key) };

interface OrderOption {
  order: SortOrder;
  // 방향 칸 글자 ('오름차순', '높은 순')
  label: string;
}

// 정렬 줄의 방향 칸: 지금 기준의 두 방향을 첫 방향부터
// (도감번호: 번호순 → 번호 반대순, 이름: 오름차순 → 내림차순, 능력치: 높은 순 → 낮은 순)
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
