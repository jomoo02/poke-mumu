import { paginate } from '@/_shared/lib/pagination';

import { PAGE_SIZE } from '../../config';
import type { ListMove } from '../move';
import { filterMoves, type MoveFilterValues } from '../filter';
import { filterNewMoves } from '../new-move';
import type { MoveSort } from '../sort';
import { sortMoves } from '../sort';

// 결과를 정하는 조건 (URL 상태를 해석한 값)
interface MoveConditions {
  // 선택지에 맞춰 해석한 필터 (parseMoveFilter)
  filter: MoveFilterValues;
  // 이 게임에서 처음 등장 토글
  newOnly: boolean;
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

// 새 기술이 없는 목록 (/move/all)
const NO_NEW_MOVES: ReadonlySet<number> = new Set();

/**
 * 검색한 목록에서 필터 → 이 게임에서 처음 등장 → 정렬 → 현재 페이지.
 * 검색은 여기서 하지 않는다: 검색어가 바뀔 때만 한 번 하고(useMoveResults), 그 목록을 받는다
 */
const computeMoveResults = (
  searched: readonly ListMove[],
  { filter, newOnly, sortState, page }: Omit<MoveConditions, 'keyword'>,
  newMoveIds: ReadonlySet<number> = NO_NEW_MOVES,
): MoveResults => {
  const filtered = filterNewMoves(
    filterMoves(searched, filter),
    newMoveIds,
    newOnly,
  );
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
