import { useMemo } from 'react';

import { useListQueryStates } from '@/_shared/lib/list-url-state';
import {
  fromSortParams,
  getKeySelectedSort,
  getToggledSort,
  toSortParams,
} from './sort-option';
import {
  isSameSort,
  type PokeSort,
  type SortKey,
  type SortOrder,
} from './sort-pokes';
import { sortSearchParams } from './sort-search-params';

// 정렬 (?sort=&order=). order가 없으면 그 기준의 첫 방향이고, 첫 방향은 URL에 쓰지 않는다
export function useSortParam() {
  const [{ sort, order }, write] = useListQueryStates(sortSearchParams);

  const sortState = useMemo<PokeSort>(
    () => fromSortParams({ sort, order }),
    [sort, order],
  );

  // 같은 정렬을 다시 고르면 쓰지 않는다 (page도 유지)
  const setSort = (next: PokeSort) => {
    if (isSameSort(next, sortState)) {
      return;
    }

    write(toSortParams(next));
  };

  // 표 머리글: 같은 기준이면 방향 반전
  const toggleSort = (key: SortKey) => setSort(getToggledSort(sortState, key));

  // 정렬 줄의 기준 고르기: 다른 기준이면 그 기준의 첫 방향부터
  const selectKey = (key: SortKey) =>
    setSort(getKeySelectedSort(sortState, key));

  // 정렬 줄의 방향 칸: 기준은 그대로
  const selectOrder = (order: SortOrder) =>
    setSort({ sort: sortState.sort, order });

  return { sortState, toggleSort, selectKey, selectOrder };
}
