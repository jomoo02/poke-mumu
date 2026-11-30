import { paginate } from '@/_shared/lib/pagination';

import { PAGE_SIZE } from '../../config';
import type { ListMove } from '../move';
import { filterMoves, type MoveFilterValues } from '../filter';
import type { MoveSort } from '../sort';
import { sortMoves } from '../sort';

// 결과를 정하는 조건 (URL 상태를 해석한 값)
interface MoveConditions {
  // 선택지에 맞춰 해석한 필터 (parseMoveFilter)
  filter: MoveFilterValues;
  keyword: string;
  sortState: MoveSort;
  page: number;
}

interface MoveResults {
  pageMoves: readonly ListMove[];
  // 범위에 맞춘 페이지 (요청이 넘치면 마지막 페이지)
  page: number;
  totalPages: number;
  // 자르기 전 결과 수
  totalCount: number;
}

/**
 * 검색한 목록에서 필터 → 정렬 → 현재 페이지.
 * 검색은 여기서 하지 않는다: 검색어가 바뀔 때만 한 번 하고(useMoveResults),
 * 그 목록을 이 결과와 필터 선택지 개수(countFilterOptions)가 함께 쓴다
 */
const computeMoveResults = (
  searched: readonly ListMove[],
  { filter, sortState, page }: Omit<MoveConditions, 'keyword'>,
): MoveResults => {
  const filtered = filterMoves(searched, filter);
  const sorted = sortMoves(filtered, sortState);
  const {
    items,
    page: shownPage,
    totalPages,
  } = paginate(sorted, page, PAGE_SIZE);

  return {
    pageMoves: items,
    page: shownPage,
    totalPages,
    totalCount: sorted.length,
  };
};

export type { MoveConditions, MoveResults };

export { computeMoveResults };
